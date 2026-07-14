"""AI 方向分析 — 调 DeepSeek API"""

import json
import os
from typing import Any
from api.v1.analysis import StudentInfo, DirectionAnalysis, AnalysisResponse

# 自动加载 .env 文件
_env_path = os.path.join(os.path.dirname(__file__), ".env")
if os.path.exists(_env_path):
    with open(_env_path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip())

DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions"


async def analyze_with_ai(student: StudentInfo) -> AnalysisResponse:
    """调 DeepSeek API 分析方向"""
    import httpx

    prompt = _build_prompt(student)

    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(
            DEEPSEEK_API_URL,
            headers={
                "Authorization": f"Bearer {DEEPSEEK_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "model": "deepseek-chat",
                "messages": [
                    {"role": "system", "content": "你是一个高校学生成长规划专家。请分析学生的就业、升学、创业方向匹配度，输出 JSON 格式结果。"},
                    {"role": "user", "content": prompt},
                ],
                "response_format": {"type": "json_object"},
                "temperature": 0.7,
                "max_tokens": 2000,
            },
        )

        if resp.status_code != 200:
            raise Exception(f"DeepSeek API 调用失败: {resp.status_code} {resp.text[:200]}")

        data = resp.json()
        content = data["choices"][0]["message"]["content"]
        return _parse_response(content)


def _build_prompt(student: StudentInfo) -> str:
    internship = "是" if student.has_internship else "否"
    project = "是" if student.has_project else "否"
    competition = "是" if student.has_competition else "否"
    paper = "是" if student.has_paper else "否"
    idea = "是" if student.has_entrepreneurship_idea else "否"
    interests = "、".join(student.interests)
    skills = "、".join(student.skill_tags)

    return f"""请根据以下学生信息，分析就业、升学、创业三个方向的匹配度，给出详细分析。

学生信息：
- 年级：{student.grade}
- 专业：{student.major}
- 兴趣标签：{interests}
- GPA：{student.gpa}
- 有实习经历：{internship}
- 有项目经历：{project}
- 项目数量：{student.project_count}
- 有竞赛获奖：{competition}
- 有科研/论文：{paper}
- 有创业想法：{idea}
- 技能标签：{skills}

请严格按照以下 JSON 格式输出（不要带 markdown 标记），注意大括号要成对：

```
{{
  "directions": [
    {{
      "name": "就业",
      "nameEn": "career",
      "score": 整数0-100,
      "level": "high或medium或low",
      "strengths": ["优势1", "优势2"],
      "gaps": ["差距1", "差距2"],
      "risks": ["风险1", "风险2"],
      "recommendations": ["建议1", "建议2"],
      "evidence": "分析依据说明"
    }},
    {{
      "name": "升学",
      "nameEn": "graduate",
      "score": 整数0-100,
      "level": "high或medium或low",
      "strengths": [],
      "gaps": [],
      "risks": [],
      "recommendations": [],
      "evidence": ""
    }},
    {{
      "name": "创业",
      "nameEn": "entrepreneurship",
      "score": 整数0-100,
      "level": "high或medium或low",
      "strengths": [],
      "gaps": [],
      "risks": [],
      "recommendations": [],
      "evidence": ""
    }}
  ],
  "comparison_summary": "综合对比建议"
}}"""


def _parse_response(content: str) -> AnalysisResponse:
    """解析 AI 返回的 JSON"""
    # 去掉可能的 markdown 包裹
    content = content.strip()
    if content.startswith("```"):
        content = content.split("\n", 1)[1]
        content = content.rsplit("```", 1)[0]

    data = json.loads(content)

    directions = []
    for d in data["directions"]:
        directions.append(DirectionAnalysis(
            name=d["name"],
            nameEn=d["nameEn"],
            score=max(0, min(100, int(d["score"]))),
            level=d["level"] if d["level"] in ("high", "medium", "low") else "medium",
            strengths=d.get("strengths", []),
            gaps=d.get("gaps", []),
            risks=d.get("risks", []),
            recommendations=d.get("recommendations", []),
            evidence=d.get("evidence", ""),
        ))

    return AnalysisResponse(
        directions=directions,
        comparison_summary=data.get("comparison_summary", ""),
    )
