from uuid import UUID
from pydantic import BaseModel


class FileUploadBody(BaseModel):
    company_id: UUID
    user_id: UUID
    folder: str

    def get_bucket(self):
        return str(self.company_id)


class FilePath:
    path: str

    def __init__(self, user_id: UUID, filename: str):
        self.path = f"{str(user_id)}/{filename}"

    def get_path(self):
        return self.path
