"""通用数据模型（Pydantic Schema）"""

from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class PaginationParams(BaseModel):
    page: int = 1
    page_size: int = 20


class ApiResponse(BaseModel):
    code: int = 200
    message: str = "success"
    data: Optional[dict] = None
