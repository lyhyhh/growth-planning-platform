export default function ProfileEditPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">编辑档案</h1>
        <p className="mt-1 text-gray-500">修改你的个人信息，修改后方向分析结果将标记为"需刷新"</p>
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <FormField label="姓名" />
          <FormField label="学号" />
          <FormField label="学院" />
          <FormField label="专业" />
          <FormField label="年级" type="select" options={["大一", "大二", "大三", "大四"]} />
          <FormField label="GPA" type="number" />
          <FormField label="手机号" />
          <FormField label="邮箱" type="email" />
        </div>
        <div className="mt-6">
          <FormField label="技能标签" hint="用逗号分隔" />
        </div>
        <div className="mt-6 flex gap-3">
          <button className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">保存</button>
          <button className="rounded-xl border border-gray-200 px-6 py-2.5 text-sm font-medium hover:bg-gray-50">取消</button>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, type, options, hint }: { label: string; type?: string; options?: string[]; hint?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
      {type === "select" && options ? (
        <select className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm bg-white">
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type || "text"}
          placeholder={hint || `输入${label}`}
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm"
        />
      )}
    </div>
  );
}
