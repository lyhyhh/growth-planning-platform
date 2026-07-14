"use client";

import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Radar, Legend, ResponsiveContainer,
} from "recharts";

const DIMENSIONS = [
  { name: "专业知识", score: 75, color: "#ff6a00" },
  { name: "通用能力", score: 65, color: "#8b5cf6" },
  { name: "实践能力", score: 80, color: "#06b6d4" },
  { name: "沟通协作", score: 60, color: "#10b981" },
  { name: "创新能力", score: 70, color: "#f59e0b" },
  { name: "职业准备度", score: 55, color: "#ec4899" },
];

const RADAR_DATA = DIMENSIONS.map((d) => ({
  dimension: d.name,
  当前得分: d.score,
  满分: 100,
}));

export default function PortraitPage() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>成长画像</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>基于你的档案和测评数据生成的综合能力画像</p>
      </div>

      {/* 雷达图 */}
      <div className="mb-8 rounded-2xl p-6" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
        <h2 className="text-sm font-semibold mb-4" style={{ color: "#4a4742" }}>能力维度雷达图</h2>
        <ResponsiveContainer width="100%" height={360}>
          <RadarChart data={RADAR_DATA}>
            <PolarGrid stroke="#e8e6e1" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fontSize: 12, fill: "#6b6760" }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fontSize: 10, fill: "#a8a39a" }}
              tickCount={5}
            />
            <Radar
              name="当前得分"
              dataKey="当前得分"
              stroke="#ff6a00"
              fill="#ff6a00"
              fillOpacity={0.15}
              strokeWidth={2}
              dot={{ r: 4, fill: "#ff6a00", strokeWidth: 0 }}
            />
            <Radar
              name="满分基准"
              dataKey="满分"
              stroke="#e8e6e1"
              strokeWidth={1}
              fill="none"
              strokeDasharray="4 4"
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: "#6b6760" }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* 维度评分卡 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DIMENSIONS.map((dim) => (
          <div key={dim.name} className="rounded-2xl p-5" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm" style={{ color: "#1a1a1a" }}>{dim.name}</h3>
              <span className="text-lg font-bold" style={{ color: dim.color }}>{dim.score}%</span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "#f0ede8" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${dim.score}%`, background: dim.color }}
              />
            </div>
            <p className="mt-2 text-xs" style={{ color: "#a8a39a" }}>
              {dim.score >= 80 ? "优秀" : dim.score >= 65 ? "良好" : dim.score >= 50 ? "一般" : "待提升"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
