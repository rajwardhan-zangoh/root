from typing import List, Optional, Tuple
from uuid import UUID
from sqlalchemy.orm import Session
from app.models.item import Item


class ItemRepository:

    def create(self, db: Session, *, name: str, description: Optional[str], category: str, owner_id: UUID) -> Item:
        db_item = Item(
            name=name,
            description=description,
            category=category,
            owner_id=owner_id
        )
        db.add(db_item)
        db.commit()
        db.refresh(db_item)
        return db_item

    def get(self, db: Session, id: UUID, owner_id: UUID) -> Optional[Item]:
        return db.query(Item).filter(Item.id == id, Item.owner_id == owner_id).first()

    def get_multi_by_owner(
        self,
        db: Session,
        *,
        owner_id: UUID,
        page: int = 1,
        limit: int = 20,
        search: Optional[str] = None,
        category: Optional[str] = None
    ) -> Tuple[List[Item], int]:
        query = db.query(Item).filter(Item.owner_id == owner_id)
        
        if search:
            query = query.filter(Item.name.ilike(f"%{search}%") | Item.description.ilike(f"%{search}%"))
            
        if category:
            query = query.filter(Item.category == category)
            
        total = query.count()
        
        offset = (page - 1) * limit
        items = query.order_by(Item.created_at.desc()).offset(offset).limit(limit).all()
        
        return items, total

    def update(self, db: Session, *, db_item: Item, name: Optional[str] = None, description: Optional[str] = None, category: Optional[str] = None) -> Item:
        if name is not None:
            db_item.name = name
        if description is not None:
            db_item.description = description
        if category is not None:
            db_item.category = category
            
        db.commit()
        db.refresh(db_item)
        return db_item

    def delete(self, db: Session, *, id: UUID, owner_id: UUID) -> bool:
        db_item = self.get(db, id, owner_id)
        if not db_item:
            return False
        db.delete(db_item)
        db.commit()
        return True


item_repo = ItemRepository()
