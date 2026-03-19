"use client";

import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Building2,
} from "lucide-react";
import type { KanbanTask } from "@/store/task-store";

interface TodayTasksProps {
  tasks: KanbanTask[];
}

const priorityStyles = {
  high: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export function TodayTasks({ tasks }: TodayTasksProps) {
  const isEmpty = tasks.length === 0;

  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
            <CheckCircle2 className="h-4 w-4 text-violet-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Today&apos;s Tasks
            </h3>
            <p className="text-xs text-zinc-500">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} due today
            </p>
          </div>
        </div>
        <a
          href="/tasks"
          className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-violet-400 transition-colors"
        >
          View all <ArrowRight className="h-3 w-3" />
        </a>
      </div>

      {/* Task list */}
      {isEmpty ? (
        <div className="flex items-center justify-center h-20 rounded-lg border border-dashed border-zinc-800/50 text-xs text-zinc-600">
          No tasks due today
        </div>
      ) : (
        <div className="space-y-1">
          {tasks.map((task) => {
            const isDone = task.status === "done";
            return (
              <div
                key={task.id}
                className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-800/50"
              >
                <div className="shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-violet-400" />
                  ) : (
                    <Circle className="h-4 w-4 text-zinc-600 transition-colors group-hover:text-violet-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm truncate ${
                      isDone
                        ? "text-zinc-500 line-through"
                        : "text-zinc-200"
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {task.clientName && (
                      <span className="flex items-center gap-1 text-xs text-zinc-500">
                        <Building2 className="h-3 w-3" />
                        {task.clientName}
                      </span>
                    )}
                    <span className="text-zinc-700">·</span>
                    <span className="text-xs text-zinc-500">{task.owner}</span>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                    priorityStyles[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
