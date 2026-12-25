from enum import Enum


class Status(str, Enum):
    COMPLETED = "COMPLETED"
    READING = "READING"
    WISHLIST = "WISHLIST"
    DROPPED = "DROPPED"
