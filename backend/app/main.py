# backend/app/main.py
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

# Use absolute imports only
from app.database import Base, engine, get_db
from app import models, schemas, crud

# Create tables (dev)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="police-crud")

# Allow React frontend to access API (dev only)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/officers/", response_model=list[schemas.Officer])
def read_officers(db: Session = Depends(get_db)):
    return crud.get_officers(db)


@app.get("/officers/{officer_id}", response_model=schemas.Officer)
def read_officer(officer_id: int, db: Session = Depends(get_db)):
    officer = crud.get_officer(db, officer_id)
    if not officer:
        raise HTTPException(status_code=404, detail="Officer not found")
    return officer


@app.post("/officers/", response_model=schemas.Officer)
def create_new_officer(officer: schemas.OfficerCreate, db: Session = Depends(get_db)):
    return crud.create_officer(db, officer)


@app.put("/officers/{officer_id}", response_model=schemas.Officer)
def update_officer(officer_id: int, officer: schemas.OfficerUpdate, db: Session = Depends(get_db)):
    new = crud.update_officer(db, officer_id, officer)
    if not new:
        raise HTTPException(status_code=404, detail="Officer not found")
    return new


@app.delete("/officers/{officer_id}")
def remove_officer(officer_id: int, db: Session = Depends(get_db)):
    success = crud.delete_officer(db, officer_id)
    if not success:
        raise HTTPException(status_code=404, detail="Officer not found")
    return {"message": "Officer deleted successfully"}
