"""update status check constraints

Revision ID: c1136e4af2b2
Revises: f6ba1f72b616
Create Date: 2026-12-23 12:23:37.120427

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c1136e4af2b2'
down_revision: Union[str, Sequence[str], None] = 'f6ba1f72b616'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 1. Drop the old check constraint
    op.drop_constraint("reading_status_enum", "user_books", type_="check")

    # 2. Update any existing rows that still use the old status names
    op.execute("UPDATE user_books SET status = 'COMPLETED' WHERE status = 'READ'")
    op.execute("UPDATE user_books SET status = 'WISHLIST' WHERE status = 'WANT_TO_READ'")

    # 3. Create the new check constraint matching your updated Status enum
    op.create_check_constraint(
        "status_enum",
        "user_books",
        "status IN ('COMPLETED', 'READING', 'WISHLIST', 'DID_NOT_FINISH')",
    )


def downgrade() -> None:
    op.drop_constraint("status_enum", "user_books", type_="check")
    op.execute("UPDATE user_books SET status = 'READ' WHERE status = 'COMPLETED'")
    op.execute("UPDATE user_books SET status = 'WANT_TO_READ' WHERE status = 'WISHLIST'")
    op.create_check_constraint(
        "reading_status_enum",
        "user_books",
        "status IN ('READ', 'READING', 'WANT_TO_READ', 'DID_NOT_FINISH')",
    )
