import boto3
from boto3.session import Config
from botocore.client import ClientError
from dotenv import load_dotenv
from fastapi import UploadFile

from presentation.schemas.file import FilePath
from shared.settings import settings

load_dotenv()


class S3Service:
    s3: boto3.client

    def __init__(self):
        self.s3 = boto3.client(
            service_name="s3",
            endpoint_url=settings.s3_endpoint_url,
            aws_access_key_id=settings.aws_access_key_id,
            aws_secret_access_key=settings.aws_secret_access_key,
            config=Config(signature_version="s3v4"),
            region_name=settings.aws_region,
        )

    def create_bucket(self, bucket_name):
        try:
            self.s3.create_bucket(Bucket=bucket_name)
        except ClientError as e:
            print(e)
            return False
        return True

    def upload_object(self, file: UploadFile, bucket: str, filepath: str):
        self.s3.upload_fileobj(Fileobj=file.file, Bucket=bucket, Key=filepath)

    def bucket_exists(self, bucket: str):
        try:
            req = self.s3.head_bucket(Bucket=bucket)
            return True if req["ResponseMetadata"]["HTTPStatusCode"] == 200 else False
        except Exception as e:
            print("rqrqwrqwrqw ", e)
            return False

    def generate_presigned_url(self, bucket: str, filepath: FilePath):
        try:
            url = self.s3.generate_presigned_url(
                "get_object",
                Params={"Bucket": bucket, "Key": filepath.get_path()},
                ExpiresIn=60,
            )
            return url
        except ClientError:
            raise Exception("File not found")
