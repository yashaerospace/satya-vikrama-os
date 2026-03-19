import { RotateCcw, ArrowRight, Clock, MessageSquare } from "lucide-react";

interface FollowUp {
  id: string;
  title: string;
  context: string;
  dueLabel: string;
  overdue: boolean;
}

const followUps: FollowUp[] = [
  {
    id: "1",
    title: "Follow up with Acme on proposal",
    context: "Sent initial proposal on Mar 12",
    dueLabel: "Due today",
    overdue: false,
  },
  {
    id: "2",
    title: "Check payment status — Globe Inc.",
    context: "Invoice #1042 sent 14 days ago",
    dueLabel: "Overdue by 2d",
    overdue: true,
  },
  {
    id: "3",
    title: "Schedule design review with team",
    context: "Waiting since standup on Monday",
    dueLabel: "Due tomorrow",
    overdue: false,
  },
  {
    id: "4",
    title: "Confirm meeting with Nishant",
    context: "Re: partnership discussion",
    dueLabel: "Due today",
    overdue: false,
  },
];

export function FollowUps() {
  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
            <RotateCcw className="h-4 w-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">Follow-ups</h3>
            <p className="text-xs text-zinc-500">
              {followUps.length} items pending
            </p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-amber-400 transition-colors">
          View all <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Follow-up list */}
      <div className="space-y-1">
        {followUps.map((item) => (
          <div
            key={item.id}
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-800/50"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-800/60">
              <MessageSquare className="h-3.5 w-3.5 text-zinc-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-zinc-200 truncate">{item.title}</p>
              <p className="text-xs text-zinc-500 mt-0.5 truncate">
                {item.context}
              </p>
            </div>
            <span
              className={`shrink-0 flex items-center gap-1 text-xs font-medium ${
                item.overdue ? "text-rose-400" : "text-zinc-400"
              }`}
            >
              <Clock className="h-3 w-3" />
              {item.dueLabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
