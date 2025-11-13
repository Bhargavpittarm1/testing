from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CommentBase(BaseModel):
    author: str
    content: str

class CommentCreate(CommentBase):
    pass

class CommentUpdate(BaseModel):
    author: Optional[str] = None
    content: Optional[str] = None

class CommentOut(CommentBase):
    id: int
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    class Config:
        orm_mode = True
