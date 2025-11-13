# crud.py
# app/crud.py
from typing import List, Optional
from sqlmodel import Session, select

# use relative imports because this file lives inside the `app` package
from .database import get_session
from .models import Employee
from .schemas import EmployeeCreate, EmployeeUpdate



def create_employee(payload: EmployeeCreate, session: Optional[Session] = None) -> Employee:
    """
    Create and return a new Employee.
    If a session is not provided, this function will open and close its own session.
    """
    def _create(sess: Session):
        emp = Employee.from_orm(payload)
        sess.add(emp)
        sess.commit()
        sess.refresh(emp)
        return emp

    if session:
        return _create(session)
    with get_session() as sess:
        return _create(sess)


def get_employee(employee_id: int, session: Optional[Session] = None) -> Optional[Employee]:
    """
    Return the employee with the given id, or None if not found.
    """
    def _get(sess: Session):
        return sess.get(Employee, employee_id)

    if session:
        return _get(session)
    with get_session() as sess:
        return _get(sess)


def get_employees(limit: Optional[int] = None, offset: int = 0, session: Optional[Session] = None) -> List[Employee]:
    """
    Return a list of employees. Supports optional pagination via limit & offset.
    """
    def _list(sess: Session):
        stmt = select(Employee).offset(offset)
        if limit is not None:
            stmt = stmt.limit(limit)
        return sess.exec(stmt).all()

    if session:
        return _list(session)
    with get_session() as sess:
        return _list(sess)


def update_employee(employee_id: int, payload: EmployeeUpdate, session: Optional[Session] = None) -> Optional[Employee]:
    """
    Update an employee with fields from payload (only fields set will be updated).
    Returns the updated Employee or None if not found.
    """
    def _update(sess: Session):
        employee = sess.get(Employee, employee_id)
        if not employee:
            return None
        update_data = payload.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(employee, key, value)
        sess.add(employee)
        sess.commit()
        sess.refresh(employee)
        return employee

    if session:
        return _update(session)
    with get_session() as sess:
        return _update(sess)


def delete_employee(employee_id: int, session: Optional[Session] = None) -> bool:
    """
    Delete an employee by id. Returns True if deleted, False if not found.
    """
    def _delete(sess: Session):
        employee = sess.get(Employee, employee_id)
        if not employee:
            return False
        sess.delete(employee)
        sess.commit()
        return True

    if session:
        return _delete(session)
    with get_session() as sess:
        return _delete(sess)
