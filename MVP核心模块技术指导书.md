# MVP 核心模块技术指导书

> 项目：高校学生成长规划智能 Agent 平台
>
> 技术栈：Next.js (App Router) + FastAPI + PostgreSQL + Redis
>
> 周期：4 周 | 目标：核心闭环可用

---

## 一、MVP 范围定义

### 1.1 本期实现功能

| 模块 | 功能要点 | 优先级 |
|------|----------|--------|
| **学生认证与档案** | 注册/登录、基本信息填写、自动保存草稿 | P0 |
| **学期目标管理** | 学期目标设定、进度打卡、完成状态 | P0 |
| **学期复盘生成** | 基于打卡数据的自动复盘报告（文本 + 图表） | P0 |
| **成长规划报告** | 个性化规划报告（模板化输出） | P0 |
| **管理后台** | 学生列表查看、基本信息检索 | P1 |
| **主动推送** | 基础消息推送（站内信/邮件/企业微信） | P1 |

### 1.2 本期不做（后续迭代）

| 功能 | 原因 |
|------|------|
| AI Agent 深度分析 | MVP 先用规则引擎，后续接入 LLM |
| 多方向对比分析 | 第二期实现 |
| 视频/故事生成 | 第三期实现 |
| RAG 知识库 | 第二期建设 |
| 内容审核 | 第四期实现 |
| 第三方系统对接 | 二期后逐步对接 |

---

## 二、前端架构指导（Next.js）

### 2.1 项目初始化建议

```
├── app/                              ← App Router
│   ├── layout.tsx                    ← 全局布局（导航栏 + 底部）
│   ├── page.tsx                      ← 首页/登录页
│   ├── (auth)/                       ← 认证相关路由组
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/                  ← 学生主面板（需要登录）
│   │   ├── layout.tsx                ← 侧边栏布局
│   │   ├── page.tsx                  ← 仪表盘首页
│   │   ├── profile/                  ← 个人档案
│   │   │   ├── page.tsx              ← 档案查看
│   │   │   └── edit/page.tsx         ← 档案编辑
│   │   ├── goals/                    ← 学期目标
│   │   │   ├── page.tsx              ← 目标列表
│   │   │   ├── new/page.tsx          ← 新建目标
│   │   │   └── [id]/page.tsx         ← 目标详情 + 打卡
│   │   ├── review/                   ← 学期复盘
│   │   │   └── [semester]/page.tsx   ← 复盘报告
│   │   ├── report/                   ← 成长规划报告
│   │   │   └── page.tsx              ← 规划报告展示
│   │   └── notifications/            ← 消息通知
│   │       └── page.tsx
│   └── (admin)/                      ← 管理后台
│       ├── layout.tsx                ← 管理侧边栏
│       ├── page.tsx                  ← 管理首页数据概览
│       └── students/                 ← 学生管理
│           ├── page.tsx              ← 学生列表
│           └── [id]/page.tsx         ← 学生详情
├── components/                       ← 共享组件
│   ├── ui/                           ← 基础 UI 组件
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   ├── Pagination.tsx
│   │   ├── Badge.tsx
│   │   ├── Loading.tsx               ← 骨架屏组件
│   │   └── EmptyState.tsx            ← 空状态组件
│   ├── layout/                       ← 布局组件
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── forms/                        ← 表单组件
│   │   ├── ProfileForm.tsx
│   │   ├── GoalForm.tsx
│   │   └── CheckInForm.tsx
│   ├── charts/                       ← 图表组件（Recharts）
│   │   ├── ProgressChart.tsx
│   │   ├── RadarChart.tsx
│   │   └── BarChart.tsx
│   └── shared/                       ← 业务共享组件
│       ├── StudentSearch.tsx
│       ├── GoalCard.tsx
│       └── ReportPreview.tsx
├── lib/                              ← 工具函数
│   ├── api.ts                        ← API 客户端封装
│   ├── auth.ts                       ← 认证工具
│   ├── utils.ts                      ← 通用工具函数
│   └── validators.ts                 ← 表单校验规则
├── hooks/                            ← 自定义 Hooks
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   └── usePagination.ts
├── store/                            ← 状态管理
│   ├── authStore.ts
│   └── uiStore.ts
└── types/                            ← TypeScript 类型
    ├── student.ts
    ├── goal.ts
    ├── report.ts
    └── api.ts
```

### 2.2 核心页面状态规范

每个页面组件必须覆盖以下状态：

```
┌─────────────────────────────────────────────────────────┐
│                    页面状态规范                           │
├──────────────────┬──────────────────────────────────────┤
│  Loading         │ 骨架屏 / Skeleton / Spinner          │
│  Empty           │ 空状态引导（"还没有目标，去创建一个"） │
│  Error           │ 错误提示 + 重试按钮                   │
│  Success         │ 正常展示数据                          │
│  Unauthorized    │ 未登录引导                            │
│  Forbidden       │ 无权限提示                            │
└──────────────────┴──────────────────────────────────────┘
```

### 2.3 表单设计规范

| 表单 | 核心字段 | 校验规则 | 特殊处理 |
|------|----------|----------|----------|
| **注册** | 学号、姓名、学院、专业、年级、班级、密码 | 学号唯一、密码 8 位以上 | 接入学校统一认证后可简化 |
| **档案编辑** | 基本信息、联系方式、教育背景、技能标签 | 必填字段非空 | **自动保存草稿**（关键！） |
| **目标设定** | 学期、目标标题、目标描述、衡量标准、截止日期 | 学期不重复 | 支持拆分为子目标 |
| **打卡** | 目标 ID、进度（数字/百分比）、备注 | 进度 0-100 | 支持每日多次打卡 |

### 2.4 自动保存草稿机制

档案编辑页面的关键设计：

```
用户开始编辑
    ↓
每 30 秒或字段变更 → 自动保存到 localStorage
    ↓
用户切换页面/关闭浏览器
    ↓
再次进入编辑页 → 检测 localStorage → 提示"检测到未保存的草稿，是否恢复？"
    ↓
用户保存/提交成功 → 清除草稿
```

### 2.5 服务端数据获取策略

```
┌──────────────────┬──────────────────────┬──────────────────┐
│     场景         │    获取方式           │   缓存策略        │
├──────────────────┼──────────────────────┼──────────────────┤
│ 学生档案数据      │ SSR (server component)│ 无（实时数据）    │
│ 目标列表          │ Client fetch          │ SWR 5s 刷新      │
│ 打卡记录          │ Client fetch          │ SWR 30s 刷新     │
│ 复盘报告          │ SSR + Client fallback │ CDN 缓存 1h      │
│ 规划报告          │ SSR (一次性生成)       │ 缓存到下次更新    │
│ 学生列表（管理端）  │ Client fetch + 分页    │ 无缓存           │
└──────────────────┴──────────────────────┴──────────────────┘
```

### 2.6 SEO 与元数据

- 登录/注册页：`{ index: false }`（禁止索引）
- 学生仪表盘：`{ index: false }`（私有页面）
- 管理后台：`{ index: false }`（私有页面）
- 全局元数据：`{ title: "高校学生成长规划智能 Agent 平台" }`

---

## 三、后端架构指导（FastAPI）

### 3.1 项目结构

```
app/
├── main.py                          ← 应用入口
├── config.py                        ← 配置管理
├── dependencies.py                  ← 依赖注入
├── middleware/                       ← 中间件
│   ├── auth_middleware.py           ← JWT 验证
│   ├── cors_middleware.py           ← CORS
│   └── logging_middleware.py        ← 请求日志
├── api/                             ← 路由层
│   ├── __init__.py
│   └── v1/
│       ├── __init__.py
│       ├── auth.py                  ← 认证接口
│       ├── students.py              ← 学生档案接口
│       ├── goals.py                 ← 学期目标接口
│       ├── checkins.py              ← 打卡接口
│       ├── reviews.py               ← 学期复盘接口
│       ├── reports.py               ← 规划报告接口
│       ├── notifications.py         ← 消息推送接口
│       └── admin/
│           ├── __init__.py
│           ├── students.py          ← 管理端学生管理
│           └── dashboard.py         ← 管理端数据概览
├── services/                        ← 业务逻辑层
│   ├── __init__.py
│   ├── auth_service.py
│   ├── student_service.py
│   ├── goal_service.py
│   ├── checkin_service.py
│   ├── review_service.py
│   ├── report_service.py
│   ├── notification_service.py
│   └── admin_service.py
├── models/                          ← SQLAlchemy 数据模型
│   ├── __init__.py
│   ├── student.py
│   ├── goal.py
│   ├── checkin.py
│   ├── review.py
│   ├── report.py
│   ├── notification.py
│   ├── admin.py
│   └── base.py                     ← 基类（时间戳等公共字段）
├── schemas/                         ← Pydantic 请求/响应模型
│   ├── __init__.py
│   ├── auth.py
│   ├── student.py
│   ├── goal.py
│   ├── checkin.py
│   ├── review.py
│   ├── report.py
│   └── notification.py
├── core/                            ← 核心基础设施
│   ├── __init__.py
│   ├── security.py                  ← JWT / 密码哈希
│   ├── database.py                  ← 数据库连接
│   ├── redis.py                     ← Redis 连接
│   └── exceptions.py               ← 自定义异常
└── tasks/                           ← 异步任务
    ├── __init__.py
    ├── report_generator.py          ← 报告生成任务
    └── notification_sender.py       ← 消息推送任务
```

### 3.2 API 接口清单

#### 认证模块

```
POST   /api/v1/auth/register              ← 学生注册
POST   /api/v1/auth/login                 ← 登录（返回 JWT）
POST   /api/v1/auth/refresh               ← 刷新 Token
POST   /api/v1/auth/logout                ← 登出
GET    /api/v1/auth/me                    ← 获取当前用户信息
PUT    /api/v1/auth/password              ← 修改密码
POST   /api/v1/auth/forgot-password       ← 忘记密码
```

#### 学生档案模块

```
GET    /api/v1/students/me                ← 获取我的档案
PUT    /api/v1/students/me                ← 更新我的档案
GET    /api/v1/students/me/draft          ← 获取自动保存的草稿
PUT    /api/v1/students/me/draft          ← 保存草稿
DELETE /api/v1/students/me/draft          ← 清除草稿
```

#### 学期目标模块

```
GET    /api/v1/goals                      ← 获取目标列表（支持学期筛选）
POST   /api/v1/goals                      ← 创建学期目标
GET    /api/v1/goals/{id}                 ← 获取目标详情
PUT    /api/v1/goals/{id}                 ← 更新目标
DELETE /api/v1/goals/{id}                 ← 删除目标
GET    /api/v1/goals/{id}/progress        ← 获取目标进度统计
```

#### 打卡模块

```
GET    /api/v1/checkins                   ← 获取打卡记录（支持目标筛选）
POST   /api/v1/checkins                   ← 创建打卡记录
PUT    /api/v1/checkins/{id}              ← 更新打卡记录
GET    /api/v1/checkins/stats             ← 打卡统计数据（日/周/月）
```

#### 学期复盘模块

```
POST   /api/v1/reviews/generate           ← 生成学期复盘报告
GET    /api/v1/reviews/latest             ← 获取最新复盘报告
GET    /api/v1/reviews/{semester}         ← 获取指定学期复盘
GET    /api/v1/reviews/history            ← 历史复盘列表
```

#### 规划报告模块

```
POST   /api/v1/reports/generate           ← 生成成长规划报告
GET    /api/v1/reports/latest             ← 获取最新规划报告
GET    /api/v1/reports/{id}               ← 获取指定报告
```

#### 消息推送模块

```
GET    /api/v1/notifications              ← 获取消息列表
PUT    /api/v1/notifications/{id}/read    ← 标记已读
GET    /api/v1/notifications/unread-count ← 未读数量
```

#### 管理后台模块

```
GET    /api/v1/admin/dashboard/stats      ← 数据概览（总人数/活跃数/目标完成率）
GET    /api/v1/admin/students             ← 学生列表（分页 + 搜索 + 筛选）
GET    /api/v1/admin/students/{id}        ← 学生详情
GET    /api/v1/admin/students/{id}/goals  ← 查看学生目标
```

### 3.3 数据模型设计

**students 表：**
```sql
CREATE TABLE students (
    id              VARCHAR(32) PRIMARY KEY,         -- 学号
    name            VARCHAR(32) NOT NULL,
    email           VARCHAR(128),
    phone           VARCHAR(16),
    password_hash   VARCHAR(256) NOT NULL,
    college         VARCHAR(64) NOT NULL,             -- 学院
    major           VARCHAR(64) NOT NULL,             -- 专业
    grade           VARCHAR(8) NOT NULL,              -- 年级（2023/2024...）
    class_name      VARCHAR(64),                      -- 班级
    avatar_url      VARCHAR(256),
    gender          VARCHAR(4),
    bio             TEXT,                             -- 个人简介
    tags            JSONB DEFAULT '[]',               -- 兴趣/技能标签
    status          VARCHAR(16) DEFAULT 'active',     -- active / inactive / graduated
    last_login_at   TIMESTAMP,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_students_college ON students(college);
CREATE INDEX idx_students_grade ON students(grade);
```

**goals 表：**
```sql
CREATE TABLE goals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id      VARCHAR(32) NOT NULL REFERENCES students(id),
    semester        VARCHAR(16) NOT NULL,              -- e.g. "2026-2027-1"
    title           VARCHAR(128) NOT NULL,
    description     TEXT,
    measure         TEXT,                              -- 衡量标准
    target_value    DECIMAL(5,2),                      -- 目标值（如 100%）
    current_value   DECIMAL(5,2) DEFAULT 0,            -- 当前值
    status          VARCHAR(16) DEFAULT 'in_progress', -- not_started / in_progress / completed / abandoned
    priority        VARCHAR(8) DEFAULT 'medium',       -- high / medium / low
    deadline        DATE,
    sort_order      INT DEFAULT 0,
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_goals_student ON goals(student_id);
CREATE INDEX idx_goals_semester ON goals(semester);
```

**checkins 表：**
```sql
CREATE TABLE checkins (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    goal_id         UUID NOT NULL REFERENCES goals(id),
    student_id      VARCHAR(32) NOT NULL REFERENCES students(id),
    progress        DECIMAL(5,2) NOT NULL,            -- 本次打卡进度值
    note            TEXT,                              -- 打卡备注
    checkin_date    DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at      TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_checkins_goal ON checkins(goal_id);
CREATE INDEX idx_checkins_date ON checkins(checkin_date);
```

**reviews 表：**
```sql
CREATE TABLE reviews (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id      VARCHAR(32) NOT NULL REFERENCES students(id),
    semester        VARCHAR(16) NOT NULL,
    title           VARCHAR(128),
    summary         TEXT,                              -- AI 或模板生成的总结
    goal_stats      JSONB,                             -- { total: 5, completed: 3, progress: 60% }
    content         JSONB,                             -- 详细复盘内容（分段结构化）
    chart_data      JSONB,                             -- 图表渲染数据
    status          VARCHAR(16) DEFAULT 'draft',       -- draft / published
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW(),
    UNIQUE(student_id, semester)
);
```

**reports 表：**
```sql
CREATE TABLE reports (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id      VARCHAR(32) NOT NULL REFERENCES students(id),
    title           VARCHAR(128),
    report_type     VARCHAR(16) DEFAULT 'growth',      -- growth / semester / annual
    content         JSONB NOT NULL,                    -- 结构化报告内容
    template_id     VARCHAR(32),                       -- 使用的模板 ID
    status          VARCHAR(16) DEFAULT 'draft',
    created_at      TIMESTAMP DEFAULT NOW(),
    updated_at      TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_reports_student ON reports(student_id);
```

**notifications 表：**
```sql
CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id      VARCHAR(32) NOT NULL REFERENCES students(id),
    type            VARCHAR(32) NOT NULL,              -- goal_reminder / review_ready / system
    title           VARCHAR(128) NOT NULL,
    body            TEXT,
    is_read         BOOLEAN DEFAULT FALSE,
    read_at         TIMESTAMP,
    action_url      VARCHAR(256),                      -- 点击跳转链接
    created_at      TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_notifications_student ON notifications(student_id);
CREATE INDEX idx_notifications_unread ON notifications(student_id, is_read) WHERE is_read = FALSE;
```

### 3.4 关键 API 设计细节

**注册接口 — 幂等处理：**
```
POST /api/v1/auth/register
→ 请求：{ student_id, name, password, college, major, grade }
→ 逻辑：
  1. 检查 student_id 是否已注册 → 已注册则返回 409
  2. 密码 bcrypt 哈希
  3. 创建学生记录
  4. 返回 JWT Token
  5. 异步：发送欢迎消息
```

**目标打卡 — 进度计算逻辑：**
```
POST /api/v1/checkins
→ 请求：{ goal_id, progress, note }
→ 逻辑：
  1. 获取目标当前 current_value
  2. 新进度 = max(当前值, progress)  ← 取最大值而非累加
  3. 如果 progress >= target_value → 状态自动改为 completed
  4. 返回更新后的进度
```

**复盘生成 — 核心逻辑：**
```
POST /api/v1/reviews/generate
→ 逻辑：
  1. 查询该学期所有目标及打卡记录
  2. 计算统计：总数 / 完成数 / 平均进度 / 趋势
  3. 按模板填充结构化内容
  4. 生成图表数据（ECharts 兼容格式）
  5. 保存 review 记录
  6. 推送通知给学生
  7. 返回复盘报告
```

### 3.5 JWT 认证流程

```
登录 → 验证密码 → 生成 access_token（2h） + refresh_token（7d）
    ↓
前端存储 Token（httpOnly Cookie 或 localStorage）
    ↓
每次请求 → Authorization: Bearer <access_token>
    ↓
中间件验证 Token → 注入当前用户到 request.state
    ↓
Token 过期 → 用 refresh_token 换取新的 access_token
    ↓
refresh_token 也过期 → 重新登录
```

---

## 四、核心业务流程详细设计

### 4.1 学期目标管理流程

```
学期开始/学生主动创建
    ↓
创建目标：填写标题、描述、衡量标准、截止日期
    ↓
├── 目标可拆分为多个子目标（可选）
│   ├── 子目标 1：...
│   └── 子目标 2：...
    ↓
日常打卡：更新进度 + 填写笔记
    ↓
├── 进度达到 100% → 自动标记为"已完成"
├── 截止日期已过但未完成 → 标记为"未完成"
└── 学生可主动将目标标记为"已放弃"（需填写原因）
    ↓
学期结束 → 复盘报告自动汇总
```

### 4.2 学期复盘生成流程

```
触发条件：学期结束 / 学生主动点击生成
    ↓
数据聚合：
  1. 查询本学期所有目标 → 完成情况统计
  2. 查询打卡记录 → 进度变化趋势
  3. 查询档案变更记录 → 本学期新增了什么
    ↓
模板填充（MVP 阶段用预设模板，无 AI）：
  ┌─────────────────────────────────────┐
  │  [学期复盘报告]                      │
  │                                      │
  │  一、学期概览                        │
  │     - 总目标数：5                    │
  │     - 已完成：3                      │
  │     - 完成率：60%                    │
  │     - 最佳表现：[完成最好的目标]      │
  │                                      │
  │  二、进度趋势                        │
  │     [折线图：目标进度变化]            │
  │                                      │
  │  三、详细回顾                        │
  │     [每个目标的完成情况]              │
  │                                      │
  │  四、下期建议                        │
  │     - 基于完成情况的模板化建议        │
  └─────────────────────────────────────┘
    ↓
保存 + 推送通知 → 学生查看
```

### 4.3 规划报告生成流程

```
触发条件：学生首次使用 / 档案重要信息更新
    ↓
数据聚合：
  1. 学生基本信息（年级、专业、学院）
  2. 已设目标及完成情况
  3. 技能标签
    ↓
模板引擎生成（MVP 阶段规则驱动，规则写在 JSON 配置中）：
  ┌─────────────────────────────────────┐
  │  [个人成长规划报告]                   │
  │                                      │
  │  一、当前状态概览                    │
  │     - 年级诊断                       │
  │     - 已完成目标总结                  │
  │                                      │
  │  二、能力雷达图                      │
  │     [基于已完成目标的维度评分]         │
  │                                      │
  │  三、建议关注方向                    │
  │     - 基于专业 + 年级的通用推荐       │
  │                                      │
  │  四、下阶段建议目标                  │
  │     - 根据此阶段应关注重点给出建议    │
  └─────────────────────────────────────┘
    ↓
保存报告 → 学生查看 → 可点击"基于此设定下期目标"
```

---

## 五、管理后台（Admin）设计要点

### 5.1 功能范围

| 页面 | 功能 | 权限 |
|------|------|------|
| 数据概览 | 总学生数、活跃数、目标完成率、各院系数据 | 管理员/辅导员 |
| 学生列表 | 分页展示、搜索、按学院/年级筛选、导出 CSV | 管理员/辅导员 |
| 学生详情 | 查看学生档案、目标、打卡、复盘记录 | 仅本学院辅导员 |
| 目标统计 | 各院系/年级的目标完成情况统计 | 管理员 |

### 5.2 列表页设计要点

```
搜索框（学号/姓名） + 筛选项（学院/年级/班级/状态）
    ↓
表格列：学号、姓名、学院、专业、年级、目标数、完成率、最后活跃时间、操作
    ↓
操作按钮：查看详情、发送消息
    ↓
底部分页：每页 20 条，支持跳转
    ↓
导出按钮：导出当前筛选结果的 CSV
```

### 5.3 权限控制（MVP 简化版）

```
admin 表：
  CREATE TABLE admins (
      id          UUID PRIMARY KEY,
      username    VARCHAR(64) UNIQUE,
      password    VARCHAR(256),
      role        VARCHAR(16) NOT NULL,     -- super_admin / counselor
      college     VARCHAR(64),              -- 辅导员所属学院（super_admin 可看全部）
      name        VARCHAR(32),
      created_at  TIMESTAMP DEFAULT NOW()
  );

权限规则：
  - super_admin：查看所有学生
  - counselor：仅查看本院学生
  - 前端根据 role 控制菜单显示
  - 后端根据 role + college 过滤数据
```

---

## 六、主动推送（基础版）设计

### 6.1 MVP 推送场景

| 场景 | 触发条件 | 推送方式 |
|------|----------|----------|
| 欢迎消息 | 注册成功后 | 站内信 |
| 目标提醒 | 3 天未打卡 | 站内信 |
| 目标完成 | 目标进度达到 100% | 站内信 |
| 复盘发布 | 复盘报告生成后 | 站内信 |
| 学期提醒 | 学期初自动触发 | 站内信 |

### 6.2 推送频率控制

```
规则：
  - 每种类型的推送每天最多 1 条
  - 每天总推送不超过 3 条
  - 21:00 - 08:00 不推送（存入次日发送队列）
  - 学生可设置免打扰时段
```

### 6.3 实现方式

```
MVP 使用 站内信（notifications 表）+ 前端轮询
  ├── 后端：定时任务（Celery Beat / APScheduler）检查触发条件
  │   ├── 每天 10:00 检查"3 天未打卡"的学生
  │   └── 每天 20:00 检查待发送消息并创建通知记录
  └── 前端：全局轮询 GET /notifications/unread-count（每 60 秒）
      └── 有未读 → 右上角红点提示
```

---

## 七、自动保存草稿机制（关键体验）

### 7.1 前端实现要点

```
档案编辑页：
  → 监听字段变更（防抖 2 秒）
  → 自动保存到 localStorage + 每 60 秒同步到服务端
  → key = "profile_draft:{student_id}"

进入编辑页：
  → 检查 localStorage 是否有草稿
  → 检查服务端是否有草稿（GET /draft）
  → 取较新的版本
  → 提示：检测到未保存的草稿，是否继续编辑？

提交成功 / 主动放弃：
  → 清除 localStorage 草稿
  → 调用 DELETE /draft 清除服务端草稿
```

### 7.2 后端实现

```
草稿存储：
  - Redis（推荐）：key = "draft:{student_id}"，有效期 7 天
  - 或 draft_profiles 表（与 students 结构相同但独立存储）

草稿 API：
  PUT /api/v1/students/me/draft    ← 保存草稿（全量覆盖）
  GET /api/v1/students/me/draft    ← 获取草稿
  DELETE /api/v1/students/me/draft ← 清除草稿
```

---

## 八、错误处理规范

### 8.1 后端错误响应格式

```json
{
    "error": {
        "code": "STUDENT_NOT_FOUND",
        "message": "学生不存在",
        "details": null,
        "request_id": "req_xxxxxxxx"
    }
}
```

### 8.2 常见错误码

| HTTP 状态码 | 业务码 | 场景 |
|-------------|--------|------|
| 400 | VALIDATION_ERROR | 参数校验失败 |
| 401 | UNAUTHORIZED | Token 无效/过期 |
| 403 | FORBIDDEN | 无权限操作 |
| 404 | NOT_FOUND | 资源不存在 |
| 409 | CONFLICT | 学号已注册/学期目标重复 |
| 422 | UNPROCESSABLE | 数据格式错误 |
| 429 | RATE_LIMITED | 请求频率超限 |
| 500 | INTERNAL_ERROR | 系统内部错误 |

### 8.3 前端错误处理

```typescript
// 统一 API 请求封装（lib/api.ts）
// 核心逻辑：
//   1. 自动携带 JWT Token
//   2. 401 自动尝试 refresh_token
//   3. refresh 失败 → 跳转登录页
//   4. 其他错误 → 统一弹 Toast 提示
//   5. 网络错误 → 显示"网络异常，请检查连接"
```

---

## 九、开发顺序与排期建议

### 第一周：基础设施 + 认证 + 档案

| 天 | 前端 | 后端 |
|----|------|------|
| 1-2 | 项目初始化、路由框架、布局组件、UI 组件库 | 项目初始化、数据库建表、配置管理 |
| 3-4 | 登录/注册页面、表单组件 | 认证 API（注册/登录/Token） |
| 5-7 | 档案编辑页、自动保存草稿 | 学生档案 API、草稿 API |

### 第二周：目标管理 + 打卡

| 天 | 前端 | 后端 |
|----|------|------|
| 8-9 | 目标列表页、新建目标页 | 目标 CRUD API |
| 10-11 | 目标详情页、打卡组件 | 打卡 API、进度计算逻辑 |
| 12-14 | 仪表盘首页（展示目标概览） | 目标统计 API、状态管理 |

### 第三周：复盘 + 报告 + 推送

| 天 | 前端 | 后端 |
|----|------|------|
| 15-16 | 复盘报告展示页、图表组件 | 复盘生成 API、模板填充引擎 |
| 17-19 | 规划报告展示页 | 规划报告生成 API |
| 20-21 | 消息通知组件、红点提示 | 消息推送 API、定时任务 |

### 第四周：管理后台 + 联调 + 修复

| 天 | 前端 | 后端 |
|----|------|------|
| 22-23 | 管理后台布局、数据概览页 | 管理后台 API（统计/列表） |
| 24-25 | 学生列表页、学生详情页 | 学生检索 API、导出 CSV |
| 26-28 | 全流程联调、边界情况处理、Bug 修复、优化 | |

---

## 十、部署与运维要点（MVP）

### 10.1 最低部署配置

| 服务 | 配置 |
|------|------|
| 前端 | Vercel / 阿里云 OSS + CDN |
| 后端 | 1 台 2C4G 云服务器（Docker） |
| 数据库 | PostgreSQL 14+，1C2G |
| 缓存 | Redis 7+，512MB |
| 存储 | OSS 对象存储（学生头像、文件） |

### 10.2 Docker 部署结构

```
docker-compose.yml
  ├── app              ← FastAPI 应用（gunicorn + uvicorn workers）
  ├── postgres         ← 数据库
  ├── redis            ← 缓存 + 会话
  └── nginx            ← 反向代理 + 静态资源
```

### 10.3 环境变量配置

```
# 后端环境变量
DATABASE_URL=postgresql://user:pass@localhost:5432/growth_agent
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your-secret-key-here
ACCESS_TOKEN_EXPIRE_MINUTES=120
REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ORIGINS=http://localhost:3000,https://your-domain.com
ENVIRONMENT=development  # development / staging / production
```

### 10.4 MVP 阶段不做的运维事项

- 高可用集群
- 自动扩缩容
- 灰度发布
- 全链路监控
- 多区域部署

---

## 十一、关键质量要求

| 维度 | MVP 目标 |
|------|----------|
| 页面加载 | < 2 秒（首屏） |
| API 响应 | < 500ms（95%） |
| 注册成功率 | > 99% |
| 数据一致性 | 打卡进度不丢失 |
| 草稿 | 关闭页面后恢复率 100% |
| 权限 | 越权访问为 0 |
| 适配 | Chrome + 移动端 H5 基础适配 |

---

## 十二、MVP 阶段不建议使用的技术

| 技术 | 原因 | 何时引入 |
|------|------|----------|
| LLM API | 成本 + 延迟不可控，MVP 用规则引擎 | 第二期 |
| WebSocket | 增加复杂度，轮询够用 | 第二期 |
| 微服务 | MVP 单体足矣 | 用户量 > 1000 时 |
| GraphQL | 增加学习成本 | 按需 |
| CI/CD 流水线 | 手动部署即可 | 第二期 |
| 单元测试全覆盖 | 关键路径测试即可 | 第二期 |

---

> **编制日期**：2026-07-14
>
> **适用阶段**：第一期 MVP 核心闭环（4 周）
>
> **技术栈**：Next.js (App Router) + FastAPI + PostgreSQL + Redis + Docker
>
> **说明**：严格限定 MVP 范围，所有超出 MVP 的功能一律标记"第二期实现"，确保 4 周内交付可用闭环。
