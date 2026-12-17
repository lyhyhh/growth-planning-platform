# 高校学生成长规划平台

面向高校学生的成长规划 MVP：方向分析、测评、画像、学期计划、任务推进、成长问答、内容生成，学生端和教师端各一套页面。

## 模块

| 模块 | 后端接口 | 页面前缀 | 说明 |
|------|----------|----------|------|
| 方向分析 | `POST /analysis/analyze`（规则）、`POST /analysis/analyze-ai`（DeepSeek） | `/analysis` `/student/analysis` | 按成绩、经历、偏好给就业 / 升学 / 创业三方向匹配度打分与理由 |
| 测评 | `GET /assessment/types`、`/start`、`/submit`、`/result` | `/assessment` | 测评量表作答与结果 |
| 画像 | `GET /portrait/{student_id}`、`POST .../refresh` | `/portrait` | 汇总个人档案、测评、任务数据出画像 |
| 学期计划 | `POST /plan/generate`、`GET /plan/{student_id}`、`/history` | `/plan` | 按方向生成分阶段计划 |
| 任务 | `/tasks`、`PUT /tasks/{id}/progress` | `/tasks` | 任务清单与进度更新 |
| 成长问答 | `POST /qa/ask`、`GET /qa/hot-questions` | `/qa` | 基于 DeepSeek 的问答 |
| 内容生成 | `POST /content/{content_type}/generate` | `/generate` | 按类型生成文本素材 |
| 个人档案 | `GET/PUT /profile/{student_id}`、`.../draft` | `/profile` `/profile/edit` | 基本信息和草稿保存 |

教师端页面在根路径（`/`、`/analysis`、`/tasks` …），学生端在 `/student/*`，两套页面共用同一批接口。

## 技术栈

- 后端：FastAPI、Pydantic、httpx（调 DeepSeek）
- 前端：Next.js 16、React 19、Tailwind CSS、Recharts
- 大模型：DeepSeek `deepseek-chat`，Key 从 `backend/.env` 或环境变量 `DEEPSEEK_API_KEY` 读取

## 项目结构

```
growth-planning-platform/
├── backend/
│   ├── main.py                 # 入口，注册 8 个路由模块
│   ├── ai_analyzer.py          # 方向分析（调 DeepSeek）
│   ├── api/v1/                 # analysis / assessment / content / plan / portrait / profile / qa / tasks
│   ├── schemas/                # 通用返回结构
│   └── services/               # 数据服务层（当前为内存实现）
├── frontend/
│   └── src/app/                # 教师端页面 + student/ 学生端页面
├── 需求分析总结报告.md
├── MVP核心模块技术指导书.md
└── 开发文档（零基础可用）.md
```

## 运行

后端：

```bash
cd backend
pip install -r requirements.txt
# 建 backend/.env：DEEPSEEK_API_KEY=xxx
python main.py                 # http://localhost:8000/docs
```

前端（另开终端）：

```bash
cd frontend
npm install
npm run dev                    # http://localhost:3000
```

前端接口地址目前写死为 `http://localhost:8000/api/v1`。

## 已知不足

这是课程项目的 MVP 原型，把流程跑通放在第一位，以下几点尚未做：

- 没有接数据库。`core/database.py` 只有占位，数据存内存，重启即丢。
- 没有账号体系和鉴权，学生 / 教师靠页面区分。
- 后端没有自动化测试；数据分析类和 AI 类结果都未做准确率评估。
- 除方向分析和问答外，其余模块未接大模型，返回的是规则或模板数据。
