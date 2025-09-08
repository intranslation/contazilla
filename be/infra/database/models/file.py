import uuid

from sqlalchemy.orm import relationship
from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.dialects.postgresql import UUID

from infra.database.models.base import Base


class FileModel(Base):
    __tablename__ = "files"
    id = Column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    bucket = Column(String, nullable=False)
    key = Column(String, nullable=False)
    filename = Column(String, nullable=False)

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    user = relationship("UserModel", back_populates="files")

    client_id = Column(UUID(as_uuid=True), ForeignKey("clients.id"), nullable=False)
    client = relationship("ClientModel", back_populates="files")
