"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/student", label: "首页", icon: "◇" },
  { href: "/student/profile", label: "个人档案", icon: "○" },
  { href: "/student/assessment", label: "智能测评", icon: "△" },
  { href: "/student/portrait", label: "成长画像", icon: "◈" },
  { href: "/student/analysis", label: "方向分析", icon: "◎" },
  { href: "/student/plan", label: "规划生成", icon: "▽" },
  { href: "/student/tasks", label: "任务管理", icon: "□" },
  { href: "/student/qa", label: "智能问答", icon: "◇" },
  { href: "/student/generate", label: "内容生成", icon: "✦" },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen" style={{ background: "#faf9f7" }}>
      {/* 侧边栏 */}
      <aside className="w-56 shrink-0 flex flex-col border-r" style={{ borderColor: "#e8e6e1", background: "#ffffff" }}>
        {/* Logo */}
        <div className="px-6 py-6">
          <Link href="/student" className="text-lg font-bold tracking-tight" style={{ color: "#1a1a1a" }}>
            ✦ 成长规划
          </Link>
        </div>

        {/* 导航 */}
        <nav className="flex-1 space-y-0.5 px-3">
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/student"
              ? pathname === "/student"
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all"
                style={{
                  background: active ? "#f5f4f0" : "transparent",
                  color: active ? "#ff6a00" : "#6b6760",
                }}
              >
                <span className="w-5 text-center">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 底部 */}
        <div className="px-6 py-5 text-xs" style={{ color: "#a8a39a" }}>
          AI Agent v1.0
        </div>
      </aside>

      {/* 主内容 */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
