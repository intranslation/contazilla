from fastapi import HTTPException, status

from application.identity.services.identity_service import (
    create_access_token,
    verify_password,
)
from infra.database.repository.user import get_by_username
from presentation.schemas.auth import User


def authenticate_user(db, username, password: str):
    # Do user auth here
    user = get_by_username(db, username)

    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(data={"id": str(user.id), "sub": user.username})
    return access_token
