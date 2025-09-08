from datetime import datetime
from typing import List, Optional
from uuid import UUID

from botocore.client import ClientError
from fastapi import Depends, File, Form, HTTPException, UploadFile
from fastapi import APIRouter

from application.files.use_cases.generate_download_url import generate_download_url
from application.files.use_cases.upload_file import upload_file
from infra.storage.s3 import S3Service
from presentation.deps import get_s3_service
from presentation.schemas.file import FilePath, FileUploadBody


router = APIRouter(prefix="/files", tags=["files"])


@router.get("/{user_id}")
def get_user_files(user_id: int, folder: Optional[str] = None):
    mock_files = [
        {
            "id": 1,
            "name": "Contract_Template.pdf",
            "folder": "Modelos",
            "size": "245 KB",
            "date": "2024-01-15",
            "user_id": user_id,
        },
        {
            "id": 2,
            "name": "NDA_Agreement.pdf",
            "folder": "Jurídico",
            "size": "189 KB",
            "date": "2024-01-14",
            "user_id": user_id,
        },
    ]

    if folder:
        mock_files = [f for f in mock_files if f["folder"] == folder]

    return {
        "user_id": user_id,
        "folder_filter": folder,
        "files": mock_files,
        "total_files": len(mock_files),
    }


@router.post("/upload-files", openapi_extra={})
async def upload_files(
    company_id: UUID = Form(...),
    user_id: UUID = Form(...),
    folder: str = Form(...),
    files: List[UploadFile] = File(...),
    s3: S3Service = Depends(get_s3_service),
):
    validated_body = FileUploadBody(
        company_id=company_id, user_id=user_id, folder=folder
    )

    try:
        upload_file(
            validated_body,
            files,
            s3,
        )
    except Exception as e:
        print("Upload Exception: ", e)
        raise HTTPException(status_code=400, detail=f"Failed to upload files: {e}")

    return {
        "success": True,
        "message": f"Successfully uploaded {len(files)} file(s)",
    }


@router.delete("/")
def delete_files(file_ids: List[int], user_id: int):
    # TODO connect to models
    return {
        "success": True,
        "message": f"Successfully deleted {len(file_ids)} file(s)",
        "user_id": user_id,
        "deleted_file_ids": file_ids,
        "deletion_date": datetime.now().isoformat(),
    }


@router.get("/download_url")
def download_url(
    user_id: UUID, filename: str, bucket: UUID, s3=Depends(get_s3_service)
):
    generate_download_url(FilePath(user_id, filename), bucket, s3)
