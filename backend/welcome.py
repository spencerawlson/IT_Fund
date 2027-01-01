"""Welcome email sequence (approved copy EN/fr/ES, Day 0/2/4/7/14).

Fail-closed: nothing enrolls or sends unless SMTP_HOST, WELCOME_FROM,
CASL_POSTAL_ADDRESS, WELCOME_TOKEN_KEY and an https FRONTEND_URL are set
(SPF/DKIM on the sending domain are Spencer's DNS step). Consent is express
only (unchecked checkbox at signup), logged with timestamp/IP/source.
Unsubscribe is signed (HMAC), GET only confirms, POST (incl. RFC 8058
one-click) suppresses. Scheduler: POST /welcome/run-due with
X-Welcome-Cron-Token = WELCOME_CRON_TOKEN, from host cron.
Stop-on-subscribe and suppression are re-checked at send time.
"""
from __future__ import annotations
import base64, hashlib, hmac, html, os, smtplib, ssl
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage
from fastapi import APIRouter, Header, HTTPException, Request
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
import db
from auth.deps import require_user_id
from db_models import EmailConsent, EmailSuppression, User, WelcomeSend

router = APIRouter(prefix="/welcome", tags=["welcome"])
DAYS = [0, 2, 4, 7, 14]
COPY = {
 "en": [
  {
   "subject": "Your 5 free lessons are ready",
   "body": "Welcome to Road to CISSP.\n\nYour free account includes 5 full lessons — not previews. Each one has flashcards, practice questions, and a hands-on lab inside the lesson, because reading about security isn't the same as doing it.\n\nStart here: [Lesson 1]\nThen take the free diagnostic to see where you stand across all 8 CISSP domains: [Diagnostic]\n\nNo card required. When you're ready for the full track, it's $29/month — every lesson, every lab, full exam simulations.\n\n— Road to CISSP"
  },
  {
   "subject": "Run your first lab",
   "body": "Most platforms teach security with slides. Road to CISSP puts a working lab inside every lesson — a real terminal, real commands, real output.\n\nTry one now: [Lab link]\nFive minutes, and you'll know if this way of learning works for you.\n\n— Road to CISSP"
  },
  {
   "subject": "How did the diagnostic go?",
   "body": "Your diagnostic score tells you exactly which domains need work — and which ones you can move through fast.\n\nThe full track covers all 8 CISSP domains, from IT fundamentals to the capstone: 231 lessons, 3,375 flashcards, 61 labs, full exam simulations.\n\nSee the full track: [road2cissp.com] — $29/month, cancel anytime.\n\n— Road to CISSP"
  },
  {
   "subject": "Your free lessons are almost used up",
   "body": "You've had a week with the free lessons. Here's what stays locked without a subscription: the remaining lessons in every track, all flashcards and practice questions, every lab, and the full exam simulations.\n\nOne subscription covers everything IT — fundamentals through CISSP. $29/month.\n\nUnlock the full track: [Subscribe]\n\n— Road to CISSP"
  },
  {
   "subject": "Still studying for CISSP?",
   "body": "No pressure — your free account stays active. But if the exam is on your calendar, the fastest path is a structured track with labs and exam simulations, not scattered videos.\n\n$29/month, every track included: [Subscribe]\nOr restart free: [Lesson 1]\n\n— Road to CISSP"
  }
 ],
 "fr": [
  {
   "subject": "Vos 5 leçons gratuites sont prêtes",
   "body": "Bienvenue sur Road to CISSP.\n\nVotre compte gratuit comprend 5 leçons complètes — pas des aperçus. Chacune contient des flashcards, des questions d'entraînement et un lab pratique intégré à la leçon, parce que lire sur la sécurité ne remplace pas la pratique.\n\nCommencez ici : [Leçon 1]\nPuis passez le diagnostic gratuit pour situer votre niveau dans les 8 domaines du CISSP : [Diagnostic]\n\nAucune carte requise. Quand vous serez prêt pour le parcours complet : 29 $/mois — toutes les leçons, tous les labs, simulations d'examen complètes.\n\n— Road to CISSP"
  },
  {
   "subject": "Lancez votre premier lab",
   "body": "La plupart des plateformes enseignent la sécurité avec des diapositives. Road to CISSP intègre un lab fonctionnel à chaque leçon — un vrai terminal, de vraies commandes, de vrais résultats.\n\nEssayez-en un maintenant : [Lien du lab]\nCinq minutes suffisent pour savoir si cette façon d'apprendre vous convient.\n\n— Road to CISSP"
  },
  {
   "subject": "Alors, ce diagnostic ?",
   "body": "Votre score au diagnostic indique exactement quels domaines travailler — et lesquels vous pouvez traverser rapidement.\n\nLe parcours complet couvre les 8 domaines du CISSP, des fondamentaux IT jusqu'au niveau final : 231 leçons, 3 375 flashcards, 61 labs, simulations d'examen complètes.\n\nVoir le parcours complet : [road2cissp.com] — 29 $/mois, annulable à tout moment.\n\n— Road to CISSP"
  },
  {
   "subject": "Vos leçons gratuites touchent à leur fin",
   "body": "Cela fait une semaine que vous utilisez les leçons gratuites. Voici ce qui reste verrouillé sans abonnement : les autres leçons de chaque parcours, toutes les flashcards et questions, tous les labs et les simulations d'examen complètes.\n\nUn seul abonnement couvre tout l'IT — des fondamentaux au CISSP. 29 $/mois.\n\nDébloquer le parcours complet : [S'abonner]\n\n— Road to CISSP"
  },
  {
   "subject": "Vous préparez toujours le CISSP ?",
   "body": "Aucune pression — votre compte gratuit reste actif. Mais si l'examen est à votre agenda, le chemin le plus rapide est un parcours structuré avec labs et simulations, pas des vidéos éparses.\n\n29 $/mois, tous les parcours inclus : [S'abonner]\nOu reprenez gratuitement : [Leçon 1]\n\n— Road to CISSP"
  }
 ],
 "es": [
  {
   "subject": "Tus 5 lecciones gratuitas están listas",
   "body": "Bienvenido a Road to CISSP.\n\nTu cuenta gratuita incluye 5 lecciones completas — no vistas previas. Cada una tiene flashcards, preguntas de práctica y un laboratorio práctico dentro de la lección, porque leer sobre seguridad no es lo mismo que practicarla.\n\nEmpieza aquí: [Lección 1]\nLuego haz el diagnóstico gratuito para ver tu nivel en los 8 dominios del CISSP: [Diagnóstico]\n\nSin tarjeta. Cuando estés listo para la ruta completa: $29/mes — todas las lecciones, todos los laboratorios, simulaciones completas de examen.\n\n— Road to CISSP"
  },
  {
   "subject": "Ejecuta tu primer laboratorio",
   "body": "La mayoría de las plataformas enseñan seguridad con diapositivas. Road to CISSP pone un laboratorio funcional dentro de cada lección — una terminal real, comandos reales, resultados reales.\n\nPrueba uno ahora: [Enlace del laboratorio]\nCinco minutos y sabrás si esta forma de aprender es para ti.\n\n— Road to CISSP"
  },
  {
   "subject": "¿Cómo te fue en el diagnóstico?",
   "body": "Tu puntuación en el diagnóstico te dice exactamente qué dominios necesitan trabajo — y cuáles puedes avanzar rápido.\n\nLa ruta completa cubre los 8 dominios del CISSP, desde fundamentos de IT hasta el nivel final: 231 lecciones, 3,375 flashcards, 61 laboratorios, simulaciones completas de examen.\n\nVer la ruta completa: [road2cissp.com] — $29/mes, cancela cuando quieras.\n\n— Road to CISSP"
  },
  {
   "subject": "Tus lecciones gratuitas casi se acaban",
   "body": "Llevas una semana con las lecciones gratuitas. Esto sigue bloqueado sin suscripción: el resto de lecciones de cada ruta, todas las flashcards y preguntas, todos los laboratorios y las simulaciones completas de examen.\n\nUna suscripción cubre todo IT — de fundamentos a CISSP. $29/mes.\n\nDesbloquear la ruta completa: [Suscribirse]\n\n— Road to CISSP"
  },
  {
   "subject": "¿Sigues estudiando para el CISSP?",
   "body": "Sin presión — tu cuenta gratuita sigue activa. Pero si el examen está en tu calendario, el camino más rápido es una ruta estructurada con laboratorios y simulaciones, no videos sueltos.\n\n$29/mes, todas las rutas incluidas: [Suscribirse]\nO retoma gratis: [Lección 1]\n\n— Road to CISSP"
  }
 ]
}

def _env(k): return (os.environ.get(k) or "").strip()
def configured() -> bool:
    return bool(_env("SMTP_HOST") and _env("WELCOME_FROM") and _env("CASL_POSTAL_ADDRESS")
                and _env("WELCOME_TOKEN_KEY") and _env("FRONTEND_URL").startswith("https://"))
def _now(): return datetime.now(timezone.utc)
def _aware(d): return d if d.tzinfo else d.replace(tzinfo=timezone.utc)
def _lang(x): return x if x in COPY else "en"

def sign(email: str) -> str:
    raw = email.strip().lower().encode()
    sig = hmac.new(_env("WELCOME_TOKEN_KEY").encode(), raw, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(raw).decode().rstrip("=") + "." + base64.urlsafe_b64encode(sig).decode().rstrip("=")
def verify(token: str) -> str | None:
    try:
        a, b = token.split(".", 1)
        email = base64.urlsafe_b64decode(a + "=" * (-len(a) % 4)).decode().lower()
        expect = sign(email).split(".", 1)[1]
        return email if hmac.compare_digest(b, expect) else None
    except Exception:
        return None
def unsubscribe_url(email): return f"{_env('FRONTEND_URL')}/api/welcome/unsubscribe?token={sign(email)}"

def record_consent(s, email, locale, source, ip, user_id=None):
    email = email.strip().lower()
    row = s.get(EmailConsent, email)
    if row is None:
        row = EmailConsent(email=email); s.add(row)
    row.locale, row.source, row.ip = _lang(locale), source, ip
    row.user_id = user_id or row.user_id
    row.consented_at, row.withdrawn_at = _now(), None
    sup = s.get(EmailSuppression, email)
    if sup: s.delete(sup)
    s.flush(); return row

def enroll(s, email, user_id=None, start=None):
    if not configured(): return 0
    start = start or _now(); n = 0
    for step, day in enumerate(DAYS):
        if s.query(WelcomeSend).filter_by(email=email.lower(), step=step).first(): continue
        s.add(WelcomeSend(email=email.lower(), user_id=user_id, step=step,
                          scheduled_at=start + timedelta(days=day), status="pending")); n += 1
    s.flush(); return n

def suppress(s, email, reason="unsubscribe"):
    email = email.strip().lower()
    if not s.get(EmailSuppression, email):
        s.add(EmailSuppression(email=email, reason=reason))
    row = s.get(EmailConsent, email)
    if row: row.withdrawn_at = _now()
    s.flush()

def _links(body, lang):
    base = _env("FRONTEND_URL"); pre = "" if lang == "en" else f"/{lang}"
    repl = {"[Lesson 1]": f"{base}{pre}/academy/courses", "[Leçon 1]": f"{base}/fr/academy/courses",
            "[Lección 1]": f"{base}/es/academy/courses", "[Diagnostic]": f"{base}/academy/cissp/diagnostic",
            "[Lab link]": f"{base}/lab", "[Lien du lab]": f"{base}/lab", "[Enlace del laboratorio]": f"{base}/lab",
            "[road2cissp.com]": base, "[Subscribe]": f"{base}{pre}/pricing",
            "[S'abonner]": f"{base}/fr/pricing", "[Suscribirse]": f"{base}/es/pricing"}
    for k, v in repl.items(): body = body.replace(k, v)
    return body

_FOOT = {"en": "Road to CISSP, {postal}\nUnsubscribe: {url}",
         "fr": "Road to CISSP, {postal}\nSe désabonner : {url}",
         "es": "Road to CISSP, {postal}\nCancelar suscripción: {url}"}
def build_message(email, step, locale):
    lang = _lang(locale); item = COPY[lang][step]; url = unsubscribe_url(email)
    msg = EmailMessage()
    msg["From"] = _env("WELCOME_FROM"); msg["To"] = email; msg["Subject"] = item["subject"]
    msg["List-Unsubscribe"] = f"<{url}>"
    msg["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"
    msg.set_content(_links(item["body"], lang) + "\n\n--\n" +
                    _FOOT[lang].format(postal=_env("CASL_POSTAL_ADDRESS"), url=url))
    return msg

def _send(msg):
    with smtplib.SMTP(_env("SMTP_HOST"), int(_env("SMTP_PORT") or "587"), timeout=15) as smtp:
        if _env("SMTP_STARTTLS") != "0": smtp.starttls(context=ssl.create_default_context())
        if _env("SMTP_USER") and _env("SMTP_PASSWORD"): smtp.login(_env("SMTP_USER"), _env("SMTP_PASSWORD"))
        smtp.send_message(msg)

def run_due(now=None, send=_send) -> dict:
    """Send due steps. Fail-closed when unconfigured; skips suppressed,
    withdrawn, and subscribed (stop-on-subscribe) recipients."""
    if not configured(): return {"sent": 0, "skipped": 0, "disabled": True}
    import billing
    now = now or _now(); sent = skipped = 0
    with db.SessionLocal() as s:
        due = (s.query(WelcomeSend).filter(WelcomeSend.status == "pending",
               WelcomeSend.scheduled_at <= now).order_by(WelcomeSend.scheduled_at).limit(100).all())
        for row in due:
            consent = s.get(EmailConsent, row.email)
            if (s.get(EmailSuppression, row.email) or consent is None or consent.withdrawn_at
                    or (row.user_id and billing.is_subscribed(row.user_id))):
                row.status = "skipped"; skipped += 1; continue
            try:
                send(build_message(row.email, row.step, consent.locale))
                row.status, row.sent_at = "sent", now; sent += 1
            except Exception:
                row.status = "failed"; skipped += 1
        s.commit()
    return {"sent": sent, "skipped": skipped, "disabled": False}

class ConsentBody(BaseModel):
    consent: bool; locale: str = "en"

@router.post("/consent")
def consent(body: ConsentBody, request: Request):
    if not configured(): raise HTTPException(503, "Email sequence not configured.")
    uid = require_user_id(request)
    with db.SessionLocal() as s:
        user = s.get(User, uid)
        if not user or not user.email: raise HTTPException(422, "No email on account.")
        if body.consent:
            record_consent(s, user.email, body.locale, "signup-checkbox",
                           request.client.host if request.client else "", uid)
            enroll(s, user.email, uid)
        else:
            suppress(s, user.email, "consent-withdrawn")
        s.commit()
    return {"status": "ok"}

@router.get("/unsubscribe")
def unsubscribe_confirm(token: str = ""):
    email = verify(token) if configured() else None
    if not email: return HTMLResponse("<p>Invalid link.</p>", status_code=400)
    return HTMLResponse(f"""<html><body><p>Unsubscribe {html.escape(email)} from Road to CISSP emails?</p>
<form method="post" action="/api/welcome/unsubscribe?token={html.escape(token)}">
<button type="submit">Unsubscribe</button></form></body></html>""")

@router.post("/unsubscribe")
def unsubscribe(token: str = ""):
    email = verify(token) if configured() else None
    if not email: raise HTTPException(400, "Invalid link.")
    with db.SessionLocal() as s:
        suppress(s, email); s.commit()
    return HTMLResponse("<p>Unsubscribed. You will not receive further welcome emails.</p>")

@router.post("/run-due")
def run_due_endpoint(x_welcome_cron_token: str = Header(default="")):
    if not _env("WELCOME_CRON_TOKEN") or not hmac.compare_digest(x_welcome_cron_token, _env("WELCOME_CRON_TOKEN")):
        raise HTTPException(404, "Not found.")
    return run_due()
