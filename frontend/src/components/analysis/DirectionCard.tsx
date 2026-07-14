"use client";

interface DirectionCardProps {
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  selected: boolean;
  onClick: () => void;
}

const DIRECTION_COLORS: Record<string, { dot: string; bg: string; border: string }> = {
  career: { dot: "#ff6a00", bg: "#fff5ed", border: "#ff6a00" },
  graduate: { dot: "#8b5cf6", bg: "#f3f0ff", border: "#8b5cf6" },
  entrepreneurship: { dot: "#10b981", bg: "#ecfdf5", border: "#10b981" },
};

export default function DirectionCard({ name, nameEn, description, icon, selected, onClick }: DirectionCardProps) {
  const c = DIRECTION_COLORS[nameEn] ?? DIRECTION_COLORS.career;

  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center gap-3 rounded-2xl p-6 text-center transition-all duration-200 cursor-pointer hover:-translate-y-1"
      style={{
        background: selected ? c.bg : "#ffffff",
        border: selected ? `2px solid ${c.border}` : "1px solid #e8e6e1",
        boxShadow: selected ? `0 4px 20px ${c.dot}15` : "none",
      }}
    >
      <span className="text-4xl">{icon}</span>
      <div>
        <h3 className="text-base font-semibold" style={{ color: "#1a1a1a" }}>{name}</h3>
        <p className="mt-1 text-xs" style={{ color: "#8b8780" }}>{description}</p>
      </div>
      {selected && (
        <div className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full text-xs text-white"
          style={{ background: c.dot }}>
          ✓
        </div>
      )}
      {/* 底部装饰线 */}
      <div className="h-1 w-12 rounded-full transition-all" style={{
        background: selected ? c.dot : "#e8e6e1",
      }} />
    </button>
  );
}
