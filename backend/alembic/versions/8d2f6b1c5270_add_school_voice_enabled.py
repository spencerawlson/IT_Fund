"""add school_classes.voice_enabled

Revision ID: 8d2f6b1c5270
Revises: 7eac4e52701a
Create Date: 2026-12-28

Voices get their own switch, off for every existing class: a school that
approved the AI tutor has not necessarily approved the voice provider.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '8d2f6b1c5270'
down_revision: Union[str, Sequence[str], None] = '7eac4e52701a'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('school_classes', sa.Column('voice_enabled', sa.Boolean(), server_default=sa.false(), nullable=False))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('school_classes', 'voice_enabled')
