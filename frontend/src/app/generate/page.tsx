export default function GeneratePage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">内容生成</h1>
        <p className="mt-1 text-gray-500">基于你的成长数据，自动生成报告、简历、故事等</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "成长报告", desc: "学期/年度成长总结报告", icon: "📄", status: "已就绪" },
          { title: "简历初稿", desc: "基于档案自动生成简历", icon: "📝", status: "待实现" },
          { title: "个人陈述", desc: "考研/留学/求职个人陈述", icon: "✍️", status: "待实现" },
          { title: "成长故事", desc: "叙述你的大学成长历程", icon: "📖", status: "待实现" },
          { title: "视频脚本", desc: "成长记录视频脚本和分镜", icon: "🎬", status: "待实现" },
          { title: "海报文案", desc: "个人展示海报文字内容", icon: "🎨", status: "待实现" },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5 transition-shadow hover:shadow-md cursor-pointer">
            <div className="flex items-start justify-between">
              <span className="text-2xl">{item.icon}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${
                item.status === "已就绪" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
              }`}>{item.status}</span>
            </div>
            <h3 className="mt-2 font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            <button
              className={`mt-4 w-full rounded-lg py-2 text-sm font-medium ${
                item.status === "已就绪"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
              disabled={item.status !== "已就绪"}
            >
              {item.status === "已就绪" ? "立即生成" : "暂未开放"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
