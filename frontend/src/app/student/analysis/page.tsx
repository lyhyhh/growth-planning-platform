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

const DIRECTION_CONFIG = [
  { name: "就业", nameEn: "career", description: "岗位分析、能力差距、实习指导", icon: "💼" },
  { name: "升学", nameEn: "graduate", description: "考研/保研/留学规划、院校选择", icon: "🎓" },
  { name: "创业", nameEn: "entrepreneurship", description: "想法验证、商业模式、风险提示", icon: "🚀" },
];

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

export default function AnalysisPage() {
  const [student, setStudent] = useState<StudentInfo>(DEFAULT_STUDENT);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [selected, setSelected] = useState<string>("career");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [mode, setMode] = useState<"rule" | "ai">("rule");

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

  const updateField = (field: string, value: unknown) => {
    setStudent((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>方向分析</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>
          智能分析你的就业 / 升学 / 创业方向匹配度
        </p>
      </div>

      {/* 学生信息配置 */}
      <div className="mb-6 rounded-2xl" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex w-full items-center justify-between p-5 text-left"
        >
          <span className="text-sm font-semibold" style={{ color: "#4a4742" }}>📋 我的档案信息</span>
          <span className={`text-sm transition-transform ${showForm ? "rotate-180" : ""}`} style={{ color: "#a8a39a" }}>▼</span>
        </button>
        {showForm && (
          <div className="border-t px-5 py-4" style={{ borderColor: "#e8e6e1" }}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "#8b8780" }}>年级</label>
                <select value={student.grade} onChange={(e) => updateField("grade", e.target.value)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ border: "1px solid #e8e6e1", background: "#faf9f7" }}>
                  <option>大一</option><option>大二</option><option>大三</option><option>大四</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "#8b8780" }}>专业</label>
                <input type="text" value={student.major} onChange={(e) => updateField("major", e.target.value)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ border: "1px solid #e8e6e1", background: "#faf9f7" }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "#8b8780" }}>GPA</label>
                <input type="number" step="0.1" min="0" max="4" value={student.gpa}
                  onChange={(e) => updateField("gpa", parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ border: "1px solid #e8e6e1", background: "#faf9f7" }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "#8b8780" }}>项目数量</label>
                <input type="number" min="0" value={student.project_count}
                  onChange={(e) => updateField("project_count", parseInt(e.target.value) || 0)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ border: "1px solid #e8e6e1", background: "#faf9f7" }} />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1" style={{ color: "#8b8780" }}>技能标签</label>
                <input type="text" value={student.skill_tags.join("、")}
                  onChange={(e) => updateField("skill_tags", e.target.value.split(/[、,]/).map((s) => s.trim()).filter(Boolean))}
                  className="w-full rounded-xl px-4 py-2.5 text-sm outline-none" style={{ border: "1px solid #e8e6e1", background: "#faf9f7" }} />
              </div>
              <div className="flex flex-wrap items-end gap-3">
                {([
                  ["has_internship", "有实习"],
                  ["has_project", "有项目"],
                  ["has_competition", "有竞赛"],
                  ["has_paper", "有科研"],
                  ["has_entrepreneurship_idea", "有创业想法"],
                ] as const).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-1.5 text-sm cursor-pointer" style={{ color: "#6b6760" }}>
                    <input type="checkbox" checked={(student as any)[key]}
                      onChange={(e) => updateField(key, e.target.checked)}
                      className="rounded" style={{ accentColor: "#ff6a00" }} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 模式切换 + 开始按钮 */}
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="inline-flex rounded-xl p-1" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
          <button onClick={() => setMode("rule")}
            className="rounded-lg px-5 py-2 text-sm font-medium transition-all"
            style={{
              background: mode === "rule" ? "#1a1a1a" : "transparent",
              color: mode === "rule" ? "#ffffff" : "#8b8780"
            }}>
            ⚡ 快速分析（规则引擎）
          </button>
          <button onClick={() => setMode("ai")}
            className="rounded-lg px-5 py-2 text-sm font-medium transition-all"
            style={{
              background: mode === "ai" ? "#1a1a1a" : "transparent",
              color: mode === "ai" ? "#ffffff" : "#8b8780"
            }}>
            🤖 深度分析（AI）
          </button>
        </div>

        <button onClick={doAnalysis} disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl px-8 py-3 text-base font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
          style={{ background: "#ff6a00" }}>
          {loading ? (
            <><div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />{mode === "ai" ? "AI 分析中..." : "分析中..."}</>
          ) : (
            `${mode === "ai" ? "🤖 AI 深度分析" : "⚡ 开始分析"}`
          )}
        </button>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="mb-6 rounded-2xl p-4 text-center text-sm" style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#ef4444" }}>
          {error}
          <button onClick={doAnalysis} className="ml-2 underline">重试</button>
        </div>
      )}

      {/* 空状态 */}
      {!result && !loading && !error && (
        <div className="flex flex-col items-center justify-center rounded-2xl py-20 px-8 text-center"
          style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
          <span className="text-5xl" style={{ color: "#d4d0c8" }}>◎</span>
          <p className="mt-4 text-base font-medium" style={{ color: "#1a1a1a" }}>准备开始分析</p>
          <p className="mt-1 text-sm" style={{ color: "#a8a39a" }}>填写你的档案信息，点击按钮查看结果</p>
        </div>
      )}

      {/* 结果区域 */}
      {result && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            {result.directions.map((dir) => {
              const cfg = DIRECTION_CONFIG.find((c) => c.nameEn === dir.nameEn)!;
              return (
                <DirectionCard key={dir.nameEn} name={dir.name} nameEn={dir.nameEn}
                  description={cfg?.description ?? ""} icon={cfg?.icon ?? "📋"}
                  selected={selected === dir.nameEn} onClick={() => setSelected(dir.nameEn)} />
              );
            })}
          </div>

          <div className="min-h-[200px]">
            {current ? <AnalysisResult direction={current} /> : null}
          </div>

          {/* 对比总结 */}
          <div className="mt-6">
            <button onClick={() => setShowCompare(!showCompare)}
              className="flex w-full items-center justify-between rounded-2xl p-5 text-left transition-all"
              style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
              <span className="text-sm font-semibold" style={{ color: "#4a4742" }}>📊 对比所有方向</span>
              <span className={`text-sm transition-transform ${showCompare ? "rotate-180" : ""}`} style={{ color: "#a8a39a" }}>▼</span>
            </button>
            {showCompare && (
              <div className="mt-2 overflow-hidden rounded-2xl" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: "#faf9f7" }}>
                        <th className="px-4 py-3 text-left font-medium" style={{ color: "#8b8780" }}>维度</th>
                        {result.directions.map((d) => (
                          <th key={d.nameEn} className="px-4 py-3 text-center font-medium" style={{ color: "#4a4742" }}>{d.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y" style={{ borderColor: "#f0ede8" }}>
                      <tr>
                        <td className="px-4 py-3 font-medium" style={{ color: "#8b8780" }}>匹配度</td>
                        {result.directions.map((d) => (
                          <td key={d.nameEn} className="px-4 py-3 text-center">
                            <span className="font-bold" style={{
                              color: d.score >= 70 ? "#10b981" : d.score >= 40 ? "#f59e0b" : "#ef4444"
                            }}>{d.score}%</span>
                          </td>
                        ))}
                      </tr>
                      <tr><td className="px-4 py-3 font-medium" style={{ color: "#8b8780" }}>等级</td>
                        {result.directions.map((d) => (
                          <td key={d.nameEn} className="px-4 py-3 text-center" style={{ color: "#6b6760" }}>
                            {d.level === "high" ? "高匹配" : d.level === "medium" ? "中等" : "低匹配"}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium" style={{ color: "#8b8780" }}>优势</td>
                        {result.directions.map((d) => (
                          <td key={d.nameEn} className="px-4 py-3 text-center text-xs" style={{ color: "#6b6760" }}>
                            {d.strengths.slice(0, 2).join("；")}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium" style={{ color: "#8b8780" }}>主要差距</td>
                        {result.directions.map((d) => (
                          <td key={d.nameEn} className="px-4 py-3 text-center text-xs" style={{ color: "#6b6760" }}>
                            {d.gaps.slice(0, 2).join("；")}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="p-5 text-sm leading-relaxed" style={{ background: "#faf9f7", borderTop: "1px solid #e8e6e1", color: "#4a4742" }}>
                  <span className="font-semibold">综合建议：</span>
                  {result.comparison_summary}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
