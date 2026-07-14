import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "成长规划 — AI Agent 平台",
  description: "高校学生成长规划智能 Agent 平台",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
