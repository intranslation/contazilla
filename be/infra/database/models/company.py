import uuid
from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from infra.database.models.base import Base


class CompanyModel(Base):
    __tablename__ = "companies"
    id = Column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    name = Column(String)
    cnpj = Column(String, nullable=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), unique=True)

    # One-to-one relationship with UserModel
    user = relationship("UserModel", back_populates="company")
