from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.api.deps import get_db

router = APIRouter()


@router.get("")
@router.get("/")
def health_check(db: Session = Depends(get_db)):
    db_status = "unhealthy"
    try:
        # Simple DB check
        db.execute(text("SELECT 1"))
        db_status = "healthy"
    except Exception as e:
        db_status = f"unhealthy: {str(e)}"

    return {
        "status": "healthy",
        "services": {
            "database": db_status
        }
    }
