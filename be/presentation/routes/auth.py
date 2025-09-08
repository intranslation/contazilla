from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from application.identity.use_cases.authenticate_user import authenticate_user
from application.identity.use_cases.register_user import register_user
from presentation.deps import get_current_user, get_db
from presentation.schemas.auth import Token, TokenData, User


router = APIRouter(prefix="/auth", tags=["auth"])

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")


@router.post("/token", response_model=Token)
def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    access_token = authenticate_user(db, form_data.username, form_data.password)
    return {"access_token": access_token, "token_type": "bearer"}


@router.post("/create-user")
def create_user(
    user: User,
    db: Session = Depends(get_db),
):
    try:
        new_user = register_user(user, db)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}",
        )
    return {"message": "User created successfully", "user_id": new_user.id}


@router.get("/me")
def read_users_me(current_user: Annotated[TokenData, Depends(get_current_user)]):
    return current_user
