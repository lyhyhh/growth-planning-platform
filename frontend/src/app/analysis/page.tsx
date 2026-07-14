"use client";

import { useState, useCallback } from "react";
import DirectionCard from "@/components/analysis/DirectionCard";
import AnalysisResult from "@/components/analysis/AnalysisResult";

// ─── 类型定义 ──────────────────────────────────────────

interface DirectionData {
  name: string;
  nameEn: string;
  score: number;
  level: string;
  strengths: string[];
  gaps: string[];
  risks: string[];
  recommendations: string[];
  evidence: string;
}

interface AnalysisResponse {
  directions: DirectionData[];
  comparison_summary: string;
}

// ─── 方向卡片配置 ──────────────────────────────────────

const DIRECTION_CONFIG = [
  { name: "就业", nameEn: "career", description: "岗位分析、能力差距、实习指导", icon: "💼" },
  { name: "升学", nameEn: "graduate", description: "考研/保研/留学规划、院校选择", icon: "🎓" },
  { name: "创业", nameEn: "entrepreneurship", description: "想法验证、商业模式、风险提示", icon: "🚀" },
];

// ─── 默认学生信息 ──────────────────────────────────────

const DEFAULT_STUDENT = {
  grade: "大三",
  major: "计算机科学与技术",
  interests: ["后端开发", "人工智能"],
  gpa: 3.2,
  has_internship: false,
  has_project: true,
  project_count: 2,
  has_competition: true,
  has_paper: false,
  has_entrepreneurship_idea: false,
  skill_tags: ["Java", "Python", "React", "MySQL"],
};

type StudentInfo = typeof DEFAULT_STUDENT;

// ─── 页面组件 ──────────────────────────────────────────

export default function AnalysisPage() {
  const [student, setStudent] = useState<StudentInfo>(DEFAULT_STUDENT);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [selected, setSelected] = useState<string>("career");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [mode, setMode] = useState<"rule" | "ai">("rule");

  // 调用后端 API
  const doAnalysis = useCallback(async () => {
    setLoading(true);
    setError(null);
    const endpoint = mode === "ai"
      ? "http://localhost:8000/api/v1/analysis/analyze-ai"
      : "http://localhost:8000/api/v1/analysis/analyze";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      if (res.status === 502) {
        const errData = await res.json();
        throw new Error(errData.message || "AI 分析服务暂不可用");
      }
      if (!res.ok) throw new Error(`请求失败 (${res.status})`);
      const data: AnalysisResponse = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "未知错误");
    } finally {
      setLoading(false);
    }
  }, [student, mode]);

  const current = result?.directions.find((d) => d.nameEn === selected) ?? null;

  // 输入字段更新
  const updateField = (field: string, value: unknown) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight">方向分析</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            AI 智能分析你的就业 / 升学 / 创业方向匹配度
          </p>
        </div>

        {/* 学生信息配置 */}
        <div className="mb-6 rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex w-full items-center justify-between p-4 text-left"
          >
            <span className="text-sm font-semibold">📋 我的档案信息</span>
            <span className={`transition-transform ${showForm ? "rotate-180" : ""}`}>▼</span>
          </button>
          {showForm && (
            <div className="border-t border-gray-200 dark:border-neutral-700 p-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">年级</label>
                  <select
                    value={student.grade}
                    onChange={(e) => updateField("grade", e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
                  >
                    <option>大一</option><option>大二</option><option>大三</option><option>大四</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">专业</label>
                  <input
                    type="text"
                    value={student.major}
                    onChange={(e) => updateField("major", e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">GPA</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="4"
                    value={student.gpa}
                    onChange={(e) => updateField("gpa", parseFloat(e.target.value) || 0)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">项目数量</label>
                  <input
                    type="number"
                    min="0"
                    value={student.project_count}
                    onChange={(e) => updateField("project_count", parseInt(e.target.value) || 0)}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">技能标签（逗号分隔）</label>
                  <input
                    type="text"
                    value={student.skill_tags.join("、")}
                    onChange={(e) => updateField("skill_tags", e.target.value.split(/[、,]/).map((s) => s.trim()).filter(Boolean))}
                    className="w-full rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex flex-wrap items-end gap-4">
                  {([
                    ["has_internship", "有实习经历"],
                    ["has_project", "有项目经历"],
                    ["has_competition", "有竞赛获奖"],
                    ["has_paper", "有科研/论文"],
                    ["has_entrepreneurship_idea", "有创业想法"],
                  ] as const).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(student as any)[key]}
                        onChange={(e) => updateField(key, e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 分析模式切换 + 开始按钮 */}
        <div className="mb-8 flex flex-col items-center gap-4">
          {/* 模式切换 */}
          <div className="inline-flex rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-1">
            <button
              onClick={() => setMode("rule")}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                mode === "rule"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              ⚡ 快速分析（规则引擎）
            </button>
            <button
              onClick={() => setMode("ai")}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                mode === "ai"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              🤖 深度分析（AI）
            </button>
          </div>

          <button
            onClick={doAnalysis}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {mode === "ai" ? "AI 分析中（约 5-10 秒）..." : "分析中..."}
              </>
            ) : (
              `🚀 ${mode === "ai" ? "AI 深度分析" : "开始分析"}`
            )}
          </button>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-4 text-center text-sm text-red-600 dark:text-red-400">
            {error}
            <button onClick={doAnalysis} className="ml-2 underline">重试</button>
          </div>
        )}

        {/* 无结果提示 */}
        {!result && !loading && !error && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-16 text-center">
            <span className="text-5xl mb-4">📊</span>
            <p className="text-lg font-medium">准备开始分析</p>
            <p className="mt-1 text-sm text-gray-400">填写你的档案信息，点击"开始分析"查看结果</p>
          </div>
        )}

        {/* 结果区域 */}
        {result && (
          <>
            {/* 方向选择卡片 */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              {result.directions.map((dir) => {
                const cfg = DIRECTION_CONFIG.find((c) => c.nameEn === dir.nameEn)!;
                return (
                  <DirectionCard
                    key={dir.nameEn}
                    name={dir.name}
                    nameEn={dir.nameEn}
                    description={cfg?.description ?? ""}
                    icon={cfg?.icon ?? "📋"}
                    selected={selected === dir.nameEn}
                    onClick={() => setSelected(dir.nameEn)}
                  />
                );
              })}
            </div>

            {/* 方向详情 */}
            <div className="min-h-[200px]">
              {current ? <AnalysisResult direction={current} /> : null}
            </div>

            {/* 对比总结 */}
            <div className="mt-6">
              <button
                onClick={() => setShowCompare(!showCompare)}
                className="flex w-full items-center justify-between rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 text-left transition-colors hover:bg-gray-50 dark:hover:bg-neutral-800"
              >
                <span className="text-sm font-semibold">📊 对比所有方向</span>
                <span className={`transition-transform ${showCompare ? "rotate-180" : ""}`}>▼</span>
              </button>
              {showCompare && (
                <div className="mt-2 overflow-hidden rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800">
                          <th className="px-4 py-3 text-left font-medium text-gray-500">维度</th>
                          {result.directions.map((d) => (
                            <th key={d.nameEn} className="px-4 py-3 text-center font-medium">{d.name}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-neutral-800">
                        <tr>
                          <td className="px-4 py-3 font-medium text-gray-500">匹配度</td>
                          {result.directions.map((d) => (
                            <td key={d.nameEn} className="px-4 py-3 text-center">
                              <span className={`font-bold ${
                                d.score >= 70 ? "text-green-600" : d.score >= 40 ? "text-yellow-600" : "text-red-600"
                              }`}>{d.score}%</span>
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-gray-500">等级</td>
                          {result.directions.map((d) => (
                            <td key={d.nameEn} className="px-4 py-3 text-center">
                              {d.level === "high" ? "高匹配" : d.level === "medium" ? "中等" : "低匹配"}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-gray-500">优势</td>
                          {result.directions.map((d) => (
                            <td key={d.nameEn} className="px-4 py-3 text-center text-xs">
                              {d.strengths.slice(0, 2).join("；")}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-medium text-gray-500">主要差距</td>
                          {result.directions.map((d) => (
                            <td key={d.nameEn} className="px-4 py-3 text-center text-xs">
                              {d.gaps.slice(0, 2).join("；")}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="border-t border-gray-200 dark:border-neutral-700 bg-blue-50 dark:bg-blue-950/20 p-4">
                    <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                      <span className="font-semibold">综合建议：</span>
                      {result.comparison_summary}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
