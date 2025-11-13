# models.py
from sqlmodel import SQLModel, Field
from typing import Optional

class Employee(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    email: str
    position: Optional[str] = None
    salary: Optional[float] = None
