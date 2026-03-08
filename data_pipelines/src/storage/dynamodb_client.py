class DynamoDbClient:
    def put_item(self, table: str, item: dict) -> None:
        _ = (table, item)
