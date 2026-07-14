export default function AssessmentPage() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>智能测评</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>完成测评，获取更精准的能力分析和方向推荐</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "兴趣测评", desc: "发现你的职业兴趣类型", icon: "○", time: "5 分钟", color: "#ff6a00" },
          { title: "能力自评", desc: "评估你的综合能力水平", icon: "△", time: "8 分钟", color: "#8b5cf6" },
          { title: "职业价值观", desc: "明确你在职业中看重什么", icon: "◇", time: "5 分钟", color: "#06b6d4" },
          { title: "学习习惯测评", desc: "了解你的学习风格和习惯", icon: "□", time: "3 分钟", color: "#10b981" },
          { title: "就业准备度", desc: "评估你对就业市场的准备程度", icon: "◎", time: "10 分钟", color: "#f59e0b" },
          { title: "升学准备度", desc: "评估你对考研/留学的准备情况", icon: "✦", time: "10 分钟", color: "#ec4899" },
        ].map((item) => (
          <div key={item.title}
            className="rounded-2xl p-6 transition-all hover:-translate-y-0.5 cursor-pointer"
            style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}
          >
            <div className="flex items-start justify-between">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white text-sm"
                style={{ background: item.color }}>
                {item.icon}
              </div>
              <span className="rounded-full px-3 py-0.5 text-xs" style={{ background: "#f5f4f0", color: "#8b8780" }}>
                {item.time}
              </span>
            </div>
            <h3 className="mt-4 font-semibold" style={{ color: "#1a1a1a" }}>{item.title}</h3>
            <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>{item.desc}</p>
            <button className="mt-4 w-full rounded-xl py-2.5 text-sm font-medium text-white transition-all hover:opacity-90"
              style={{ background: "#1a1a1a" }}>
              开始测评
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
