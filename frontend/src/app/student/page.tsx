import Link from "next/link";

const MODULES = [
  { href: "/student/profile", label: "个人档案", icon: "○", desc: "管理你的个人信息和学业经历", color: "#ff6a00" },
  { href: "/student/assessment", label: "智能测评", icon: "△", desc: "完成兴趣、能力、价值观测评", color: "#8b5cf6" },
  { href: "/student/portrait", label: "成长画像", icon: "◈", desc: "查看你的综合能力画像", color: "#06b6d4" },
  { href: "/student/analysis", label: "方向分析", icon: "◎", desc: "就业/升学/创业方向对比分析", color: "#ff6a00" },
  { href: "/student/plan", label: "规划生成", icon: "▽", desc: "获取个性化成长规划", color: "#10b981" },
  { href: "/student/tasks", label: "任务管理", icon: "□", desc: "跟踪和管理你的成长任务", color: "#f59e0b" },
  { href: "/student/qa", label: "智能问答", icon: "◇", desc: "获取学习、就业、考研建议", color: "#3b82f6" },
  { href: "/student/generate", label: "内容生成", icon: "✦", desc: "生成报告、简历、故事等内容", color: "#ec4899" },
];

export default function StudentDashboard() {
  return (
    <div className="p-8 max-w-5xl">
      {/* 欢迎横幅 */}
      <div className="mb-10 rounded-2xl p-8" style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #333 100%)" }}>
        <h1 className="text-2xl font-bold text-white">欢迎回来</h1>
        <p className="mt-2" style={{ color: "#a8a39a" }}>今天想从哪个模块开始？</p>
      </div>

      {/* 模块网格 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MODULES.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="group rounded-2xl p-6 transition-all hover:-translate-y-1"
            style={{ background: "#ffffff", border: "1px solid #e8e6e1" }}
          >
            <div
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-lg text-white mb-4"
              style={{ background: m.color }}
            >
              {m.icon}
            </div>
            <h3 className="font-semibold" style={{ color: "#1a1a1a" }}>{m.label}</h3>
            <p className="mt-1 text-sm" style={{ color: "#8b8780" }}>{m.desc}</p>
          </Link>
        ))}
      </div>

      {/* 底部提示 */}
      <p className="mt-8 text-xs" style={{ color: "#a8a39a" }}>
        提示：点击「方向分析」开始你的首次评估
      </p>
    </div>
  );
}
