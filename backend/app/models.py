
from sqlalchemy import Column, Integer, String, Boolean, Date
from .database import Base

class Officer(Base):
    __tablename__ = "officers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    rank = Column(String)
    badge_no = Column(String, unique=True, nullable=False)
    station = Column(String)
    phone = Column(String)
    email = Column(String)
    joined_date = Column(Date)
    active = Column(Boolean, default=True)
