"""智能问答模块 — 调 DeepSeek AI"""

import os, json
from fastapi import APIRouter
from pydantic import BaseModel

# 自动加载 .env
_env_path = os.path.join(os.path.dirname(__file__), "..", "..", ".env")
if os.path.exists(_env_path):
    with open(_env_path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                os.environ.setdefault(k.strip(), v.strip())

router = APIRouter(tags=["智能问答"])

DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions"

SYSTEM_PROMPT = """你是一个高校学生成长规划助手，专门为大学生提供以下帮助：
1. 专业学习建议 — 学习方法、课程选择、技能提升
2. 就业准备 — 简历优化、面试技巧、职业规划、实习建议
3. 考研/升学 — 备考策略、院校选择、科研准备、保研留学
4. 创业指导 — 想法验证、商业模式、团队建设、资源获取
5. 时间管理 — 学习计划、目标设定、效率提升
6. 竞赛/项目 — 竞赛选择、项目实践、团队协作

回答要求：
- 简洁实用，控制在 200 字以内
- 给出具体可操作的建议，不要只说空话
- 不确定的内容要说明"建议进一步了解"
- 涉及心理/法律/财务问题，提示联系专业机构"""


class Question(BaseModel):
    content: str
    context: dict = {}


class AnswerResponse(BaseModel):
    answer: str
    sources: list[str] = []


@router.post("/qa/ask", response_model=AnswerResponse)
async def ask_question(question: Question):
    """提问 — 调 DeepSeek 回答"""
    if not DEEPSEEK_API_KEY:
        return AnswerResponse(
            answer="AI 服务未配置，请在 .env 文件中设置 DEEPSEEK_API_KEY。",
            sources=[]
        )

    import httpx

    try:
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
                        {"role": "system", "content": SYSTEM_PROMPT},
                        {"role": "user", "content": question.content},
                    ],
                    "temperature": 0.7,
                    "max_tokens": 1000,
                },
            )

            if resp.status_code != 200:
                return AnswerResponse(answer=f"AI 服务暂不可用（{resp.status_code}），请稍后再试。", sources=[])

            data = resp.json()
            answer = data["choices"][0]["message"]["content"]
            return AnswerResponse(answer=answer, sources=[])

    except Exception as e:
        return AnswerResponse(answer=f"抱歉，回答时出了点问题：{str(e)}", sources=[])


@router.get("/qa/hot-questions")
def hot_questions():
    """获取热门问题"""
    return {
        "questions": [
            "如何准备校招面试？",
            "考研应该从什么时候开始准备？",
            "创业需要具备什么能力？",
            "简历上的项目经历怎么写？",
            "大三暑假应该实习还是备考？",
        ]
    }
