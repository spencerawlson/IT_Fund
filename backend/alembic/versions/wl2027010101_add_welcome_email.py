"""add email_consents, email_suppressions, welcome_sends"""
from alembic import op
import sqlalchemy as sa
revision = "wl2027010101"
down_revision = "ml2026123001"
branch_labels = None
depends_on = None
def upgrade():
    op.create_table("email_consents", sa.Column("email", sa.String(320), primary_key=True),
        sa.Column("user_id", sa.String(32)), sa.Column("locale", sa.String(8), server_default="en"),
        sa.Column("source", sa.String(64), server_default=""), sa.Column("ip", sa.String(64), server_default=""),
        sa.Column("consented_at", sa.DateTime(timezone=True)), sa.Column("withdrawn_at", sa.DateTime(timezone=True)))
    op.create_index("ix_email_consents_user_id", "email_consents", ["user_id"])
    op.create_table("email_suppressions", sa.Column("email", sa.String(320), primary_key=True),
        sa.Column("reason", sa.String(64), server_default="unsubscribe"),
        sa.Column("created_at", sa.DateTime(timezone=True)))
    op.create_table("welcome_sends", sa.Column("id", sa.String(32), primary_key=True),
        sa.Column("email", sa.String(320)), sa.Column("user_id", sa.String(32)),
        sa.Column("step", sa.Integer()), sa.Column("scheduled_at", sa.DateTime(timezone=True)),
        sa.Column("sent_at", sa.DateTime(timezone=True)), sa.Column("status", sa.String(16), server_default="pending"),
        sa.UniqueConstraint("email", "step", name="uq_welcome_email_step"))
    op.create_index("ix_welcome_sends_email", "welcome_sends", ["email"])
    op.create_index("ix_welcome_sends_scheduled_at", "welcome_sends", ["scheduled_at"])
def downgrade():
    op.drop_table("welcome_sends"); op.drop_table("email_suppressions"); op.drop_table("email_consents")
