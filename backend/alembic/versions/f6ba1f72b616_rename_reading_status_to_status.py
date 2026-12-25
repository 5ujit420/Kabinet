"""rename reading_status to status

Revision ID: f6ba1f72b616
Revises: 40ea5400d8ac
Create Date: 2026-12-23 10:28:58.365164

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'f6ba1f72b616'
down_revision: Union[str, Sequence[str], None] = '40ea5400d8ac'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

def upgrade() -> None:
    op.alter_column("user_books", "reading_status", new_column_name="status")


def downgrade() -> None:
    op.alter_column("user_books", "status", new_column_name="reading_status")

