export default function GeneratePage() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: "#1a1a1a" }}>内容生成</h1>
        <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>基于你的成长数据，自动生成报告、简历、故事等</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "成长报告", desc: "学期/年度成长总结报告", icon: "○", status: "ready", color: "#ff6a00" },
          { title: "简历初稿", desc: "基于档案自动生成简历", icon: "△", status: "pending", color: "#8b5cf6" },
          { title: "个人陈述", desc: "考研/留学/求职个人陈述", icon: "◇", status: "pending", color: "#06b6d4" },
          { title: "成长故事", desc: "叙述你的大学成长历程", icon: "□", status: "pending", color: "#10b981" },
          { title: "视频脚本", desc: "成长记录视频脚本和分镜", icon: "◎", status: "pending", color: "#f59e0b" },
          { title: "海报文案", desc: "个人展示海报文字内容", icon: "✦", status: "pending", color: "#ec4899" },
        ].map((item) => (
          <div key={item.title}
            className="rounded-2xl p-6 transition-all hover:-translate-y-0.5"
            style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}
          >
            <div className="flex items-start justify-between">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white text-sm"
                style={{ background: item.color }}>
                {item.icon}
              </div>
              <span className="rounded-full px-3 py-0.5 text-xs"
                style={{
                  background: item.status === "ready" ? "#f0faf0" : "#f5f4f0",
                  color: item.status === "ready" ? "#10b981" : "#a8a39a"
                }}>
                {item.status === "ready" ? "已就绪" : "待实现"}
              </span>
            </div>
            <h3 className="mt-4 font-semibold" style={{ color: "#1a1a1a" }}>{item.title}</h3>
            <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>{item.desc}</p>
            <button
              className="mt-4 w-full rounded-xl py-2.5 text-sm font-medium transition-all"
              style={{
                background: item.status === "ready" ? "#1a1a1a" : "#f5f4f0",
                color: item.status === "ready" ? "#ffffff" : "#d4d0c8",
                cursor: item.status === "ready" ? "pointer" : "not-allowed"
              }}
              disabled={item.status !== "ready"}
            >
              {item.status === "ready" ? "立即生成" : "暂未开放"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
