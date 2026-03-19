"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ── Types (single source of truth) ──
export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "doing" | "blocked" | "done";

export interface KanbanTask {
  id: string;
  title: string;
  status: Status;
  owner: string;
  priority: Priority;
  deadline: string;
  clientName: string;
}

export const CLIENT_NAMES = [
  "Acme Corp",
  "Globe Industries",
  "NovaTech Solutions",
  "Meridian Partners",
  "Zenith Consulting",
  "Pinnacle Designs",
  "Bright Horizon Media",
  "CloudBridge Systems",
] as const;

// ── Seed data ──
const INITIAL_TASKS: KanbanTask[] = [
  {
    id: "t1",
    title: "Set up CI/CD pipeline",
    status: "todo",
    owner: "Yash",
    priority: "high",
    deadline: "2026-03-21",
    clientName: "Acme Corp",
  },
  {
    id: "t2",
    title: "Design client portal wireframes",
    status: "todo",
    owner: "Het",
    priority: "medium",
    deadline: "2026-03-22",
    clientName: "NovaTech Solutions",
  },
  {
    id: "t3",
    title: "Write API docs for v2 endpoints",
    status: "todo",
    owner: "Jeet",
    priority: "low",
    deadline: "2026-03-25",
    clientName: "CloudBridge Systems",
  },
  {
    id: "t4",
    title: "Integrate Razorpay payments",
    status: "doing",
    owner: "Yash",
    priority: "high",
    deadline: "2026-03-20",
    clientName: "Globe Industries",
  },
  {
    id: "t5",
    title: "Build notification service",
    status: "doing",
    owner: "Het",
    priority: "medium",
    deadline: "2026-03-23",
    clientName: "Pinnacle Designs",
  },
  {
    id: "t6",
    title: "Waiting for client logo assets",
    status: "blocked",
    owner: "Jeet",
    priority: "high",
    deadline: "2026-03-19",
    clientName: "Bright Horizon Media",
  },
  {
    id: "t7",
    title: "DB migration blocked by DevOps",
    status: "blocked",
    owner: "Yash",
    priority: "high",
    deadline: "2026-03-18",
    clientName: "Acme Corp",
  },
  {
    id: "t8",
    title: "Landing page responsive fixes",
    status: "done",
    owner: "Het",
    priority: "low",
    deadline: "2026-03-15",
    clientName: "Meridian Partners",
  },
  {
    id: "t9",
    title: "User auth flow complete",
    status: "done",
    owner: "Yash",
    priority: "high",
    deadline: "2026-03-14",
    clientName: "Zenith Consulting",
  },
];

// ── Context shape ──
interface TaskStore {
  tasks: KanbanTask[];
  addTask: (task: Omit<KanbanTask, "id" | "status">) => void;
  editTask: (id: string, updates: Omit<KanbanTask, "id" | "status">) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: Status) => void;
}

const TaskStoreContext = createContext<TaskStore | null>(null);

// ── Provider ──
export function TaskStoreProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);

  const addTask = useCallback(
    (task: Omit<KanbanTask, "id" | "status">) => {
      const newTask: KanbanTask = {
        ...task,
        id: `t${Date.now()}`,
        status: "todo",
      };
      setTasks((prev) => [newTask, ...prev]);
    },
    []
  );

  const editTask = useCallback(
    (id: string, updates: Omit<KanbanTask, "id" | "status">) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      );
    },
    []
  );

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const moveTask = useCallback((id: string, status: Status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  }, []);

  return (
    <TaskStoreContext.Provider
      value={{ tasks, addTask, editTask, deleteTask, moveTask }}
    >
      {children}
    </TaskStoreContext.Provider>
  );
}

// ── Hook ──
export function useTaskStore() {
  const ctx = useContext(TaskStoreContext);
  if (!ctx) throw new Error("useTaskStore must be used within TaskStoreProvider");
  return ctx;
}
