# schemas.py
from sqlmodel import SQLModel
from typing import Optional

class EmployeeCreate(SQLModel):
    first_name: str
    last_name: str
    email: str
    position: Optional[str] = None
    salary: Optional[float] = None

class EmployeeRead(EmployeeCreate):
    id: int

class EmployeeUpdate(SQLModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[str] = None
    position: Optional[str] = None
    salary: Optional[float] = None
