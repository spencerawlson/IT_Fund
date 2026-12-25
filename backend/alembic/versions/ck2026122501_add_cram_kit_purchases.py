"""add cram_kit_purchases table

Revision ID: ck2026122501
Revises: c15sp2027ph2
Create Date: 2026-12-25

CISSP Exam Cram Kit store: one row per paid one-time $9.99 Checkout
Session, written only by the Stripe webhook (see backend/cram_kit.py).
stripe_session_id is unique so a redelivered checkout.session.completed
upserts instead of duplicating; stripe_payment_intent_id is unique so a
full-refund charge.refunded event matches exactly one purchase.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'ck2026122501'
down_revision: Union[str, Sequence[str], None] = 'c15sp2027ph2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table('cram_kit_purchases',
        sa.Column('id', sa.String(length=32), nullable=False),
        sa.Column('user_id', sa.String(length=32), nullable=False),
        sa.Column('stripe_session_id', sa.String(length=255), nullable=False),
        sa.Column('stripe_payment_intent_id', sa.String(length=255), nullable=True),
        sa.Column('amount_total', sa.Integer(), nullable=True),
        sa.Column('currency', sa.String(length=8), nullable=True),
        sa.Column('status', sa.String(length=16), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('stripe_session_id'),
        sa.UniqueConstraint('stripe_payment_intent_id')
    )
    op.create_index(op.f('ix_cram_kit_purchases_user_id'), 'cram_kit_purchases', ['user_id'], unique=False)
    op.create_index(op.f('ix_cram_kit_purchases_status'), 'cram_kit_purchases', ['status'], unique=False)


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index(op.f('ix_cram_kit_purchases_status'), table_name='cram_kit_purchases')
    op.drop_index(op.f('ix_cram_kit_purchases_user_id'), table_name='cram_kit_purchases')
    op.drop_table('cram_kit_purchases')
