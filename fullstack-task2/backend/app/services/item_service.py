from typing import List, Optional, Tuple
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.item import Item
from app.repositories.item_repo import item_repo
from app.schemas.item import ItemCreate, ItemUpdate


class ItemService:

    def create_item(self, db: Session, *, obj_in: ItemCreate, owner_id: UUID) -> Item:
        return item_repo.create(
            db,
            name=obj_in.name,
            description=obj_in.description,
            category=obj_in.category,
            owner_id=owner_id
        )

    def get_item(self, db: Session, id: UUID, owner_id: UUID) -> Optional[Item]:
        return item_repo.get(db, id, owner_id)

    def get_items(
        self,
        db: Session,
        *,
        owner_id: UUID,
        page: int = 1,
        limit: int = 20,
        search: Optional[str] = None,
        category: Optional[str] = None
    ) -> Tuple[List[Item], int]:
        return item_repo.get_multi_by_owner(
            db,
            owner_id=owner_id,
            page=page,
            limit=limit,
            search=search,
            category=category
        )

    def update_item(self, db: Session, *, id: UUID, obj_in: ItemUpdate, owner_id: UUID) -> Optional[Item]:
        db_item = item_repo.get(db, id, owner_id)
        if not db_item:
            return None
        return item_repo.update(
            db,
            db_item=db_item,
            name=obj_in.name,
            description=obj_in.description,
            category=obj_in.category
        )

    def delete_item(self, db: Session, id: UUID, owner_id: UUID) -> bool:
        return item_repo.delete(db, id=id, owner_id=owner_id)


item_service = ItemService()
