"""add magic_link_tokens (email magic-link sign-in)

Revision ID: ml2026123001
Revises: 8d2f6b1c5270
Create Date: 2026-12-30
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = 'ml2026123001'
down_revision: Union[str, Sequence[str], None] = '8d2f6b1c5270'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        'magic_link_tokens',
        sa.Column('token_hash', sa.String(64), primary_key=True),
        sa.Column('email', sa.String(320), nullable=False),
        sa.Column('next_path', sa.String(128), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('expires_at', sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index('ix_magic_link_tokens_email', 'magic_link_tokens', ['email'])


def downgrade() -> None:
    op.drop_index('ix_magic_link_tokens_email', table_name='magic_link_tokens')
    op.drop_table('magic_link_tokens')
