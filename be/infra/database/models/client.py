import uuid
from sqlalchemy import Column, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from infra.database.models.base import Base


class ClientModel(Base):
    __tablename__ = "clients"
    id = Column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    is_active = Column(Boolean, default=True)

    # One-to-one relationship with UserModel
    user = relationship("UserModel", back_populates="client")
    user_id = Column(
        UUID(as_uuid=True), ForeignKey("users.id"), unique=True, nullable=False
    )

    # One-to-many relationship with FileModel
    files = relationship("FileModel", back_populates="client")
