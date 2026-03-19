import { Activity, Users, FolderKanban, CheckSquare } from "lucide-react";

interface StatsRowProps {
  totalTasks: number;
  completedTasks: number;
  blockedTasks: number;
  todayTasks: number;
}

const colorMap: Record<string, { bg: string; icon: string }> = {
  violet: { bg: "bg-violet-500/10", icon: "text-violet-400" },
  blue: { bg: "bg-blue-500/10", icon: "text-blue-400" },
  emerald: { bg: "bg-emerald-500/10", icon: "text-emerald-400" },
  amber: { bg: "bg-amber-500/10", icon: "text-amber-400" },
};

export function StatsRow({
  totalTasks,
  completedTasks,
  blockedTasks,
  todayTasks,
}: StatsRowProps) {
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const stats = [
    {
      label: "Total Tasks",
      value: String(totalTasks),
      change: `${blockedTasks} blocked`,
      icon: FolderKanban,
      color: "violet",
    },
    {
      label: "Due Today",
      value: String(todayTasks),
      change: todayTasks === 0 ? "All clear" : "Needs attention",
      icon: Activity,
      color: "blue",
    },
    {
      label: "Completed",
      value: String(completedTasks),
      change: `${completionRate}% completion rate`,
      icon: CheckSquare,
      color: "emerald",
    },
    {
      label: "Blocked",
      value: String(blockedTasks),
      change: blockedTasks === 0 ? "No blockers" : "Needs escalation",
      icon: Users,
      color: "amber",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const colors = colorMap[stat.color];
        return (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 transition-colors hover:border-zinc-700/60"
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${colors.bg}`}
              >
                <stat.icon className={`h-[18px] w-[18px] ${colors.icon}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-100 tabular-nums">
              {stat.value}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mt-0.5">
              {stat.label}
            </p>
            <p className="text-xs text-zinc-400 mt-2">{stat.change}</p>
          </div>
        );
      })}
    </div>
  );
}
