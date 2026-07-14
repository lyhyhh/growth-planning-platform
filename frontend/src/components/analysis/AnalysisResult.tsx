"use client";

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

interface AnalysisResultProps {
  direction: DirectionData;
}

function ScoreGauge({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 70 ? "#10b981" : score >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        <svg width="140" height="140" className="-rotate-90">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="#f0ede8" strokeWidth="10" />
          <circle
            cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="10"
            strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <span className="absolute text-3xl font-bold" style={{ color }}>{score}%</span>
      </div>
    </div>
  );
}

function Section({ title, icon, items, color }: { title: string; icon: string; items: string[]; color: string }) {
  if (items.length === 0) return null;
  return (
    <div className="rounded-xl p-5" style={{ background: "#faf9f7", border: "1px solid #f0ede8" }}>
      <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold" style={{ color }}>
        <span>{icon}</span> {title}
      </h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#4a4742" }}>
            <span className="mt-0.5 shrink-0" style={{ color }}>•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AnalysisResult({ direction }: AnalysisResultProps) {
  const d = direction;

  return (
    <div className="space-y-5">
      {/* 匹配度 + 标题 */}
      <div className="flex flex-col items-center gap-5 rounded-2xl p-8"
        style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
        <ScoreGauge score={d.score} />
        <div className="text-center">
          <h3 className="text-lg font-bold" style={{ color: "#1a1a1a" }}>{d.name}方向</h3>
          <span className="inline-block mt-1.5 rounded-full px-3 py-0.5 text-xs font-medium"
            style={{
              background: d.level === "high" ? "#ecfdf5" : d.level === "medium" ? "#fffbeb" : "#fef2f2",
              color: d.level === "high" ? "#10b981" : d.level === "medium" ? "#f59e0b" : "#ef4444",
            }}>
            {d.level === "high" ? "高匹配度" : d.level === "medium" ? "中等匹配" : "低匹配度"}
          </span>
        </div>
      </div>

      {/* 四象限 */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Section title="优势" icon="✓" items={d.strengths} color="#10b981" />
        <Section title="差距与缺口" icon="○" items={d.gaps} color="#f59e0b" />
        <Section title="风险提示" icon="⚡" items={d.risks} color="#ef4444" />
        <Section title="建议行动" icon="💡" items={d.recommendations} color="#ff6a00" />
      </div>

      {/* 分析依据 */}
      <div className="rounded-2xl p-5" style={{ background: "#faf9f7", border: "1px solid #f0ede8" }}>
        <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold" style={{ color: "#a8a39a" }}>
          <span>📎</span> 分析依据
        </h4>
        <p className="text-sm leading-relaxed" style={{ color: "#6b6760" }}>{d.evidence}</p>
      </div>
    </div>
  );
}
