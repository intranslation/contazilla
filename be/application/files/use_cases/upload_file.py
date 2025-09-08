from typing import List

from fastapi import UploadFile

from infra.storage.s3 import S3Service
from presentation.schemas.file import FilePath, FileUploadBody


def upload_file(body: FileUploadBody, files: List[UploadFile], s3: S3Service):
    bucket_exists = s3.bucket_exists(body.get_bucket())
    print("about the bucket ", bucket_exists)
    if not bucket_exists:
        print(f"bucket {body.get_bucket()} doesn't exist, creating it...")

        is_created = s3.create_bucket(str(body.get_bucket()))

        if not is_created:
            raise Exception("Couldn't create a new bucket")

    for file in files:
        filepath = FilePath(user_id=body.user_id, filename=file.filename)

        print(f"uploading {file.filename}")
        s3.upload_object(
            file=file, bucket=body.get_bucket(), filepath=filepath.get_path()
        )
