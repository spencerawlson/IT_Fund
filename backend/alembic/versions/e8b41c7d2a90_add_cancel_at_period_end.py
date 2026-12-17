"""add cancel_at_period_end to subscriptions

Revision ID: e8b41c7d2a90
Revises: 40c372bf6ca2
Create Date: 2026-12-17 12:00:00

In-app cancel/resume: a subscriber who cancels keeps access until
current_period_end (Stripe cancel_at_period_end) while status stays
"active". The flag is synced from every subscription webhook and set
by POST /billing/cancel|resume, so the account page can say "access
until <date>" instead of "renews <date>" and offer Resume.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'e8b41c7d2a90'
down_revision: Union[str, Sequence[str], None] = '40c372bf6ca2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        'subscriptions',
        sa.Column('cancel_at_period_end', sa.Boolean(), nullable=False, server_default=sa.false()),
    )


def downgrade() -> None:
    op.drop_column('subscriptions', 'cancel_at_period_end')
