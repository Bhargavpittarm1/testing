# database.py
from sqlmodel import create_engine, SQLModel, Session
import os
from dotenv import load_dotenv

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:example@localhost:5432/employees_db")

# create engine for your production DB
engine = create_engine(DATABASE_URL, echo=True, connect_args={"options": "-c timezone=utc"} if "sqlite" in DATABASE_URL else {})

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

# For use in CRUD functions/tests that do: "with get_session() as sess:"
def get_session() -> Session:
    return Session(engine)

# Dependency for FastAPI endpoints (generator)
def get_session_dep():
    with Session(engine) as session:
        yield session
