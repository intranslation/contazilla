from fastapi.responses import RedirectResponse

from infra.storage.s3 import S3Service
from presentation.schemas.file import FilePath


def generate_download_url(path: FilePath, bucket: str, s3: S3Service):
    url = s3.generate_presigned_url(bucket, path)
    return RedirectResponse(url)
