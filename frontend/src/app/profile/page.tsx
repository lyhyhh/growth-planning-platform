export default function ProfilePage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">个人成长档案</h1>
        <p className="mt-1 text-gray-500">管理你的个人信息、学业经历和发展目标</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card title="基本信息" desc="姓名、学号、学院、专业、年级" icon="👤" />
        <Card title="学业信息" desc="GPA、课程成绩、学分完成情况" icon="📚" />
        <Card title="兴趣标签" desc="技能方向、职业兴趣、发展意向" icon="🏷️" />
        <Card title="项目经历" desc="科研项目、课程设计、实践项目" icon="💻" />
        <Card title="实习经历" desc="企业实习、暑期实践、社会调研" icon="🏢" />
        <Card title="竞赛证书" desc="学科竞赛、资格证书、荣誉奖项" icon="🏆" />
        <Card title="作品集" desc="个人作品、项目展示、成果链接" icon="🎨" />
        <Card title="目标意向" desc="就业/升学/创业方向选择与偏好" icon="🎯" />
        <Card title="信息授权" desc="数据可见范围、隐私授权管理" icon="🔐" />
      </div>
    </div>
  );
}

function Card({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5 transition-shadow hover:shadow-md cursor-pointer">
      <span className="text-2xl">{icon}</span>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{desc}</p>
    </div>
  );
}
