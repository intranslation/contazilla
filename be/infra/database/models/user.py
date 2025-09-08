import uuid
from infra.database.database import Base
from sqlalchemy import Column, String, Boolean
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship


class UserModel(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, index=True, default=uuid.uuid4)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    hashed_password = Column(String)
    is_readonly = Column(Boolean, default=False)
    is_activated = Column(Boolean, default=True)

    # Use this for email confirmation later

    # One-to-one relationship with CompanyModel
    company = relationship("CompanyModel", back_populates="user", uselist=False)

    # One-to-one relationship with ClientModel
    client = relationship("ClientModel", back_populates="user", uselist=False)

    # One-to-many relationship with FileModel
    files = relationship("FileModel", back_populates="user")


from .company import CompanyModel
from .client import ClientModel
from .file import FileModel
