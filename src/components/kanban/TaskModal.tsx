"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { X, Calendar, User, Flag, Type, Building2 } from "lucide-react";
import type { KanbanTask, Priority } from "@/app/tasks/page";
import { CLIENT_NAMES } from "@/app/tasks/page";

interface TaskModalProps {
  mode: "add" | "edit";
  task?: KanbanTask | null;
  onSubmit: (data: Omit<KanbanTask, "id" | "status">) => void;
  onClose: () => void;
}

const OWNERS = ["Yash", "Het", "Jeet"];
const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export function TaskModal({ mode, task, onSubmit, onClose }: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState(OWNERS[0]);
  const [priority, setPriority] = useState<Priority>("medium");
  const [deadline, setDeadline] = useState("");
  const [clientName, setClientName] = useState(CLIENT_NAMES[0] as string);

  // Pre-fill fields when editing
  useEffect(() => {
    if (mode === "edit" && task) {
      setTitle(task.title);
      setOwner(task.owner);
      setPriority(task.priority);
      setDeadline(task.deadline);
      setClientName(task.clientName || CLIENT_NAMES[0]);
    }
  }, [mode, task]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !deadline) return;
    onSubmit({ title: title.trim(), owner, priority, deadline, clientName });
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const isValid = title.trim().length > 0 && deadline.length > 0;
  const isEdit = mode === "edit";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-xl border border-zinc-800/60 bg-zinc-900 shadow-2xl shadow-black/40">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800/40 px-5 py-4">
          <h3 className="text-sm font-semibold text-zinc-100">
            {isEdit ? "Edit Task" : "New Task"}
          </h3>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          {/* Title */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
              <Type className="h-3 w-3" />
              Title
            </label>
            <input
              autoFocus
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 transition-colors focus:border-zinc-700 focus:bg-zinc-800/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30"
            />
          </div>

          {/* Client */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
              <Building2 className="h-3 w-3" />
              Client
            </label>
            <select
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 appearance-none cursor-pointer"
            >
              {CLIENT_NAMES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Owner + Priority row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Owner */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <User className="h-3 w-3" />
                Owner
              </label>
              <select
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 appearance-none cursor-pointer"
              >
                {OWNERS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <Flag className="h-3 w-3" />
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 appearance-none cursor-pointer"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
              <Calendar className="h-3 w-3" />
              Deadline
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 [color-scheme:dark]"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-violet-600 active:scale-[0.97]"
            >
              {isEdit ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
