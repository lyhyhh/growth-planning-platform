"""规划生成模块"""

from fastapi import APIRouter

router = APIRouter(tags=["规划生成"])


@router.post("/plan/generate")
def generate_plan():
    """生成成长规划"""
    return {"status": "待实现", "message": "规划生成功能待实现"}


@router.get("/plan/{student_id}")
def get_plan(student_id: str):
    """获取当前规划"""
    return {"student_id": student_id, "status": "待实现"}


@router.get("/plan/{student_id}/history")
def get_plan_history(student_id: str):
    """获取历史规划"""
    return {"student_id": student_id, "plans": [], "message": "待实现"}
