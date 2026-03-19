"use client";

import {
  Ban,
  ArrowRight,
  AlertOctagon,
  User,
  Clock,
  Building2,
} from "lucide-react";
import type { KanbanTask } from "@/store/task-store";

interface BlockedTasksProps {
  tasks: KanbanTask[];
}

function daysSinceDeadline(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  const diff = Math.floor((t.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 0);
}

export function BlockedTasks({ tasks }: BlockedTasksProps) {
  const isEmpty = tasks.length === 0;

  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/10">
            <Ban className="h-4 w-4 text-rose-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Blocked Tasks
            </h3>
            <p className="text-xs text-zinc-500">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} need attention
            </p>
          </div>
        </div>
        <a
          href="/tasks"
          className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-rose-400 transition-colors"
        >
          View all <ArrowRight className="h-3 w-3" />
        </a>
      </div>

      {/* Blocked list */}
      {isEmpty ? (
        <div className="flex items-center justify-center h-20 rounded-lg border border-dashed border-zinc-800/50 text-xs text-zinc-600">
          No blocked tasks
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => {
            const stuckDays = daysSinceDeadline(task.deadline);
            return (
              <div
                key={task.id}
                className="rounded-lg border border-zinc-800/40 bg-zinc-800/20 p-3 transition-colors hover:border-zinc-700/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-200 truncate">
                      {task.title}
                    </p>
                    {task.clientName && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <Building2 className="h-3 w-3 text-zinc-500 shrink-0" />
                        <span className="text-xs text-zinc-400 truncate">
                          {task.clientName}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 mt-1">
                      <AlertOctagon className="h-3 w-3 text-rose-400/70 shrink-0" />
                      <span className="text-xs text-zinc-400">
                        {task.priority === "high"
                          ? "High priority · needs escalation"
                          : "Waiting to be unblocked"}
                      </span>
                    </div>
                  </div>
                  {stuckDays > 0 && (
                    <span className="shrink-0 rounded-md bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold text-rose-400 tabular-nums">
                      {stuckDays}d
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-2 pt-2 border-t border-zinc-800/40">
                  <div className="flex items-center gap-1.5">
                    <User className="h-3 w-3 text-zinc-500" />
                    <span className="text-xs text-zinc-500">{task.owner}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3 text-zinc-500" />
                    <span className="text-xs text-zinc-500">
                      Due{" "}
                      {new Date(task.deadline + "T00:00:00").toLocaleDateString(
                        "en-IN",
                        { month: "short", day: "numeric" }
                      )}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
