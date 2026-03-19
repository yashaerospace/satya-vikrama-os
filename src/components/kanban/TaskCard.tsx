"use client";

import type { DragEvent } from "react";
import {
  Clock,
  AlertTriangle,
  GripVertical,
  Pencil,
  Trash2,
  Building2,
} from "lucide-react";
import type { KanbanTask, Priority } from "@/app/tasks/page";

interface TaskCardProps {
  task: KanbanTask;
  isDragging: boolean;
  onDragStart: (taskId: string) => void;
  onDragEnd: () => void;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

const priorityConfig: Record<
  Priority,
  { label: string; dot: string; bg: string; text: string; left: string }
> = {
  high: {
    label: "High",
    dot: "bg-rose-400",
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    left: "bg-rose-500",
  },
  medium: {
    label: "Med",
    dot: "bg-amber-400",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    left: "bg-amber-500",
  },
  low: {
    label: "Low",
    dot: "bg-emerald-400",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    left: "bg-emerald-500",
  },
};

const ownerColors: Record<string, string> = {
  Yash: "from-violet-500 to-indigo-600",
  Het: "from-emerald-500 to-teal-600",
  Jeet: "from-amber-500 to-orange-600",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getDeadlineInfo(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil(
    (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diff < 0) return { label: `${Math.abs(diff)}d overdue`, overdue: true };
  if (diff === 0) return { label: "Today", overdue: false };
  if (diff === 1) return { label: "Tomorrow", overdue: false };
  return {
    label: date.toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
    overdue: false,
  };
}

export function TaskCard({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const priority = priorityConfig[task.priority];
  const deadline = getDeadlineInfo(task.deadline);
  const isBlocked = task.status === "blocked";
  const isDone = task.status === "done";
  const isOverdue = deadline.overdue && !isDone;

  const handleDragStart = (e: DragEvent) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", task.id);
    onDragStart(task.id);
  };

  // Card border / background depends on state
  const cardStyle = isDragging
    ? "opacity-40 scale-[0.97] border-zinc-700"
    : isBlocked
      ? "border-rose-500/30 bg-rose-500/[0.04] hover:border-rose-500/50 hover:bg-rose-500/[0.07]"
      : isOverdue
        ? "border-rose-500/25 bg-rose-500/[0.03] hover:border-rose-500/40"
        : isDone
          ? "border-zinc-800/30 bg-zinc-800/20 hover:border-zinc-700/50"
          : "border-zinc-800/40 bg-zinc-800/20 hover:border-zinc-700/50 hover:bg-zinc-800/30";

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      className={`group relative rounded-lg border p-3 cursor-grab active:cursor-grabbing transition-all duration-150 overflow-hidden ${cardStyle}`}
    >
      {/* Priority left-edge stripe */}
      <div
        className={`absolute left-0 top-0 h-full w-[3px] rounded-l-lg ${priority.left}`}
      />

      {/* Drag handle */}
      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="h-3.5 w-3.5 text-zinc-600" />
      </div>

      {/* Blocked warning stripe (top) */}
      {isBlocked && (
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-rose-500/80 to-rose-500/0" />
      )}

      {/* Top row: title + action buttons */}
      <div className="flex items-start justify-between gap-2 pl-3">
        <p
          className={`text-[13px] font-medium leading-snug flex-1 ${
            isDone
              ? "text-zinc-500 line-through"
              : "text-zinc-200"
          }`}
        >
          {isBlocked && (
            <AlertTriangle className="inline h-3 w-3 text-rose-400 mr-1 -mt-0.5" />
          )}
          {task.title}
        </p>

        {/* Edit / Delete — appear on hover */}
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task.id);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-700/60 hover:text-zinc-300"
            title="Edit task"
          >
            <Pencil className="h-3 w-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-rose-500/20 hover:text-rose-400"
            title="Delete task"
          >
            <Trash2 className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Client name */}
      {task.clientName && (
        <div className="flex items-center gap-1.5 pl-3 mt-1.5">
          <Building2 className="h-3 w-3 text-zinc-600 shrink-0" />
          <span className="text-[11px] text-zinc-500 truncate">
            {task.clientName}
          </span>
        </div>
      )}

      {/* Bottom row: meta */}
      <div className="flex items-center justify-between pl-3 mt-2.5">
        <div className="flex items-center gap-2">
          {/* Priority badge */}
          <span
            className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${priority.bg} ${priority.text}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${priority.dot}`} />
            {priority.label}
          </span>

          {/* Deadline */}
          <span
            className={`flex items-center gap-1 text-[11px] ${
              isOverdue ? "text-rose-400 font-medium" : "text-zinc-500"
            }`}
          >
            <Clock className="h-3 w-3" />
            {deadline.label}
          </span>
        </div>

        {/* Owner avatar */}
        <div
          className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[9px] font-bold text-white ring-1 ring-zinc-800 ${
            ownerColors[task.owner] || "from-zinc-500 to-zinc-600"
          }`}
          title={task.owner}
        >
          {getInitials(task.owner)}
        </div>
      </div>
    </div>
  );
}
