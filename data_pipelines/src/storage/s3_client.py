import json

import boto3
from botocore.exceptions import BotoCoreError, ClientError


class S3Client:
    def write_json(self, bucket: str, key: str, payload: dict) -> None:
        try:
            client = boto3.client("s3")
            client.put_object(
                Bucket=bucket,
                Key=key,
                Body=json.dumps(payload).encode("utf-8"),
                ContentType="application/json",
            )
        except (ClientError, BotoCoreError):
            # Allow local runs without AWS credentials.
            return
