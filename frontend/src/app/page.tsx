import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: "linear-gradient(145deg, #faf9f7 0%, #f0ede8 100%)" }}>
      {/* 导航栏 */}
      <header className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto w-full">
        <span className="text-xl font-bold tracking-tight" style={{ color: "#1a1a1a" }}>
          ✦ 成长规划
        </span>
        <Link
          href="/student"
          className="rounded-full px-6 py-2.5 text-sm font-medium transition-all"
          style={{ background: "#1a1a1a", color: "#fff" }}
        >
          进入平台 →
        </Link>
      </header>

      {/* 主视觉 */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm mb-10"
          style={{ borderColor: "#e8e6e1", color: "#8b8780" }}>
          <span className="w-2 h-2 rounded-full" style={{ background: "#ff6a00" }} />
          高校学生成长规划智能平台
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.1]"
          style={{ color: "#1a1a1a" }}>
          用 AI 规划你的
          <br />
          <span style={{ color: "#ff6a00" }}>大学成长之路</span>
        </h1>

        <p className="mt-6 text-lg max-w-lg" style={{ color: "#8b8780" }}>
          从方向分析到规划生成，从任务跟踪到内容创作，
          AI 陪伴你度过四年大学生活
        </p>

        <Link
          href="/student"
          className="mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{ background: "#ff6a00" }}
        >
          开始使用
          <span className="text-lg">→</span>
        </Link>

        {/* 模块入口卡片 */}
        <div className="mt-20 grid gap-3 sm:grid-cols-4 w-full">
          {[
            { icon: "📊", label: "方向分析" },
            { icon: "🎯", label: "规划生成" },
            { icon: "✅", label: "任务管理" },
            { icon: "✨", label: "内容生成" },
          ].map((item) => (
            <Link
              key={item.label}
              href="/student"
              className="group rounded-2xl p-5 text-left transition-all hover:-translate-y-1"
              style={{ background: "rgba(255,255,255,0.7)", border: "1px solid #e8e6e1" }}
            >
              <span className="text-2xl">{item.icon}</span>
              <p className="mt-2 text-sm font-medium" style={{ color: "#4a4742" }}>{item.label}</p>
            </Link>
          ))}
        </div>
      </main>

      {/* footer */}
      <footer className="py-8 text-center text-sm" style={{ color: "#a8a39a" }}>
        高校学生成长规划智能 Agent 平台
      </footer>
    </div>
  );
}
