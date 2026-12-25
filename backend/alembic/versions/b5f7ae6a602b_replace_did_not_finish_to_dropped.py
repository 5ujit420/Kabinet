"""replace DID_NOT_FINISH to DROPPED

Revision ID: b5f7ae6a602b
Revises: c1136e4af2b2
Create Date: 2026-12-23 12:28:55.511617

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b5f7ae6a602b'
down_revision: Union[str, Sequence[str], None] = 'c1136e4af2b2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.drop_constraint("status_enum", "user_books", type_="check")
    op.execute("UPDATE user_books SET status = 'DROPPED' WHERE status = 'DID_NOT_FINISH'")
    op.create_check_constraint(
        "status_enum",
        "user_books",
        "status IN ('COMPLETED', 'READING', 'WISHLIST', 'DROPPED')",
    )


def downgrade() -> None:
    op.drop_constraint("status_enum", "user_books", type_="check")
    op.execute("UPDATE user_books SET status = 'DID_NOT_FINISH' WHERE status = 'DROPPED'")
    op.create_check_constraint(
        "status_enum",
        "user_books",
        "status IN ('COMPLETED', 'READING', 'WISHLIST', 'DID_NOT_FINISH')",
    )
