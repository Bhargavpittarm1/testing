
from pydantic import BaseModel
from typing import Optional
from datetime import date

class OfficerBase(BaseModel):
    name: str
    rank: Optional[str] = None
    badge_no: str
    station: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    joined_date: Optional[date] = None
    active: Optional[bool] = True


class OfficerCreate(OfficerBase):
    pass


class OfficerUpdate(BaseModel):
    name: Optional[str]
    rank: Optional[str]
    station: Optional[str]
    phone: Optional[str]
    email: Optional[str]
    joined_date: Optional[date]
    active: Optional[bool]


class Officer(OfficerBase):
    id: int

    class Config:
        orm_mode = True
