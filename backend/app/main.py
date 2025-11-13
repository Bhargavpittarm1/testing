# app/main.py
from fastapi import FastAPI, HTTPException, Depends
from typing import List

# use relative imports because this is inside the `app` package
from .database import create_db_and_tables, get_session_dep
from .models import Employee
from .schemas import EmployeeCreate, EmployeeUpdate
from . import crud
from sqlmodel import Session

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Employee CRUD API (with crud.py)")

# Allow CORS from frontend (adjust as needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.post("/employees", response_model=Employee)
def create_employee(emp: EmployeeCreate, session: Session = Depends(get_session_dep)):
    created = crud.create_employee(emp, session=session)
    return created

@app.get("/employees", response_model=List[Employee])
def list_employees(limit: int = None, offset: int = 0, session: Session = Depends(get_session_dep)):
    employees = crud.get_employees(limit=limit, offset=offset, session=session)
    return employees

@app.get("/employees/{employee_id}", response_model=Employee)
def get_employee(employee_id: int, session: Session = Depends(get_session_dep)):
    employee = crud.get_employee(employee_id, session=session)
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee

@app.put("/employees/{employee_id}", response_model=Employee)
def update_employee(employee_id: int, emp: EmployeeUpdate, session: Session = Depends(get_session_dep)):
    updated = crud.update_employee(employee_id, emp, session=session)
    if not updated:
        raise HTTPException(status_code=404, detail="Employee not found")
    return updated

@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int, session: Session = Depends(get_session_dep)):
    deleted = crud.delete_employee(employee_id, session=session)
    if not deleted:
        raise HTTPException(status_code=404, detail="Employee not found")
    return {"ok": True}
