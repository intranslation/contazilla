from fastapi import HTTPException, status
from sqlalchemy import or_

from application.identity.services.identity_service import get_password_hash
from infra.database.models.user import UserModel
from presentation.schemas.auth import User


def register_user(user: User, db) -> UserModel:
    # existing_user: UserModel | None = (
    #     db.query(UserModel)
    #     .filter(or_(UserModel.username == user.username, UserModel.email == user.email))
    #     .first()
    # )
    # if existing_user:
    #     raise HTTPException(
    #         status_code=status.HTTP_400_BAD_REQUEST,
    #         detail=(
    #             "Username already exists with this email"
    #             if existing_user.email == user.email
    #             else "Username already taken"
    #         ),
    #     )

    hashed_password = get_password_hash(user.hashed_password)

    try:
        new_user = UserModel(
            username=user.username, email=user.email, hashed_password=hashed_password
        )

        print(new_user.__dict__)

        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return new_user
    except Exception as e:
        print("Failed when creating a new user")
        print(e)
        raise Exception("couldn't create a new user")
