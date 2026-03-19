"use client";

import { useMemo } from "react";
import { StatsRow } from "@/components/StatsRow";
import { TodayTasks } from "@/components/TodayTasks";
import { BlockedTasks } from "@/components/BlockedTasks";
import { FollowUps } from "@/components/FollowUps";
import { FinanceSummary } from "@/components/FinanceSummary";
import { useTaskStore } from "@/store/task-store";

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function Home() {
  const { tasks } = useTaskStore();
  const today = getTodayStr();

  const todayTasks = useMemo(
    () => tasks.filter((t) => t.deadline === today),
    [tasks, today]
  );

  const blockedTasks = useMemo(
    () => tasks.filter((t) => t.status === "blocked"),
    [tasks]
  );

  const completedTasks = useMemo(
    () => tasks.filter((t) => t.status === "done"),
    [tasks]
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Greeting */}
      <div>
        <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">
          Good morning, Yash
        </h2>
        <p className="text-sm text-zinc-500 mt-0.5">
          Here&apos;s what needs your attention today.
        </p>
      </div>

      {/* Stats row — driven by real task data */}
      <StatsRow
        totalTasks={tasks.length}
        completedTasks={completedTasks.length}
        blockedTasks={blockedTasks.length}
        todayTasks={todayTasks.length}
      />

      {/* Main grid: 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <TodayTasks tasks={todayTasks} />
          <FollowUps />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <BlockedTasks tasks={blockedTasks} />
          <FinanceSummary />
        </div>
      </div>
    </div>
  );
}
