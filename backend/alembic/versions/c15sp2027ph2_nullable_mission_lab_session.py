"""mission_attempts.lab_session_id nullable (lab-optional missions)

Revision ID: c15sp2027ph2
Revises: e8b41c7d2a90
Create Date: 2026-12-17

CISSP Phase 2 decision-board missions wrap no lab, so their attempts have
no lab session: lab_session_id becomes NULLable. Existing lab-mission rows
are untouched. Downgrade restores NOT NULL and will fail if decision-board
attempts (NULL lab_session_id) exist — delete or backfill those first.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c15sp2027ph2'
down_revision: Union[str, Sequence[str], None] = 'e8b41c7d2a90'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema. batch_alter_table so SQLite (dev/tests) recreates
    the table instead of emitting ALTER COLUMN, which it cannot parse;
    on Postgres this is a plain ALTER."""
    with op.batch_alter_table('mission_attempts') as batch:
        batch.alter_column(
            'lab_session_id',
            existing_type=sa.String(length=64),
            nullable=True,
        )


def downgrade() -> None:
    """Downgrade schema."""
    with op.batch_alter_table('mission_attempts') as batch:
        batch.alter_column(
            'lab_session_id',
            existing_type=sa.String(length=64),
            nullable=False,
        )
