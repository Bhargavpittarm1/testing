from sqlalchemy.orm import Session
from app import models, schemas

def get_officers(db: Session):
    return db.query(models.Officer).all()

def get_officer(db: Session, officer_id: int):
    return db.query(models.Officer).filter(models.Officer.id == officer_id).first()

def create_officer(db: Session, officer: schemas.OfficerCreate):
    db_officer = models.Officer(**officer.dict())
    db.add(db_officer)
    db.commit()
    db.refresh(db_officer)
    return db_officer

def update_officer(db: Session, officer_id: int, officer: schemas.OfficerUpdate):
    db_officer = get_officer(db, officer_id)
    if not db_officer:
        return None

    for key, value in officer.dict(exclude_unset=True).items():
        setattr(db_officer, key, value)

    db.commit()
    db.refresh(db_officer)
    return db_officer

def delete_officer(db: Session, officer_id: int):
    db_officer = get_officer(db, officer_id)
    if not db_officer:
        return None

    db.delete(db_officer)
    db.commit()
    return True
