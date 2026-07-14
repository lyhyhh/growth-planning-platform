"""方向分析模块 — 规则引擎 + AI 深度分析"""

from fastapi import APIRouter
from pydantic import BaseModel
import time, os, traceback

router = APIRouter(tags=["方向分析"])


# ─── 数据模型 ───────────────────────────────────────────

class StudentInfo(BaseModel):
    grade: str
    major: str
    interests: list[str]
    gpa: float
    has_internship: bool
    has_project: bool
    project_count: int = 0
    has_competition: bool
    has_paper: bool
    has_entrepreneurship_idea: bool = False
    skill_tags: list[str] = []


class DirectionAnalysis(BaseModel):
    name: str
    nameEn: str
    score: int
    level: str
    strengths: list[str]
    gaps: list[str]
    risks: list[str]
    recommendations: list[str]
    evidence: str


class AnalysisResponse(BaseModel):
    directions: list[DirectionAnalysis]
    comparison_summary: str


# ─── 规则引擎 ───────────────────────────────────────────

def analyze(student: StudentInfo) -> AnalysisResponse:
    directions = [_analyze_career(student), _analyze_graduate(student), _analyze_entrepreneurship(student)]
    directions.sort(key=lambda d: d.score, reverse=True)
    best = directions[0]
    summary = f"你在「{best.name}」方向表现最突出（匹配度 {best.score}%），建议优先考虑。"
    if len(directions) > 1 and directions[1].score >= 50:
        summary += f" 同时「{directions[1].name}」方向也可作为备选方案。"
    if any(d.score < 40 for d in directions):
        summary += " 创业方向建议积累更多经验后再考虑。"
    return AnalysisResponse(directions=directions, comparison_summary=summary)


def _clamp(v: int) -> int:
    return max(0, min(100, v))


def _level(score: int) -> str:
    if score >= 70:
        return "high"
    if score >= 40:
        return "medium"
    return "low"


def _analyze_career(s: StudentInfo) -> DirectionAnalysis:
    score = 30
    if s.has_internship:
        score += 20
    score += min(s.project_count * 15, 30)
    if s.has_competition:
        score += 10
    if len(s.skill_tags) >= 3:
        score += 10
    if s.grade in ("大三", "大四"):
        score += 10
    if not s.has_project and not s.has_internship:
        score -= 15
    score = _clamp(score)

    strengths = []
    if s.project_count > 0:
        strengths.append(f"项目经历丰富（{s.project_count}个项目）")
    if len(s.skill_tags) >= 2:
        strengths.append(f"技能匹配度好（{'/'.join(s.skill_tags[:3])}）")
    if s.has_competition:
        strengths.append("有竞赛获奖经历")
    if s.has_internship:
        strengths.append("有实习经验")
    if not strengths:
        strengths = ["基础素质良好"]

    gaps = []
    if not s.has_internship:
        gaps.append("缺少实习经验")
    if s.grade in ("大一", "大二"):
        gaps.append("尚未明确职业方向")
    if len(s.skill_tags) < 3:
        gaps.append("技能储备待加强")

    risks = ["目标岗位竞争激烈"]
    if not s.has_internship:
        risks.append("部分企业实习经历为硬性要求")

    recommendations = []
    if not s.has_internship:
        recommendations.append("优先寻找暑期实习（建议6-8月）")
    recommendations.append("明确目标岗位方向，针对性准备")
    if s.grade in ("大三", "大四"):
        recommendations.append("开始完善简历和作品集")

    evidence = f"基于你的{s.project_count}段项目经历、{len(s.skill_tags)}项技能标签{'和竞赛获奖' if s.has_competition else ''}分析。"

    return DirectionAnalysis(
        name="就业", nameEn="career", score=score, level=_level(score),
        strengths=strengths, gaps=gaps, risks=risks,
        recommendations=recommendations, evidence=evidence,
    )


def _analyze_graduate(s: StudentInfo) -> DirectionAnalysis:
    score = 25
    if s.gpa >= 3.5:
        score += 25
    elif s.gpa >= 3.0:
        score += 15
    else:
        score += 5
    if s.has_paper:
        score += 20
    if s.has_competition:
        score += 10
    if s.grade in ("大一", "大二"):
        score += 10
    if s.grade == "大三":
        score += 5
    score = _clamp(score)

    strengths = []
    if s.gpa >= 3.5:
        strengths.append(f"学业成绩优秀（GPA {s.gpa}）")
    elif s.gpa >= 3.0:
        strengths.append(f"专业成绩稳定（GPA {s.gpa}）")
    if s.has_competition:
        strengths.append("有竞赛加分项")
    if s.has_paper:
        strengths.append("有科研/论文经历")

    gaps = []
    if not s.has_paper:
        gaps.append("科研经历不足")
    gaps.append("目标院校和专业方向待确定")

    risks = ["目标院校报考人数逐年上升"]
    if s.gpa < 3.0:
        risks.append("GPA 偏低，保研资格可能受限")

    recommendations = ["确定目标院校和专业方向"]
    if not s.has_paper:
        recommendations.append("联系导师或参与实验室项目")
    recommendations.append("制定备考时间表")

    evidence = f"基于你的GPA {s.gpa}和当前{s.grade}年级分析。"

    return DirectionAnalysis(
        name="升学", nameEn="graduate", score=score, level=_level(score),
        strengths=strengths, gaps=gaps, risks=risks,
        recommendations=recommendations, evidence=evidence,
    )


def _analyze_entrepreneurship(s: StudentInfo) -> DirectionAnalysis:
    score = 20
    if s.has_entrepreneurship_idea:
        score += 25
    if s.has_project and s.project_count >= 2:
        score += 15
    elif s.has_project:
        score += 10
    if s.has_competition:
        score += 10
    business_skills = [t for t in s.skill_tags if t.lower() in ("产品", "设计", "运营", "管理", "市场")]
    if business_skills:
        score += 10
    score = _clamp(score)

    strengths = []
    if s.has_entrepreneurship_idea:
        strengths.append("有创业想法/创意")
    if s.has_project:
        strengths.append("具备产品实现基础能力")

    gaps = ["缺少市场验证和用户反馈", "商业模式待规划", "创业团队和资源不足"]

    risks = ["执行风险较高，成功率低于10%", "可能影响正常学业进度"]

    recommendations = ["先进行小规模市场验证", "参加创业大赛积累经验", "寻找志同道合的合伙人"]

    evidence = f"基于你的{'创业想法' if s.has_entrepreneurship_idea else '个人兴趣'}{'和项目经历' if s.has_project else ''}评估。"

    return DirectionAnalysis(
        name="创业", nameEn="entrepreneurship", score=score, level=_level(score),
        strengths=strengths, gaps=gaps, risks=risks,
        recommendations=recommendations, evidence=evidence,
    )


# ─── API 接口 ─────────────────────────────────────────

@router.post("/analysis/analyze", response_model=AnalysisResponse)
def analyze_directions(student: StudentInfo):
    """方向分析 — 规则引擎"""
    return analyze(student)


@router.post("/analysis/analyze-ai")
async def analyze_directions_ai(student: StudentInfo):
    """方向分析 — AI 深度分析"""
    from ai_analyzer import analyze_with_ai
    try:
        return await analyze_with_ai(student)
    except Exception as e:
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=502, content={"error": "ai_analysis_failed", "message": str(e)})
