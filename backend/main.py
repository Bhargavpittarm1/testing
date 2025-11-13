from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .models import Notification
from .schemas import NotificationCreate
from .database import Base, engine, SessionLocal

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.post("/notifications")
def create_notification(data: NotificationCreate):
    db = SessionLocal()
    new_note = Notification(
        user_id=data.user_id,
        title=data.title,
        message=data.message
    )
    db.add(new_note)
    db.commit()
    db.refresh(new_note)
    db.close()
    return new_note

@app.get("/notifications")
def get_notifications():
    db = SessionLocal()
    items = db.query(Notification).all()
    db.close()
    return items

@app.delete("/notifications/{note_id}")
def delete_notification(note_id: int):
    db = SessionLocal()
    note = db.query(Notification).filter(Notification.id == note_id).first()
    if not note:
        db.close()
        return {"error": "Notification not found"}
    
    db.delete(note)
    db.commit()
    db.close()
    return {"message": "Notification deleted successfully"}


@app.put("/notifications/{note_id}")
def update_notification(note_id: int, data: NotificationCreate):
    db = SessionLocal()
    note = db.query(Notification).filter(Notification.id == note_id).first()

    if not note:
        db.close()
        return {"error": "Notification not found"}

    note.user_id = data.user_id
    note.title = data.title
    note.message = data.message

    db.commit()
    db.refresh(note)
    db.close()

    return note
