export default function AssessmentPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">智能测评</h1>
        <p className="mt-1 text-gray-500">完成测评，获取更精准的能力分析和方向推荐</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "兴趣测评", desc: "发现你的职业兴趣类型", icon: "🔍", time: "5 分钟" },
          { title: "能力自评", desc: "评估你的综合能力水平", icon: "📈", time: "8 分钟" },
          { title: "职业价值观", desc: "明确你在职业中看重什么", icon: "💎", time: "5 分钟" },
          { title: "学习习惯测评", desc: "了解你的学习风格和习惯", icon: "📖", time: "3 分钟" },
          { title: "就业准备度", desc: "评估你对就业市场的准备程度", icon: "💼", time: "10 分钟" },
          { title: "升学准备度", desc: "评估你对考研/留学的准备情况", icon: "🎓", time: "10 分钟" },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5 transition-shadow hover:shadow-md cursor-pointer">
            <div className="flex items-start justify-between">
              <span className="text-2xl">{item.icon}</span>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">{item.time}</span>
            </div>
            <h3 className="mt-2 font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700">开始测评</button>
          </div>
        ))}
      </div>
    </div>
  );
}
