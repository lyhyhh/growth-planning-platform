export default function PlanPage() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>规划生成</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>根据方向分析结果，生成个性化的成长规划</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 总体规划 */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl p-6" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
            <h2 className="text-base font-bold mb-5" style={{ color: "#1a1a1a" }}>大学四年总体规划</h2>
            <div className="space-y-3">
              {[
                { label: "大一：适应与探索", desc: "适应大学生活，探索专业兴趣", icon: "○" },
                { label: "大二：能力提升", desc: "深化专业学习，积累项目经验", icon: "△" },
                { label: "大三：方向确定", desc: "明确发展方向，针对性准备", icon: "◎" },
                { label: "大四：冲刺与落地", desc: "求职/考研/创业，最终落地", icon: "✦" },
              ].map((year) => (
                <div key={year.label}
                  className="flex items-center gap-4 rounded-xl p-4 transition-all hover:-translate-y-0.5"
                  style={{ background: "#faf9f7", border: "1px solid #f0ede8" }}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white text-sm"
                    style={{ background: "#1a1a1a" }}>
                    {year.icon}
                  </div>
                  <div>
                    <p className="font-medium text-sm" style={{ color: "#1a1a1a" }}>{year.label}</p>
                    <p className="text-sm" style={{ color: "#a8a39a" }}>{year.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 侧边信息 */}
        <div className="space-y-4">
          <div className="rounded-2xl p-6" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
            <h2 className="text-sm font-semibold mb-3" style={{ color: "#6b6760" }}>当前方向</h2>
            <p className="text-sm" style={{ color: "#a8a39a" }}>请先完成方向分析</p>
          </div>
          <div className="rounded-2xl p-6" style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}>
            <h2 className="text-sm font-semibold mb-3" style={{ color: "#6b6760" }}>进度概览</h2>
            <p className="text-3xl font-bold" style={{ color: "#d4d0c8" }}>0%</p>
            <p className="text-sm mt-1" style={{ color: "#a8a39a" }}>规划完成度</p>
          </div>
          <button className="w-full rounded-xl py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "#1a1a1a" }}>
            生成规划方案
          </button>
        </div>
      </div>
    </div>
  );
}
