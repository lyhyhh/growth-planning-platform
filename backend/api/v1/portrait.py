"""成长画像模块"""

from fastapi import APIRouter

router = APIRouter(tags=["成长画像"])


@router.get("/portrait/{student_id}")
def get_portrait(student_id: str):
    """获取学生成长画像"""
    return {
        "student_id": student_id,
        "dimensions": [
            {"name": "专业知识", "score": 0},
            {"name": "通用能力", "score": 0},
            {"name": "实践能力", "score": 0},
            {"name": "沟通协作", "score": 0},
            {"name": "创新能力", "score": 0},
            {"name": "职业准备度", "score": 0},
        ],
        "message": "待实现",
    }


@router.post("/portrait/{student_id}/refresh")
def refresh_portrait(student_id: str):
    """刷新成长画像"""
    return {"student_id": student_id, "status": "待实现"}
