"""Email magic-link sign-in: one-time, expiring, hashed tokens sent by SMTP.

Configured only when SMTP_HOST + MAGIC_LINK_FROM are set; otherwise the
provider is hidden and endpoints 503, so shipping this never breaks sign-in
before Spencer sets the mail env. Tokens: 32-byte random, SHA-256 hash stored,
15-minute expiry, deleted on any redemption attempt (single-use), rate-limited
per email + IP. Redeeming proves control of the inbox, so the identity is
created with email_verified=True and auto-merges with OAuth accounts sharing
that verified email (auth/identity.py).
"""
from __future__ import annotations

import hashlib
import os
import re
import secrets
import smtplib
import ssl
import time
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage

from db_models import MagicLinkToken

TOKEN_TTL = timedelta(minutes=15)
_EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
RESERVED_SUFFIX = "@road2cissp.local"

# In-memory rate limit (single worker): max 3 links / email / hour, 10 / IP / hour.
_hits: dict[str, list[float]] = {}


def configured() -> bool:
    return bool(os.environ.get("SMTP_HOST") and os.environ.get("MAGIC_LINK_FROM"))


def valid_email(email: str) -> bool:
    return isinstance(email, str) and len(email) <= 320 and bool(_EMAIL_RE.match(email.strip()))


def _hash(raw: str) -> str:
    return hashlib.sha256(raw.encode()).hexdigest()


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _aware(dt: datetime) -> datetime:
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def rate_limited(email: str, ip: str) -> bool:
    now = time.time()
    for key, cap in ((f"e:{email}", 3), (f"i:{ip}", 10)):
        hits = [t for t in _hits.get(key, []) if now - t < 3600]
        _hits[key] = hits
        if len(hits) >= cap:
            return True
    for key in (f"e:{email}", f"i:{ip}"):
        _hits[key].append(now)
    return False


def create_token(db, email: str, next_path: str | None) -> str:
    raw = secrets.token_urlsafe(32)
    db.add(MagicLinkToken(token_hash=_hash(raw), email=email,
                          next_path=next_path, expires_at=_now() + TOKEN_TTL))
    db.flush()
    return raw


def redeem_token(db, raw: str) -> tuple[str, str | None] | None:
    """(email, next_path) for a valid token, else None. Deleted on any attempt."""
    if not raw:
        return None
    row = db.get(MagicLinkToken, _hash(raw))
    if row is None:
        return None
    email, next_path, expires = row.email, row.next_path, row.expires_at
    db.delete(row)
    db.flush()
    if _aware(expires) <= _now():
        return None
    return email, next_path


_SUBJECT = {
    "en": "Your Road to CISSP sign-in link",
    "fr": "Votre lien de connexion Road to CISSP",
    "es": "Tu enlace de inicio de sesión de Road to CISSP",
}
_BODY = {
    "en": "Sign in to Road to CISSP:\n\n{url}\n\nThe link works once and expires in 15 minutes. If you didn't request it, ignore this email.",
    "fr": "Connectez-vous à Road to CISSP :\n\n{url}\n\nLe lien ne fonctionne qu'une fois et expire dans 15 minutes. Si vous ne l'avez pas demandé, ignorez ce courriel.",
    "es": "Inicia sesión en Road to CISSP:\n\n{url}\n\nEl enlace funciona una sola vez y caduca en 15 minutos. Si no lo solicitaste, ignora este correo.",
}


def send_link(email: str, url: str, locale: str = "en") -> None:
    lang = locale if locale in _SUBJECT else "en"
    msg = EmailMessage()
    msg["From"] = os.environ["MAGIC_LINK_FROM"]
    msg["To"] = email
    msg["Subject"] = _SUBJECT[lang]
    msg.set_content(_BODY[lang].format(url=url))
    host = os.environ["SMTP_HOST"]
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ.get("SMTP_USER")
    password = os.environ.get("SMTP_PASSWORD")
    with smtplib.SMTP(host, port, timeout=15) as smtp:
        if os.environ.get("SMTP_STARTTLS", "1") == "1":
            smtp.starttls(context=ssl.create_default_context())
        if user and password:
            smtp.login(user, password)
        smtp.send_message(msg)
