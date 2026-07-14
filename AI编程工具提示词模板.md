# AI 编程工具提示词模板

> 适用工具：Trae（字节跳动）、MiniMax、Cursor、Windsurf 等 AI 编程助手
>
> 使用方式：将对应模块的提示词复制粘贴到 AI 编程工具的对话窗口中即可
>
> 项目：高校学生成长规划智能 Agent 平台 | 技术栈：Next.js 16 + FastAPI + DeepSeek AI

---

## 目录

- [使用说明](#使用说明)
- [模板 1：个人档案模块](#模板-1个人档案模块)
- [模板 2：智能测评模块](#模板-2智能测评模块)
- [模板 3：成长画像模块](#模板-3成长画像模块)
- [模板 4：方向分析模块](#模板-4方向分析模块)
- [模板 5：规划生成模块](#模板-5规划生成模块)
- [模板 6：任务管理模块](#模板-6任务管理模块)
- [模板 7：智能问答模块](#模板-7智能问答模块)
- [模板 8：内容生成模块](#模板-8内容生成模块)
- [通用项目上下文](#通用项目上下文)

---

## 使用说明

### 怎么用这些提示词？

1. **选择一个模块** — 下面的每个模板对应一个独立模块
2. **复制整个模板** — 从头部的 `## 提示词` 开始，一直复制到末尾的 `---`
3. **粘贴到 AI 工具中** — 粘到 Trae、MiniMax、Cursor 或 Windsurf 的对话窗口
4. **AI 会生成代码** — 描述清楚了你需要生成什么、按什么风格、放在什么位置

### 提示词模板的结构

每个模板包含：

| 部分 | 用途 |
|------|------|
| **任务描述** | 告诉 AI 你要做什么 |
| **已有代码上下文** | 让 AI 知道项目中已有的代码长什么样 |
| **后端要求** | API 地址、数据模型、返回格式 |
| **前端要求** | 页面布局、交互逻辑、样式风格 |
| **技术约束** | 必须用什么版本、什么写法 |

### 关于已有代码

以下模板中引用的文件路径、接口地址、样式变量，都是你项目中实际存在的。AI 工具会基于这些上下文生成与你现有代码风格一致的代码，不需要手动调整。

---

## 模板 1：个人档案模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「个人档案」模块。这个模块用于管理学生的个人信息、学业信息、经历和意向。

## 已有代码上下文

### 后端框架
项目使用 FastAPI，所有模块路由已注册。以下是项目结构和已有代码：

**backend/main.py** — 入口文件，已注册 8 个模块路由：
```python
from api.v1 import profile
from api.v1 import assessment
# ... 其他模块
app.include_router(profile.router, prefix="/api/v1")
```

**backend/api/v1/profile.py** — 当前是框架代码（返回"待实现"）：
```python
"""个人成长档案模块"""
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["个人成长档案"])

class StudentProfile(BaseModel):
    student_id: str
    name: str
    college: str
    major: str
    grade: str
    gpa: float
    skill_tags: list[str] = []

@router.get("/profile/{student_id}")
def get_profile(student_id: str):
    """获取学生档案"""
    return {"student_id": student_id, "message": "待实现"}

@router.put("/profile/{student_id}")
def update_profile(student_id: str, profile: StudentProfile):
    """更新学生档案"""
    return {"student_id": student_id, "message": "待实现"}

@router.get("/profile/{student_id}/draft")
def get_draft(student_id: str):
    """获取草稿"""
    return {"student_id": student_id, "message": "待实现"}

@router.put("/profile/{student_id}/draft")
def save_draft(student_id: str, profile: StudentProfile):
    """保存草稿"""
    return {"student_id": student_id, "message": "待实现"}
```

### 前端已有页面
**frontend/src/app/student/profile/page.tsx** — 当前是卡片展示页（只有 9 个信息分类卡片，没有实际数据和交互）：

页面结构：9 个卡片网格（基本信息、学业信息、兴趣标签、项目经历、实习经历、竞赛证书、作品集、目标意向、信息授权），每个卡片有 icon + title + description。使用内联 style 对象写样式（不是 Tailwind class）。

**frontend/src/app/student/profile/edit/page.tsx** — 编辑页面，有表单字段但无提交逻辑。

### 全局样式变量（在 globals.css 中定义）
```
--color-accent: #ff6a00
--color-background: #faf9f7
--color-foreground: #1a1a1a
--color-card: #ffffff
--color-border: #e8e6e1
--color-warm-100: #f5f4f0
--color-warm-200: #e8e6e1
--color-warm-300: #d4d0c8
--color-warm-400: #a8a39a
--color-warm-500: #8b8780
--color-warm-600: #6b6760
--color-warm-700: #4a4742
--
所有前端页面使用内联 style 对象写样式（如 style={{ background: "#ffffff" }}），不要用 Tailwind 的颜色 class。
```

## 后端实现要求

1. **数据模型（Pydantic）：**
   ```python
   class StudentProfile(BaseModel):
       student_id: str       # 学号
       name: str             # 姓名
       college: str          # 学院
       major: str            # 专业
       grade: str            # 年级（大一/大二/大三/大四）
       gpa: float            # 绩点
       phone: str = ""       # 手机号
       email: str = ""       # 邮箱
       skill_tags: list[str] = []  # 技能标签列表
       interests: list[str] = []   # 兴趣方向
       target: str = ""      # 目标方向（就业/升学/创业）
       created_at: str = ""  # 创建时间
       updated_at: str = ""  # 更新时间
   ```

2. **API 接口（替换现有的 "待实现" 返回）：**
   - `GET /profile/{student_id}` — 从内存 dict 中获取档案，不存在则返回默认值
   - `PUT /profile/{student_id}` — 更新档案，存入内存 dict
   - `GET /profile/{student_id}/draft` — 获取上次未保存的草稿
   - `PUT /profile/{student_id}/draft` — 保存草稿（不覆盖正式数据）

3. **数据存储：** 使用 Python dict 做内存存储（临时方案），启动时预置一条默认学生数据。

## 前端实现要求

1. **页面修改：** 修改 `frontend/src/app/student/profile/page.tsx`：
   - 页面加载时调用 `GET /profile/default` 获取数据
   - 把卡片改成可编辑的字段组，每个卡片对应一组相关字段
   - 每个卡片展开后显示对应的表单字段
   - 底部有「保存」按钮，调用 `PUT` 接口
   - 右上角有「编辑」按钮跳转到 `/student/profile/edit`

2. **交互逻辑：**
   - 加载状态显示骨架屏或加载中文字
   - 保存成功显示绿色提示"保存成功"
   - 保存失败显示红色错误提示
   - 修改后方向分析模块的结果应标记为"需刷新"

3. **样式风格：** 沿用 MiMo 风格（暖色调、圆角卡片）
   - 卡片背景 #ffffff，边框 1px solid #e8e6e1
   - 文字主色 #1a1a1a，次要文字 #8b8780
   - 按钮背景 #1a1a1a，文字白色
   - 输入框背景 #faf9f7，边框 #e8e6e1，圆角 12px

4. **文件位置：**
   - 修改 `frontend/src/app/student/profile/page.tsx`
   - 修改 `frontend/src/app/student/profile/edit/page.tsx`
   - 修改 `backend/api/v1/profile.py`
```

---

## 模板 2：智能测评模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「智能测评」模块。这个模块用于提供 6 种测评（兴趣、能力、价值观、学习习惯、就业准备度、升学准备度），包括测评题目展示、答案提交和结果计算。

## 已有代码上下文

### 后端框架
所有模块路由已注册。后端使用 FastAPI，端口 8000。

### 后端当前代码（backend/api/v1/assessment.py）：
```python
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

# 以下接口目前返回 "待实现"
@router.get("/assessment/types")        # 已实现 — 返回测评类型列表
@router.post("/assessment/{assessment_id}/start")
@router.post("/assessment/{assessment_id}/submit")
@router.get("/assessment/{assessment_id}/result")
```

### 前端当前代码（frontend/src/app/student/assessment/page.tsx）：
6 个卡片展示，每个卡片有 icon、标题、描述、预计时间和「开始测评」按钮。按钮点击没有实际功能。使用内联 style 写样式。

### 全局样式变量
--color-accent: #ff6a00, --color-background: #faf9f7, --color-foreground: #1a1a1a
--color-card: #ffffff, --color-border: #e8e6e1
--color-warm-100～700 系列灰色
所有页面使用内联 style（如 style={{ background: "#ffffff" }}），不要用 Tailwind 颜色 class。

## 后端实现要求

1. **数据模型：**
   ```python
   class AssessmentQuestion(BaseModel):
       id: str
       type: str           # choice / scale
       question: str       # 题目内容
       options: list[str] | None = None  # 选择题选项

   class AssessmentStart(BaseModel):
       assessment_id: str
       questions: list[AssessmentQuestion]
       total: int

   class SubmitAnswer(BaseModel):
       assessment_id: str
       answers: list[dict]  # [{"question_id": "q1", "answer": "A"}, ...]

   class AssessmentResult(BaseModel):
       assessment_id: str
       type_name: str
       score: int
       level: str
       dimensions: list[dict]  # [{"name": "维度名", "score": 80}, ...]
       summary: str
       suggestions: list[str]
   ```

2. **接口逻辑：**
   - `POST /assessment/{assessment_id}/start` — 根据测评类型返回对应的题目列表（硬编码 5-8 道题）
   - `POST /assessment/{assessment_id}/submit` — 根据答案计算分数和等级
   - `GET /assessment/{assessment_id}/result` — 返回上次测评结果

3. **计分规则（硬编码）：**
   - 兴趣测评：霍兰德六型维度计分，取最高 3 个
   - 能力自评：按通用能力/专业能力/实践能力/创新能力/沟通协作/职业准备度 6 维计分
   - 职业价值观：按 8 种价值观维度匹配度
   - 学习习惯：视觉/听觉/阅读/动手 四种风格
   - 就业准备度：满分 100，≥80 准备充分，≥60 基本准备，<60 需加强
   - 升学准备度：满分 100，类似分级

4. **存储：** 使用 dict 缓存测评结果（内存存储）。

## 前端实现要求

1. **交互流程（三步骤）：**
   - **步骤 1：测评选择页**（当前页面）— 点击「开始测评」跳转到答题页
   - **步骤 2：答题页** — `/student/assessment/{id}` 新建页面：
     - 顶部显示测评名称和进度（如 1/8）
     - 题目展示（选择题点选/量表题滑动）
     - 底部「上一题」「下一题」「提交」按钮
     - 全部答完才能提交
   - **步骤 3：结果页** — `/student/assessment/{id}/result` 新建页面：
     - 总分大数字展示
     - 等级标签（优秀/良好/一般/待提升）
     - 维度评分条形图（用 div 宽度百分比模拟）
     - 文字总结和建议列表
     - 「重新测评」按钮

2. **样式风格（MiMo 风格）：**
   - 白色 #ffffff 圆角卡片，暖灰 #faf9f7 背景
   - 橙色 #ff6a00 作为强调色（进度条、选中态）
   - 深色按钮 #1a1a1a
   - 选项卡片 hover 上浮效果（-translate-y-0.5）

3. **文件位置：**
   - 修改 `frontend/src/app/student/assessment/page.tsx`
   - 新增 `frontend/src/app/student/assessment/[id]/page.tsx`（答题页）
   - 新增 `frontend/src/app/student/assessment/[id]/result/page.tsx`（结果页）
   - 修改 `backend/api/v1/assessment.py`
```

---

## 模板 3：成长画像模块

### 提示词

```
## 任务
请完善高校学生成长规划平台中的「成长画像」模块。目前前端已经实现了雷达图展示和维度评分卡片（硬编码数据），后端是框架代码。需要将前后端连通，并增加画像刷新功能。

## 已有代码上下文

### 当前后端代码（backend/api/v1/portrait.py）：
```python
"""成长画像模块"""
from fastapi import APIRouter
router = APIRouter(tags=["成长画像"])

@router.get("/portrait/{student_id}")
def get_portrait(student_id: str):
    """获取学生成长画像 — 当前返回全 0 的维度数据"""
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
    """刷新成长画像 — 当前返回 待实现"""
    return {"student_id": student_id, "status": "待实现"}
```

### 当前前端代码（frontend/src/app/student/portrait/page.tsx）：
完整实现了雷达图（Recharts RadarChart）+ 6 个维度评分卡片，目前使用前端硬编码数据：
```typescript
const DIMENSIONS = [
  { name: "专业知识", score: 75, color: "#ff6a00" },
  { name: "通用能力", score: 65, color: "#8b5cf6" },
  { name: "实践能力", score: 80, color: "#06b6d4" },
  { name: "沟通协作", score: 60, color: "#10b981" },
  { name: "创新能力", score: 70, color: "#f59e0b" },
  { name: "职业准备度", score: 55, color: "#ec4899" },
];
```

### 方向分析模块的已有数据模型（可供画像参考）：
```python
class StudentInfo(BaseModel):
    grade: str; major: str; interests: list[str]; gpa: float
    has_internship: bool; has_project: bool; project_count: int
    has_competition: bool; has_paper: bool; has_entrepreneurship_idea: bool
    skill_tags: list[str]
```

## 后端实现要求

1. **数据模型：**
   ```python
   class PortraitDimension(BaseModel):
       name: str           # 维度名称
       score: int          # 0-100 分
       level: str          # 优秀/良好/一般/待提升
       description: str    # 维度描述

   class StudentPortrait(BaseModel):
       student_id: str
       dimensions: list[PortraitDimension]
       overall_score: int          # 综合评分
       overall_level: str          # 综合等级
       updated_at: str
   ```

2. **GET /portrait/{student_id}** — 从内存存储中获取画像数据，如果没有则调用 refresh 生成默认数据。

3. **POST /portrait/{student_id}/refresh** — 根据学生档案数据（从 profile 模块获取）生成画像：
   - 专业知识：基于 GPA 换算（GPA/4.0 * 100），结合是否有科研/论文加分
   - 通用能力：基于技能标签数量和质量
   - 实践能力：基于项目数量和经验
   - 沟通协作：基于竞赛经历和团队项目
   - 创新能力：基于创业想法和创新标签
   - 职业准备度：基于实习经验、简历准备程度
   - 每个维度附带文字描述和等级标签

4. **存储：** 使用 dict 缓存画像结果。

## 前端修改要求

1. 修改 `page.tsx`，在页面加载时调用 `GET /portrait/default` 获取数据，替换硬编码数据。

2. 添加「刷新画像」按钮（调用 POST 接口），加载中按钮显示旋转动画。

3. 数据加载前显示骨架屏（6 个灰色脉冲卡片）。

4. 请求失败显示错误提示和重试按钮。

5. 文件位置：
   - 修改 `frontend/src/app/student/portrait/page.tsx`
   - 修改 `backend/api/v1/portrait.py`
```

---

## 模板 4：方向分析模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「方向分析」模块。这是项目核心模块，需要实现规则引擎分析和 DeepSeek AI 分析两种模式，分析学生的就业/升学/创业方向匹配度。

## 项目上下文

### 技术栈
- 前端：Next.js 16 (App Router) + React 19 + TypeScript + TailwindCSS v4 + Recharts
- 后端：Python FastAPI + Uvicorn + Pydantic v2
- AI：DeepSeek API（model: deepseek-chat）

### 后端入口（backend/main.py）
8 个模块路由已注册，FastAPI 实例为 `app`，已配置 CORS（allow_origins=["*"]），运行在 0.0.0.0:8000。

### 全局样式约定
- 主色 #ff6a00（橙色），背景 #faf9f7，卡片 #ffffff，边框 #e8e6e1
- 文字主色 #1a1a1a，次要 #8b8780，灰色 #a8a39a/#6b6760/#4a4742
- 所有前端组件使用内联 style 写样式（如 style={{ background: "#ffffff" }}）

### 前端页面结构
- `frontend/src/app/student/analysis/page.tsx` — 主页面
- `frontend/src/components/analysis/DirectionCard.tsx` — 方向选择卡片组件
- `frontend/src/components/analysis/AnalysisResult.tsx` — 分析结果详情组件

## 数据模型

```python
class StudentInfo(BaseModel):
    grade: str                         # 年级
    major: str                         # 专业
    interests: list[str]               # 兴趣标签
    gpa: float                         # GPA
    has_internship: bool               # 是否有实习
    has_project: bool                  # 是否有项目
    project_count: int                 # 项目数量
    has_competition: bool              # 是否有竞赛
    has_paper: bool                    # 是否有科研/论文
    has_entrepreneurship_idea: bool    # 是否有创业想法
    skill_tags: list[str]              # 技能标签

class DirectionAnalysis(BaseModel):
    name: str                # "就业" / "升学" / "创业"
    nameEn: str              # "career" / "graduate" / "entrepreneurship"
    score: int               # 0-100
    level: str               # "high" / "medium" / "low"
    strengths: list[str]     # 优势列表
    gaps: list[str]          # 差距列表
    risks: list[str]         # 风险列表
    recommendations: list[str]  # 建议列表
    evidence: str            # 分析依据

class AnalysisResponse(BaseModel):
    directions: list[DirectionAnalysis]  # 三个方向（按分数降序）
    comparison_summary: str               # 综合对比建议
```

## 后端实现要求

### 接口 1：规则引擎分析 — POST /api/v1/analysis/analyze

规则引擎加权打分逻辑：

**就业方向打分规则（满分 100）：**
```
基础分 30
+ 有实习 → +20
+ 每个项目 → +15（上限 30）
+ 有竞赛 → +10
+ 技能标签 ≥3 个 → +10
+ 大三/大四 → +10
- 没项目也没实习 → -15
≥70 → "high", 40-69 → "medium", <40 → "low"
```
优势/差距/风险/建议根据各维度条件组合生成。

**升学方向打分规则：**
```
基础分 25
+ GPA≥3.5 → +25, GPA≥3.0 → +15, 其他 → +5
+ 有科研/论文 → +20
+ 有竞赛 → +10
+ 大一/大二 → +10, 大三 → +5
```
优势/差距/风险/建议根据 GPA 档次和科研情况生成。

**创业方向打分规则：**
```
基础分 20
+ 有创业想法 → +25
+ 有项目且项目数≥2 → +15, 有项目但 1 个 → +10
+ 有竞赛 → +10
+ 有商业相关技能（产品/设计/运营/管理/市场）→ +10
```

三个方向按分数降序排列，综合建议自动生成。

### 接口 2：AI 深度分析 — POST /api/v1/analysis/analyze-ai

1. 调 DeepSeek API（https://api.deepseek.com/v1/chat/completions）
2. API Key 从环境变量 `DEEPSEEK_API_KEY` 读取（存在 backend/.env 文件中）
3. 使用 `response_format: {"type": "json_object"}` 约束输出格式
4. Prompt 中详细说明需要输出的 JSON 结构（与以上 DirectionAnalysis 一致）
5. 解析返回的 JSON，构造 AnalysisResponse 返回
6. AI 服务不可用时返回 502 状态码，前端显示错误提示
7. 超时设为 30 秒

## 前端实现要求

### 主页面（analysis/page.tsx）

页面分三个区域：

**区域 1：可折叠学生信息表单**
- 默认折叠，点击标题展开
- 字段：年级（下拉）、专业（文本）、GPA（数字）、项目数量（数字）、技能标签（逗号分隔文本）
- 复选框：有实习、有项目、有竞赛、有科研、有创业想法
- 所有字段使用浅色暖灰背景 #faf9f7，圆角 12px

**区域 2：模式切换 + 操作按钮**
- 两个按钮切换模式：「快速分析（规则引擎）」和「深度分析（AI）」
- 选中态：背景 #1a1a1a 白色文字；未选中态：透明背景
- 「开始分析」按钮：橙色 #ff6a00 背景，白色文字
- 加载中显示旋转动画按钮，AI 模式显示"AI 分析中..."

**区域 3：分析结果展示**
- 三个方向选择卡片（DirectionCard 组件）：就业（橙色 #ff6a00）、升学（紫色 #8b5cf6）、创业（绿色 #10b981）
- 点击卡片切换详情
- 详情面板（AnalysisResult 组件）：SVG 圆环仪表盘 + 四象限（优势/差距/风险/建议）+ 分析依据
- 可展开的「对比所有方向」表格：横向对比三个方向的分数、等级、优势、差距

**空状态：** 未分析时显示引导文字"准备开始分析"
**错误状态：** 显示红色错误卡片 + 重试按钮
**加载状态：** 按钮显示旋转动画

### DirectionCard 组件（已有框架，需要按以下完善）

Props: name, nameEn, description, icon, selected, onClick
- 选中态：对应颜色背景（#fff5ed / #f3f0ff / #ecfdf5）+ 2px 同色边框
- 选中时右下角显示 ✓ 标记
- 底部装饰线：选中时显示对应颜色圆角条
- hover 上浮效果

### AnalysisResult 组件（已有框架，需要按以下完善）

Props: direction（DirectionData 对象）
- SVG 圆环仪表盘：circumference = 2πr，用 stroke-dashoffset 控制进度
  - score≥70 绿色 #10b981，≥40 黄色 #f59e0b，<40 红色 #ef4444
- 四象限网格（2×2）：
  - 优势（绿色 #10b981）
  - 差距与缺口（黄色 #f59e0b）
  - 风险提示（红色 #ef4444）
  - 建议行动（橙色 #ff6a00）
- 分析依据文本块（暖灰 #faf9f7 背景）

### API 通信
```typescript
// 规则引擎
POST http://localhost:8000/api/v1/analysis/analyze
// AI 分析
POST http://localhost:8000/api/v1/analysis/analyze-ai
// 请求体：StudentInfo
// 响应体：AnalysisResponse
```

### 文件位置
- 前端主页面：`frontend/src/app/student/analysis/page.tsx`（约 300 行，完整实现）
- 方向卡片：`frontend/src/components/analysis/DirectionCard.tsx`
- 结果详情：`frontend/src/components/analysis/AnalysisResult.tsx`
- 后端逻辑：`backend/api/v1/analysis.py`（约 220 行，规则引擎完整实现）
- AI 分析：`backend/ai_analyzer.py`（约 150 行，DeepSeek API 调用）
```

---

## 模板 5：规划生成模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「规划生成」模块。这个模块基于方向分析的结果，生成个性化的大学四年成长规划，包含每学年的目标、任务和时间线。

## 已有代码上下文

### 后端当前代码（backend/api/v1/plan.py）：
```python
"""规划生成模块"""
from fastapi import APIRouter
router = APIRouter(tags=["规划生成"])

# 以下接口目前返回 "待实现"
@router.post("/plan/generate")           # 生成成长规划
@router.get("/plan/{student_id}")        # 获取当前规划
@router.get("/plan/{student_id}/history") # 获取历史规划
```

### 前端当前代码（frontend/src/app/student/plan/page.tsx）：
硬编码展示了四年时间线（大一到大四），右侧有「当前方向」「进度概览」面板和「生成规划方案」按钮。按钮目前无功能。

### 相关模块的数据模型（可供参考）：
```python
# 方向分析结果
class DirectionAnalysis(BaseModel):
    name: str; nameEn: str; score: int; level: str
    strengths: list[str]; gaps: list[str]; risks: list[str]
    recommendations: list[str]; evidence: str

# 任务管理
class TaskCreate(BaseModel):
    title: str; description: str = ""; deadline: str = ""
```

### 全局样式变量
主色 #ff6a00, 背景 #faf9f7, 卡片 #ffffff, 边框 #e8e6e1
所有前端组件使用内联 style 写样式（如 style={{ background: "#ffffff" }}）
文字主色 #1a1a1a, 次要 #8b8780, 灰色系列 #a8a39a/#6b6760/#4a4742

## 后端实现要求

1. **数据模型：**
   ```python
   class PlanItem(BaseModel):
       year: int              # 学年序号 (1-4)
       title: str             # 阶段标题（如"大一：适应与探索"）
       goals: list[str]       # 本学年目标列表
       milestones: list[str]  # 关键里程碑
       tasks: list[dict]      # [{"title": "具体任务", "deadline": "时间"}]

   class GrowthPlan(BaseModel):
       student_id: str
       target_direction: str    # 目标方向（就业/升学/创业）
       direction_score: int     # 方向匹配度
       plan_items: list[PlanItem]
       summary: str             # 规划总览描述
       generated_at: str
       version: str = "v1"
   ```

2. **POST /plan/generate** — 根据学生档案和方向分析结果生成规划：
   - 从 profile 模块获取学生信息
   - 从 analysis 模块获取最近一次分析结果
   - 根据目标方向（分数最高的方向）生成对应学年的目标和任务
   - 就业方向偏重实习、项目、简历
   - 升学方向偏重 GPA、科研、备考
   - 创业方向偏重想法验证、比赛、资源积累
   - 返回 GrowthPlan

3. **GET /plan/{student_id}** — 获取当前生效的规划。

4. **GET /plan/{student_id}/history** — 获取历史规划版本列表。

5. **存储：** dict 缓存。

## 前端修改要求

1. 页面加载时调用 GET 接口获取规划数据。

2. 点击「生成规划方案」按钮调用 POST 接口，加载中显示旋转动画。

3. 时间线改为动态数据驱动（不再硬编码），每个学年卡片：
   - 标题 + 图标
   - 目标列表（每行一个圆点标记）
   - 关键里程碑（浅色背景标签）
   - 可展开的任务详情

4. 右侧面板：
   - 「当前方向」改为显示实际方向名称和匹配度
   - 「进度概览」显示完成的任务数/总任务数
   - 底部按钮改为「重新生成」

5. 空状态：未生成时显示"请先完成方向分析"

6. 文件位置：
   - 修改 `frontend/src/app/student/plan/page.tsx`
   - 修改 `backend/api/v1/plan.py`
```

---

## 模板 6：任务管理模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「任务管理」模块。这个模块用于管理学生的成长任务，包括任务的创建、查看、进度更新和统计。

## 已有代码上下文

### 后端当前代码（backend/api/v1/tasks.py）：
```python
"""任务管理模块"""
from fastapi import APIRouter
from pydantic import BaseModel
router = APIRouter(tags=["任务管理"])

class TaskCreate(BaseModel):
    title: str
    description: str = ""
    deadline: str = ""

# 以下接口目前返回空数组或"待实现"
@router.get("/tasks")
@router.post("/tasks")
@router.get("/tasks/{task_id}")
@router.put("/tasks/{task_id}/progress")
```

### 前端当前代码（frontend/src/app/student/tasks/page.tsx）：
4 个统计卡片（总任务/进行中/已完成/已逾期，都显示 0）+ 空状态展示。

### 全局样式约定
- 背景 #faf9f7，卡片 #ffffff，边框 #e8e6e1
- 主色 #ff6a00，文字主色 #1a1a1a，次要 #8b8780
- 所有前端组件使用内联 style 写样式

## 后端实现要求

1. **数据模型：**
   ```python
   class Task(BaseModel):
       id: str
       title: str
       description: str = ""
       status: str = "pending"   # pending / in_progress / completed / overdue
       progress: float = 0.0     # 0.0-1.0
       deadline: str = ""
       category: str = ""        # 学习/项目/实习/竞赛/其他
       created_at: str = ""
       updated_at: str = ""
       student_id: str = "default"
   ```

2. **API 接口：**
   - `GET /tasks?student_id=default` — 获取任务列表（支持按状态筛选）
   - `POST /tasks` — 创建新任务，自动生成 ID 和时间
   - `GET /tasks/{task_id}` — 获取任务详情
   - `PUT /tasks/{task_id}/progress` — 更新进度（0.0-1.0），进度达 1.0 自动标记完成
   - `DELETE /tasks/{task_id}` — 删除任务
   - `GET /tasks/stats?student_id=default` — 获取统计（总数/进行中/已完成/逾期）

3. **逾期判定：** 当前时间超过 deadline 且状态不是 completed 的任务自动标记为 overdue。

4. **存储：** dict 内存存储，启动时预置 3-5 条示例任务。

## 前端修改要求

1. **统计卡片：** 调用 stats 接口显示实际数据，数字用大字加粗，不同状态配对应颜色（总任务=#1a1a1a，进行中=#ff6a00，已完成=#10b981，逾期=#ef4444）。

2. **任务列表：** 将空状态替换为实际任务列表，每个任务：
   - 标题、描述（截断 2 行）
   - 状态标签（待办/进行中/已完成/已逾期）
   - 截止日期
   - 进度条（暖灰背景 #f0ede8，填充色按状态）
   - 操作按钮（更新进度/删除）

3. **新建任务：** 点击「+ 新建任务」弹出对话框或跳转页面：
   - 标题、描述、截止日期、分类选择
   - 保存后刷新列表

4. **交互逻辑：**
   - 加载中：任务列表区域显示加载骨架
   - 空状态：友好的空状态图示和文字
   - 错误状态：重试按钮
   - 删除前确认

5. **文件位置：**
   - 修改 `frontend/src/app/student/tasks/page.tsx`
   - 修改 `backend/api/v1/tasks.py`
```

---

## 模板 7：智能问答模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「智能问答」模块。这个模块是 DeepSeek AI 驱动的对话助手，覆盖学习/就业/考研/创业/时间管理/竞赛 6 个领域。

## 已有代码上下文

### 后端已实现代码（backend/api/v1/qa.py）：
```python
"""智能问答模块 — 已完整实现"""
# DeepSeek API 集成
# System prompt 覆盖 6 个领域
# 接口：
#   POST /qa/ask — 提问（调 DeepSeek API）
#   GET /qa/hot-questions — 获取热门问题列表

# 关键配置：
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY", "")
DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions"
# model: deepseek-chat, temperature: 0.7, max_tokens: 1000
# 超时 30 秒
```

### 前端已实现代码（frontend/src/app/student/qa/page.tsx）：
完整聊天界面，包括：
- 5 个快捷问题按钮（圆形药丸样式）
- 消息列表（用户消息深色气泡 #1a1a1a，AI 消息浅色气泡 #f5f4f0）
- 输入框 + 发送按钮（橙色 #ff6a00）
- Enter 发送，loading 动画（3 个弹跳圆点）
- 自动滚动到底部
- 空状态引导文字

### 后端没有持久化聊天记录，前端刷新后对话消失。

## 需要完善的功能

### 后端增强（修改 qa.py）

1. **增加对话历史功能：**
   - 新增 `POST /qa/history/save` — 保存对话记录到内存
   - 新增 `GET /qa/history` — 获取最近 20 条对话记录
   - 新增 `DELETE /qa/history` — 清空对话记录
   - 每条记录包含：id、role（user/ai）、content、timestamp

2. **流式输出支持（可选）：**
   - 使用 DeepSeek 的 SSE 流式接口
   - 前端通过 EventSource 或 fetch 流式读取
   - 这样可以一个字一个字地显示 AI 回答

3. **上下文记忆增强：**
   - 把最近的对话历史（最近 3 轮）一起传给 DeepSeek
   - 使 AI 能理解上下文（如追问"刚才说的那个建议具体怎么做？"）

### 前端增强（修改 page.tsx）

1. **对话历史持久化：**
   - 页面加载时调用 GET 接口恢复历史记录
   - 每次发送消息后保存到后端
   - 添加「清空对话」按钮

2. **流式输出展示（可选）：**
   - 如果后端实现了 SSE，前端用 fetch 流式读取 response body
   - AI 回答逐字显示，打字机效果

3. **体验优化：**
   - 对话过长时显示"加载更多"按钮（后端分页）
   - 消息时间戳显示
   - 复制回答按钮

### 文件位置
- 修改 `frontend/src/app/student/qa/page.tsx`
- 修改 `backend/api/v1/qa.py`
```

---

## 模板 8：内容生成模块

### 提示词

```
## 任务
请实现高校学生成长规划平台中的「内容生成」模块。这个模块基于学生的成长数据和方向分析结果，自动生成 6 种内容：成长报告、简历初稿、个人陈述、成长故事、视频脚本、海报文案。

## 已有代码上下文

### 后端当前代码（backend/api/v1/content.py）：
```python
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

# 以下接口目前返回 "待实现"
@router.get("/content/types")                   # 已实现 — 返回内容类型列表
@router.post("/content/{content_type}/generate") # 生成内容
@router.get("/content/history")                  # 获取生成历史
```

### 前端当前代码（frontend/src/app/student/generate/page.tsx）：
6 个内容类型卡片，每个有 icon、标题、描述、状态标签（已就绪/待实现）和按钮。目前只有「成长报告」显示"已就绪"，其余显示"暂未开放"。

### 全局样式约定
- 主色 #ff6a00，背景 #faf9f7，卡片 #ffffff，边框 #e8e6e1
- 所有前端组件使用内联 style 写样式

### 可参考的已有模块
- DeepSeek AI 调用方式参考 ai_analyzer.py 和 qa.py
- 学生数据结构参考分析模块的 StudentInfo
- 方向分析结果的数据方向参考 analysis.py

## 后端实现要求

1. **数据模型：**
   ```python
   class ContentGenerate(BaseModel):
       student_id: str = "default"
       content_type: str        # report / resume / statement / story / video_script / poster
       options: dict = {}       # 额外的生成选项

   class ContentResult(BaseModel):
       id: str
       content_type: str
       type_name: str
       title: str
       content: str          # 生成的完整内容（markdown 格式）
       summary: str          # 内容摘要
       generated_at: str
   ```

2. **POST /content/{content_type}/generate** — 根据内容类型生成对应内容：

   - **成长报告（report）：** 包含学习总结、项目成果、能力成长、下学期计划（4 段式）
   - **简历初稿（resume）：** 基本信息、教育背景、项目经历、技能标签、获奖情况
   - **个人陈述（statement）：** 个人背景、学术兴趣、发展目标、选择理由（适合考研/留学）
   - **成长故事（story）：** 叙述体，以时间线讲述大学成长历程
   - **视频脚本（video_script）：** 分场景的分镜脚本，含画面描述和旁白
   - **海报文案（poster）：** 简洁有力的个人宣传文案

   实现方式：
   - 简单实现：基于学生档案数据的模板填空（不调 AI）
   - 进阶实现：调 DeepSeek API 生成（参考 qa.py 的调用方式）

3. **GET /content/history** — 获取最近生成的内容列表。

4. **存储：** dict 缓存生成结果。

5. **预置数据：** 启动时预置一条示例成长报告。

## 前端修改要求

1. 点击「立即生成」按钮调用 POST 接口，加载中显示橙色脉冲动画。

2. 生成完成后，在当前页面下方或新页面展示内容：
   - 标题 + 生成时间
   - markdown 内容渲染（用预置的简单 markdown 渲染：换行、粗体、列表）
   - 「复制内容」按钮
   - 「重新生成」按钮

3. 当前内容类型卡片显示为"已生成"状态，带预览摘要。

4. 所有 6 种内容类型都改为可点击（移除 disabled 状态）。

5. 历史记录：页面底部显示最近 5 条生成历史。

6. **文件位置：**
   - 修改 `frontend/src/app/student/generate/page.tsx`
   - 修改 `backend/api/v1/content.py`
```

---

## 通用项目上下文

> 以下信息适用于所有模块，AI 工具需要了解项目整体结构时使用。

### 项目目录结构

```
shicao2/                          ← 项目根目录
├── frontend/                     ← 前端（Next.js 16）
│   └── src/app/
│       ├── page.tsx              ← 首页
│       ├── layout.tsx            ← 全局布局
│       ├── globals.css           ← 全局样式（MiMo 风格配色调色板）
│       └── student/              ← 学生端
│           ├── layout.tsx        ← 侧边栏导航（9 项）
│           ├── page.tsx          ← 学生面板首页（8 模块网格）
│           ├── analysis/         ← 方向分析
│           ├── profile/          ← 个人档案
│           ├── assessment/       ← 智能测评
│           ├── portrait/         ← 成长画像
│           ├── plan/             ← 规划生成
│           ├── tasks/            ← 任务管理
│           ├── qa/               ← 智能问答
│           └── generate/         ← 内容生成
│
├── backend/                      ← 后端（FastAPI）
│   ├── main.py                   ← 入口（注册 8 模块路由 + CORS）
│   ├── ai_analyzer.py            ← DeepSeek AI 分析
│   ├── .env                      ← DEEPSEEK_API_KEY
│   └── api/v1/
│       ├── analysis.py           ← 方向分析（规则引擎 + AI）
│       ├── profile.py            ← 个人档案
│       ├── assessment.py         ← 智能测评
│       ├── portrait.py           ← 成长画像
│       ├── plan.py               ← 规划生成
│       ├── tasks.py              ← 任务管理
│       ├── qa.py                 ← 智能问答（DeepSeek AI）
│       └── content.py            ← 内容生成
```

### 技术约束清单

| 技术 | 版本/要求 |
|------|-----------|
| Node.js | 18+ |
| Python | 3.10+ |
| 前端框架 | Next.js 16 (App Router) |
| 前端语言 | TypeScript |
| React | 19 |
| CSS 方案 | TailwindCSS v4 (`@import "tailwindcss"`, `@theme inline`) |
| 图表库 | Recharts |
| 后端框架 | FastAPI |
| Pydantic | v2 |
| AI API | DeepSeek (deepseek-chat, endpoint: api.deepseek.com/v1) |
| 样式写法 | 所有组件用内联 `style={{}}` 对象，不用 Tailwind CSS class 颜色 |

### 样式写法示例

```tsx
// ✅ 正确的写法 — 内联 style 对象
<div style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
  <h1 style={{ color: "#1a1a1a" }}>标题</h1>
  <p style={{ color: "#8b8780" }}>描述文字</p>
  <button style={{ background: "#ff6a00", color: "#ffffff" }}>按钮</button>
</div>

// ❌ 错误的写法 — 不要用 Tailwind v3 的 class
<div className="bg-white border-gray-200">   {/* 不要用 */}
```

### 颜色取值速查表

| 用途 | 色值 | CSS 变量 |
|------|------|----------|
| 主色/强调色 | #ff6a00 | --color-accent |
| 页面背景色 | #faf9f7 | --color-background |
| 卡片背景 | #ffffff | --color-card |
| 边框色 | #e8e6e1 | --color-border |
| 主文字色 | #1a1a1a | --color-foreground |
| 次要文字 | #8b8780 | --color-warm-500 |
| 灰色文字 | #a8a39a | --color-warm-400 |
| 深灰文字 | #6b6760 | --color-warm-600 |
| 更深灰 | #4a4742 | --color-warm-700 |
| 浅灰背景 | #f5f4f0 | --color-warm-100 |
| 卡片 hover | #f5f4f0 | --color-card-hover |
| 深色按钮 | #1a1a1a | --color-foreground |

### 启动方式

```bash
# 终端 1：启动后端
cd shicao2/backend
python main.py
# 运行在 http://localhost:8000

# 终端 2：启动前端
cd shicao2/frontend
npm run dev
# 运行在 http://localhost:3000
```

### API 文档

后端启动后，访问 http://localhost:8000/docs 查看 Swagger 接口文档。

---

> **版本**：v1.0 | **最后更新**：2026-07-14
>
> 适用工具：Trae / MiniMax / Cursor / Windsurf / Claude Code
