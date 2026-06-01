from typing import List, Optional
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate


def get_task(db: Session, task_id: int) -> Optional[Task]:
    return db.get(Task, task_id)


def get_tasks(
    db: Session, 
    skip: int = 0, 
    limit: int = 100, 
    completed: Optional[bool] = None
) -> List[Task]:
    query = select(Task)
    if completed is not None:
        query = query.where(Task.completed == completed)
    
    # Order by updated_at descending, then created_at descending
    query = query.order_by(Task.updated_at.desc(), Task.id.desc())
    return list(db.scalars(query.offset(skip).limit(limit)).all())


def create_task(db: Session, task_in: TaskCreate) -> Task:
    db_task = Task(
        title=task_in.title,
        description=task_in.description,
        completed=task_in.completed,
        due_date=task_in.due_date,
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


def update_task(db: Session, db_task: Task, task_in: TaskUpdate) -> Task:
    update_data = task_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


def delete_task(db: Session, task_id: int) -> Optional[Task]:
    db_task = db.get(Task, task_id)
    if db_task:
        db.delete(db_task)
        db.commit()
        return db_task
    return None
