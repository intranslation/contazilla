from typing import Annotated
from application.identity.services.identity_service import verify_token
from infra.database.database import SessionLocal
from infra.storage.s3 import S3Service
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from presentation.schemas.auth import TokenData


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")


def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    payload = verify_token(token)
    id: str = payload.get("id")
    username: str = payload.get("sub")
    print(payload)
    if username is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
        )
    return TokenData(id=id, username=username)


def get_s3_service():
    return S3Service()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
