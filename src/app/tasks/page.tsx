"use client";

import { useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { KanbanColumn } from "@/components/kanban/KanbanColumn";
import { TaskModal } from "@/components/kanban/TaskModal";
import { useTaskStore } from "@/store/task-store";
import type { KanbanTask, Status } from "@/store/task-store";

// Re-export types so existing imports from "@/app/tasks/page" keep working
export type { Priority, Status, KanbanTask } from "@/store/task-store";
export { CLIENT_NAMES } from "@/store/task-store";

const COLUMNS: { key: Status; label: string }[] = [
  { key: "todo", label: "Todo" },
  { key: "doing", label: "Doing" },
  { key: "blocked", label: "Blocked" },
  { key: "done", label: "Done" },
];

export default function TasksPage() {
  const { tasks, addTask, editTask, deleteTask, moveTask } = useTaskStore();
  const [modalMode, setModalMode] = useState<"closed" | "add" | "edit">(
    "closed"
  );
  const [editingTask, setEditingTask] = useState<KanbanTask | null>(null);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  // ── Add ──
  const handleAddTask = useCallback(
    (task: Omit<KanbanTask, "id" | "status">) => {
      addTask(task);
      setModalMode("closed");
    },
    [addTask]
  );

  // ── Edit ──
  const openEdit = useCallback(
    (taskId: string) => {
      const task = tasks.find((t) => t.id === taskId);
      if (!task) return;
      setEditingTask(task);
      setModalMode("edit");
    },
    [tasks]
  );

  const handleEditTask = useCallback(
    (updates: Omit<KanbanTask, "id" | "status">) => {
      if (!editingTask) return;
      editTask(editingTask.id, updates);
      setEditingTask(null);
      setModalMode("closed");
    },
    [editingTask, editTask]
  );

  // ── Delete ──
  const handleDeleteTask = useCallback(
    (taskId: string) => {
      deleteTask(taskId);
    },
    [deleteTask]
  );

  // ── Drag & Drop ──
  const handleDragStart = useCallback((taskId: string) => {
    setDraggedTaskId(taskId);
  }, []);

  const handleDrop = useCallback(
    (targetStatus: Status) => {
      if (!draggedTaskId) return;
      moveTask(draggedTaskId, targetStatus);
      setDraggedTaskId(null);
    },
    [draggedTaskId, moveTask]
  );

  const handleDragEnd = useCallback(() => {
    setDraggedTaskId(null);
  }, []);

  const closeModal = () => {
    setModalMode("closed");
    setEditingTask(null);
  };

  return (
    <div className="h-full flex flex-col max-w-[1600px] mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">
            Task Board
          </h2>
          <p className="text-sm text-zinc-500 mt-0.5">
            {tasks.length} tasks across {COLUMNS.length} columns
          </p>
        </div>
        <button
          onClick={() => setModalMode("add")}
          className="flex h-9 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-500 hover:shadow-violet-500/25 active:scale-[0.97]"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* Kanban columns */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 min-h-0">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.key}
            status={col.key}
            label={col.label}
            tasks={tasks.filter((t) => t.status === col.key)}
            draggedTaskId={draggedTaskId}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            onEdit={openEdit}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>

      {/* Task modal — create or edit */}
      {modalMode !== "closed" && (
        <TaskModal
          mode={modalMode}
          task={editingTask}
          onSubmit={modalMode === "edit" ? handleEditTask : handleAddTask}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
