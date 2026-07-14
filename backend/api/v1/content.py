"""内容生成模块"""

from fastapi import APIRouter

router = APIRouter(tags=["内容生成"])

CONTENT_TYPES = [
    {"id": "report", "name": "成长报告", "status": "ready"},
    {"id": "resume", "name": "简历初稿", "status": "pending"},
    {"id": "statement", "name": "个人陈述", "status": "pending"},
    {"id": "story", "name": "成长故事", "status": "pending"},
    {"id": "video_script", "name": "视频脚本", "status": "pending"},
    {"id": "poster", "name": "海报文案", "status": "pending"},
]


@router.get("/content/types")
def list_content_types():
    """获取内容类型列表"""
    return {"types": CONTENT_TYPES}


@router.post("/content/{content_type}/generate")
def generate_content(content_type: str):
    """生成内容"""
    return {"content_type": content_type, "status": "待实现"}


@router.get("/content/history")
def get_content_history():
    """获取生成历史"""
    return {"records": [], "message": "待实现"}
