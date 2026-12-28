"""add school_classes and school_members tables

Revision ID: 5c1a55e52701
Revises: ck2026122501
Create Date: 2026-12-28

Classes sold to schools (see backend/school.py): seats, an end date and a
join link; one member row per student.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '5c1a55e52701'
down_revision: Union[str, Sequence[str], None] = 'ck2026122501'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table('school_classes',
        sa.Column('id', sa.String(length=32), nullable=False),
        sa.Column('school_name', sa.String(length=120), nullable=False),
        sa.Column('class_name', sa.String(length=120), nullable=False),
        sa.Column('seats', sa.Integer(), nullable=False),
        sa.Column('ends_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('join_code', sa.String(length=32), nullable=False),
        sa.Column('ai_enabled', sa.Boolean(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('join_code')
    )
    op.create_table('school_members',
        sa.Column('class_id', sa.String(length=32), nullable=False),
        sa.Column('user_id', sa.String(length=32), nullable=False),
        sa.Column('joined_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['class_id'], ['school_classes.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('class_id', 'user_id')
    )
    op.create_index(op.f('ix_school_members_user_id'), 'school_members', ['user_id'], unique=False)


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index(op.f('ix_school_members_user_id'), table_name='school_members')
    op.drop_table('school_members')
    op.drop_table('school_classes')
