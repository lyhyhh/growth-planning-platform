"""智能测评模块"""

from fastapi import APIRouter

router = APIRouter(tags=["智能测评"])

ASSESSMENT_TYPES = [
    {"id": "interest", "name": "兴趣测评", "time": "5分钟"},
    {"id": "ability", "name": "能力自评", "time": "8分钟"},
    {"id": "values", "name": "职业价值观测评", "time": "5分钟"},
    {"id": "habit", "name": "学习习惯测评", "time": "3分钟"},
    {"id": "career_readiness", "name": "就业准备度测评", "time": "10分钟"},
    {"id": "graduate_readiness", "name": "升学准备度测评", "time": "10分钟"},
]


@router.get("/assessment/types")
def list_assessments():
    """获取测评类型列表"""
    return {"assessments": ASSESSMENT_TYPES}


@router.post("/assessment/{assessment_id}/start")
def start_assessment(assessment_id: str):
    """开始测评"""
    return {"assessment_id": assessment_id, "status": "待实现"}


@router.post("/assessment/{assessment_id}/submit")
def submit_assessment(assessment_id: str):
    """提交测评答案"""
    return {"assessment_id": assessment_id, "status": "待实现"}


@router.get("/assessment/{assessment_id}/result")
def get_assessment_result(assessment_id: str):
    """获取测评结果"""
    return {"assessment_id": assessment_id, "message": "待实现"}
