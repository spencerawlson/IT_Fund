#!/usr/bin/env python3
"""Erase the personal data still held for accounts deleted before 2026-12-28.

Until then, deleting an account from the admin panel only hid it, and reviews
and logged names survived every deletion. Prints counts only, never names.

    python erase_deleted_accounts.py           # count, change nothing
    python erase_deleted_accounts.py --erase   # erase, permanently

Needs DATABASE_URL. Accounts that are not deleted are never touched, and
running it again is harmless.
"""
from __future__ import annotations

import os
import sys

from sqlalchemy import func, or_

import db
from account import PERSONAL_ROWS, erase_personal_data
from db_models import AdminAuditLog, User


def leftovers(s) -> dict[str, int]:
    """What deleted accounts still hold, by kind; empty when nothing is left."""
    deleted = s.query(User.id).filter(User.deleted_at.is_not(None))
    counts = {
        "accounts with a name, email, picture or campaign tag": deleted.filter(or_(
            User.display_name != "", User.email.is_not(None), User.avatar_url.is_not(None), User.attribution_tag.is_not(None),
        )).count(),
        # Only account edits log a name or email.
        "admin log entries with a name or email": sum(1 for (details,) in s.query(AdminAuditLog.details).filter(
            AdminAuditLog.action == "account.update", AdminAuditLog.target_user_id.in_(deleted)) if details),
    }
    for column in PERSONAL_ROWS:
        counts[column.class_.__tablename__] = s.query(func.count()).select_from(column.class_).filter(column.in_(deleted)).scalar()
    return {kind: n for kind, n in counts.items() if n}


def run(erase: bool) -> dict[str, int]:
    """Count, then erase when asked, in one transaction. Returns what was found."""
    with db.SessionLocal() as s:
        found = leftovers(s)
        if erase and found:
            for user in s.query(User).filter(User.deleted_at.is_not(None)).all():
                erase_personal_data(s, user)
            s.flush()
            if left := leftovers(s):
                raise RuntimeError(f"Nothing was changed: these would remain: {left}")
            s.commit()
    return found


def main(args: list[str]) -> int:
    if args not in ([], ["--erase"]):
        print(__doc__)
        return 2
    if not os.environ.get("DATABASE_URL"):
        print("DATABASE_URL is not set, so this would read the wrong database. Nothing was done.")
        return 2
    found = run(erase=bool(args))
    for kind, n in found.items():
        print(f"{n:>7}  {kind}")
    if not found:
        print("Nothing to erase: deleted accounts hold no personal data.")
    elif args:
        print("Erased, permanently.")
    else:
        print("Counted only, nothing was changed. Back up, then run again with --erase to erase these.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
