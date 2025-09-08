from pydantic_settings import BaseSettings
from pydantic import Field
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    aws_access_key_id: str = Field(..., alias="CF_ACCESS_KEY")
    aws_secret_access_key: str = Field(..., alias="CF_SECRET_ACCESS_KEY")
    aws_region: str = Field("enam", alias="CF_REGION")
    google_client_id: str = Field("enam", alias="GOOGLE_CLIENT_ID")
    google_client_secret: str = Field("enam", alias="GOOGLE_CLIENT_SECRET")
    s3_endpoint_url: str | None = Field(None, alias="CF_URL")  # e.g., for R2
    secret_key: str = Field(None, alias="SECRET_KEY")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    database_url: str = Field(
        "postgresql://postgres:postgres@localhost:5432/contab", alias="DATABASE_URL"
    )

    class Config:
        env_file = ".env"
        extra = "allow"


settings = Settings()
