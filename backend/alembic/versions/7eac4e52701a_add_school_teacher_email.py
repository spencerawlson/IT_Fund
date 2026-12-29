"""add school_classes.teacher_email

Revision ID: 7eac4e52701a
Revises: 5c1a55e52701
Create Date: 2026-12-28

Who may open the teacher page of a class (see backend/school.py).
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '7eac4e52701a'
down_revision: Union[str, Sequence[str], None] = '5c1a55e52701'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('school_classes', sa.Column('teacher_email', sa.String(length=320), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('school_classes', 'teacher_email')
