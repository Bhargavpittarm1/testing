from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from . import models, schemas, crud
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/students/", response_model=schemas.StudentOut)
def create(student: schemas.StudentCreate, db: Session = Depends(get_db)):
    return crud.create_student(db, student)

@app.get("/students/", response_model=list[schemas.StudentOut])
def read_all(db: Session = Depends(get_db)):
    return crud.get_students(db)

@app.get("/students/{id}", response_model=schemas.StudentOut)
def read_one(id: int, db: Session = Depends(get_db)):
    data = crud.get_student(db, id)
    if not data:
        raise HTTPException(status_code=404, detail="Not found")
    return data

@app.put("/students/{id}", response_model=schemas.StudentOut)
def update(id: int, student: schemas.StudentUpdate, db: Session = Depends(get_db)):
    updated = crud.update_student(db, id, student)
    if not updated:
        raise HTTPException(status_code=404, detail="Not found")
    return updated

@app.delete("/students/{id}")
def delete(id: int, db: Session = Depends(get_db)):
    deleted = crud.delete_student(db, id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Not found")
    return {"status": "deleted"}
