from sqlalchemy.orm import Session
from infra.database.models.user import UserModel
from presentation.schemas.auth import UserInDB


def get_by_username(db: Session, username: str) -> UserInDB | None:
    return db.query(UserModel).filter(UserModel.username == username).first()
