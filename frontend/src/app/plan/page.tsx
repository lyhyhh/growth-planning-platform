export default function PlanPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">规划生成</h1>
        <p className="mt-1 text-gray-500">根据方向分析结果，生成个性化的成长规划</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 总体规划 */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
            <h2 className="text-lg font-semibold mb-4">📅 大学四年总体规划</h2>
            <div className="space-y-4">
              {["大一：适应与探索", "大二：能力提升", "大三：方向确定", "大四：冲刺与落地"].map((year) => (
                <div key={year} className="flex items-center gap-4 rounded-lg border border-gray-100 dark:border-neutral-800 p-4">
                  <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-sm font-bold text-blue-600">🎯</div>
                  <div>
                    <p className="font-medium">{year}</p>
                    <p className="text-sm text-gray-400">待生成具体规划内容</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 侧边信息 */}
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
            <h2 className="text-sm font-semibold mb-3">📋 当前方向</h2>
            <p className="text-sm text-gray-500">请先完成方向分析</p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
            <h2 className="text-sm font-semibold mb-3">📊 进度概览</h2>
            <p className="text-3xl font-bold">0%</p>
            <p className="text-sm text-gray-400 mt-1">规划完成度</p>
          </div>
          <button className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            生成规划方案
          </button>
        </div>
      </div>
    </div>
  );
}
