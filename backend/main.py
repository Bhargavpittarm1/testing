from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models
import schemas
import crud
from database import SessionLocal, engine, Base


# create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Comments API")

# enable CORS for frontend (adjust origin in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://localhost:3000"],  # Vite default 5173, CRA 3000
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/comments", response_model=list[schemas.CommentOut])
def read_comments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_comments(db, skip=skip, limit=limit)

@app.get("/comments/{comment_id}", response_model=schemas.CommentOut)
def read_comment(comment_id: int, db: Session = Depends(get_db)):
    db_comment = crud.get_comment(db, comment_id)
    if db_comment is None:
        raise HTTPException(status_code=404, detail="Comment not found")
    return db_comment

@app.post("/comments", response_model=schemas.CommentOut, status_code=201)
def create_comment(comment: schemas.CommentCreate, db: Session = Depends(get_db)):
    return crud.create_comment(db, comment)

@app.put("/comments/{comment_id}", response_model=schemas.CommentOut)
def update_comment(comment_id: int, comment: schemas.CommentUpdate, db: Session = Depends(get_db)):
    updated = crud.update_comment(db, comment_id, comment)
    if updated is None:
        raise HTTPException(status_code=404, detail="Comment not found")
    return updated

@app.delete("/comments/{comment_id}", response_model=schemas.CommentOut)
def delete_comment(comment_id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_comment(db, comment_id)
    if deleted is None:
        raise HTTPException(status_code=404, detail="Comment not found")
    return deleted
