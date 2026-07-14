"use client";

import { useParams } from "next/navigation";

export default function TaskDetailPage() {
  const { id } = useParams();
  return (
    <div className="p-8">
      <div className="mb-6">
        <a href="/tasks" className="text-sm text-blue-600 hover:underline">← 返回任务列表</a>
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
        <h1 className="text-xl font-bold">任务详情 #{id}</h1>
        <p className="mt-4 text-sm text-gray-400">任务内容待实现</p>
      </div>
    </div>
  );
}
