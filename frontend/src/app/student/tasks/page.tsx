export default function TasksPage() {
  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">任务管理</h1>
          <p className="mt-1 text-gray-500">查看和管理你的成长任务</p>
        </div>
        <button className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">+ 新建任务</button>
      </div>

      {/* 统计概览 */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          { label: "总任务", value: "0", color: "text-gray-900" },
          { label: "进行中", value: "0", color: "text-blue-600" },
          { label: "已完成", value: "0", color: "text-green-600" },
          { label: "已逾期", value: "0", color: "text-red-600" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* 任务列表空状态 */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-16">
        <span className="text-5xl">✅</span>
        <p className="mt-4 text-lg font-medium">还没有任务</p>
        <p className="mt-1 text-sm text-gray-400">完成方向分析和规划生成后，任务将自动创建</p>
      </div>
    </div>
  );
}
