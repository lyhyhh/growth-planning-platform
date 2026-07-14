"""高校学生成长规划平台 — 后端入口"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.v1 import analysis
from api.v1 import profile
from api.v1 import assessment
from api.v1 import portrait
from api.v1 import plan
from api.v1 import tasks
from api.v1 import qa
from api.v1 import content

app = FastAPI(title="高校学生成长规划 API", version="1.0.0")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

# 注册各模块路由
app.include_router(analysis.router, prefix="/api/v1")
app.include_router(profile.router, prefix="/api/v1")
app.include_router(assessment.router, prefix="/api/v1")
app.include_router(portrait.router, prefix="/api/v1")
app.include_router(plan.router, prefix="/api/v1")
app.include_router(tasks.router, prefix="/api/v1")
app.include_router(qa.router, prefix="/api/v1")
app.include_router(content.router, prefix="/api/v1")


@app.get("/api/v1/health")
def health():
    return {"status": "ok", "modules": ["analysis", "profile", "assessment", "portrait", "plan", "tasks", "qa", "content"]}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
