"use client";

import { useState } from "react";
import type { DragEvent } from "react";
import type { KanbanTask, Status } from "@/app/tasks/page";
import { TaskCard } from "@/components/kanban/TaskCard";

interface KanbanColumnProps {
  status: Status;
  label: string;
  tasks: KanbanTask[];
  draggedTaskId: string | null;
  onDragStart: (taskId: string) => void;
  onDrop: (status: Status) => void;
  onDragEnd: () => void;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

const columnAccent: Record<
  Status,
  { dot: string; count: string; dropRing: string }
> = {
  todo: {
    dot: "bg-zinc-400",
    count: "text-zinc-400 bg-zinc-400/10",
    dropRing: "ring-zinc-400/40",
  },
  doing: {
    dot: "bg-blue-400",
    count: "text-blue-400 bg-blue-400/10",
    dropRing: "ring-blue-400/40",
  },
  blocked: {
    dot: "bg-rose-400",
    count: "text-rose-400 bg-rose-400/10",
    dropRing: "ring-rose-400/40",
  },
  done: {
    dot: "bg-emerald-400",
    count: "text-emerald-400 bg-emerald-400/10",
    dropRing: "ring-emerald-400/40",
  },
};

export function KanbanColumn({
  status,
  label,
  tasks,
  draggedTaskId,
  onDragStart,
  onDrop,
  onDragEnd,
  onEdit,
  onDelete,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const accent = columnAccent[status];

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(status);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col rounded-xl border bg-zinc-900/30 transition-all duration-200 ${
        isDragOver
          ? `border-transparent ring-2 ${accent.dropRing} bg-zinc-900/50`
          : "border-zinc-800/50"
      }`}
    >
      {/* Column header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-zinc-800/40">
        <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
        <span className="text-[13px] font-semibold text-zinc-200 uppercase tracking-wide">
          {label}
        </span>
        <span
          className={`ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-md px-1.5 text-[11px] font-semibold tabular-nums ${accent.count}`}
        >
          {tasks.length}
        </span>
      </div>

      {/* Cards area */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-[200px]">
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-24 rounded-lg border border-dashed border-zinc-800/50 text-xs text-zinc-600">
            {isDragOver ? "Drop here" : "No tasks"}
          </div>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isDragging={draggedTaskId === task.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
