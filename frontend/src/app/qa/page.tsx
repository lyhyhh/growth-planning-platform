export default function QAPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">智能问答</h1>
        <p className="mt-1 text-gray-500">向我提问，获取专业学习、就业规划、考研准备等方面的建议</p>
      </div>

      {/* 快捷问题 */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          "如何准备校招面试？",
          "考研应该从什么时候开始准备？",
          "创业需要具备什么能力？",
          "这份简历怎么改进？",
          "大三暑假应该实习还是备考？",
        ].map((q) => (
          <button key={q} className="rounded-full border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors">
            {q}
          </button>
        ))}
      </div>

      {/* 聊天区占位 */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-16">
        <span className="text-5xl">💬</span>
        <p className="mt-4 text-lg font-medium">开始对话</p>
        <p className="mt-1 text-sm text-gray-400">选择一个快捷问题或在下方输入框提问</p>
      </div>

      {/* 输入框 */}
      <div className="mt-6 flex gap-3">
        <input
          type="text"
          placeholder="输入你的问题..."
          className="flex-1 rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-5 py-3 text-sm"
        />
        <button className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700">发送</button>
      </div>
    </div>
  );
}
