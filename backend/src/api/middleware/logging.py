import time
from collections.abc import Awaitable, Callable

from fastapi import Request, Response


async def request_timing_middleware(
    request: Request, call_next: Callable[[Request], Awaitable[Response]]
) -> Response:
    start = time.perf_counter()
    response = await call_next(request)
    elapsed_ms = round((time.perf_counter() - start) * 1000, 2)
    response.headers["x-response-time-ms"] = str(elapsed_ms)
    return response
