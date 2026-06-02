# Import all the models, so that Base has them before being
# imported by Alembic or used by anything else
from app.core.db import Base  # noqa
from app.models.user import User  # noqa
from app.models.item import Item  # noqa
from app.models.file import File  # noqa
