from sqlalchemy import Column, Integer, String, Text, DateTime, func
from .database import Base

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)       # ✅ ADD THIS
    title = Column(String(255))
    message = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
