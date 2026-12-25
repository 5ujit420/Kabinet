from datetime import datetime

from pydantic import UUID4, BaseModel, ConfigDict

from app.core.types import Status


class BookInfo(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID4
    title: str
    author: str


class BookIn(BaseModel):
    title: str
    author: str
    status: Status


class BookOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID4
    book: BookInfo
    status: Status
    added_at: datetime


class QueryIn(BaseModel):
    offset: int = 0
    limit: int = 10
    search: str | None = None
