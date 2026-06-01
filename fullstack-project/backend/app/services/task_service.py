from typing import List, Optional
from sqlalchemy.orm import Session
from app.crud import task as crud_task
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate


def get_by_id(db: Session, task_id: int) -> Optional[Task]:
    return crud_task.get_task(db, task_id)


def list_tasks(
    db: Session, 
    skip: int = 0, 
    limit: int = 100, 
    completed: Optional[bool] = None
) -> List[Task]:
    return crud_task.get_tasks(db, skip=skip, limit=limit, completed=completed)


def create(db: Session, task_in: TaskCreate) -> Task:
    return crud_task.create_task(db, task_in)


def update(db: Session, task_id: int, task_in: TaskUpdate) -> Optional[Task]:
    db_task = crud_task.get_task(db, task_id)
    if not db_task:
        return None
    return crud_task.update_task(db, db_task, task_in)


def remove(db: Session, task_id: int) -> Optional[Task]:
    return crud_task.delete_task(db, task_id)
