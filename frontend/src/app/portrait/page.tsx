export default function PortraitPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">成长画像</h1>
        <p className="mt-1 text-gray-500">基于你的档案和测评数据生成的综合能力画像</p>
      </div>

      {/* 雷达图占位 */}
      <div className="mb-6 flex items-center justify-center rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-16">
        <div className="text-center">
          <span className="text-5xl">📡</span>
          <p className="mt-4 text-sm text-gray-400">能力雷达图（待实现）</p>
        </div>
      </div>

      {/* 维度卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { name: "专业知识", score: 75, color: "blue" },
          { name: "通用能力", score: 65, color: "emerald" },
          { name: "实践能力", score: 80, color: "violet" },
          { name: "沟通协作", score: 60, color: "amber" },
          { name: "创新能力", score: 70, color: "rose" },
          { name: "职业准备度", score: 55, color: "cyan" },
        ].map((dim) => (
          <div key={dim.name} className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">{dim.name}</h3>
              <span className="text-lg font-bold">{dim.score}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-gray-100">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${dim.score}%`, backgroundColor: dim.color === "blue" ? "#3b82f6" : dim.color === "emerald" ? "#10b981" : dim.color === "violet" ? "#8b5cf6" : dim.color === "amber" ? "#f59e0b" : dim.color === "rose" ? "#f43f5e" : "#06b6d4" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
