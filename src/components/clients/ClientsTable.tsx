"use client";

import {
  Pencil,
  Trash2,
  AlertCircle,
  ArrowUpDown,
} from "lucide-react";
import type { Client, ClientStatus, PaymentStatus } from "@/app/clients/page";

interface ClientsTableProps {
  clients: Client[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

// ── Status badge styles ──
const statusConfig: Record<
  ClientStatus,
  { label: string; dot: string; bg: string; text: string }
> = {
  lead: {
    label: "Lead",
    dot: "bg-blue-400",
    bg: "bg-blue-500/10",
    text: "text-blue-400",
  },
  discussion: {
    label: "Discussion",
    dot: "bg-amber-400",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
  },
  active: {
    label: "Active",
    dot: "bg-emerald-400",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
  },
  completed: {
    label: "Completed",
    dot: "bg-zinc-400",
    bg: "bg-zinc-500/10",
    text: "text-zinc-400",
  },
};

// ── Payment badge styles ──
const paymentConfig: Record<
  PaymentStatus,
  { label: string; bg: string; text: string }
> = {
  paid: { label: "Paid", bg: "bg-emerald-500/10", text: "text-emerald-400" },
  partial: { label: "Partial", bg: "bg-amber-500/10", text: "text-amber-400" },
  pending: { label: "Pending", bg: "bg-zinc-500/10", text: "text-zinc-400" },
  overdue: { label: "Overdue", bg: "bg-rose-500/10", text: "text-rose-400" },
};

// ── Date helpers ──
function isToday(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const t = new Date();
  return (
    d.getFullYear() === t.getFullYear() &&
    d.getMonth() === t.getMonth() &&
    d.getDate() === t.getDate()
  );
}

function isPast(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return d.getTime() < t.getTime();
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function relativeDateLabel(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  const diff = Math.round((t.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 7) return `${diff}d ago`;
  return formatDate(dateStr);
}

// ── Column headers ──
const COLUMNS = [
  { key: "name", label: "Client Name" },
  { key: "status", label: "Status" },
  { key: "nextAction", label: "Next Action" },
  { key: "lastContact", label: "Last Contact" },
  { key: "paymentStatus", label: "Payment" },
  { key: "actions", label: "" },
] as const;

export function ClientsTable({ clients, onEdit, onDelete }: ClientsTableProps) {
  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* Head */}
          <thead>
            <tr className="border-b border-zinc-800/40">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-zinc-800/30">
            {clients.map((client) => {
              const status = statusConfig[client.status];
              const payment = paymentConfig[client.paymentStatus];
              const actionDueToday = isToday(client.nextActionDate);
              const actionOverdue = isPast(client.nextActionDate);

              return (
                <tr
                  key={client.id}
                  className="group transition-colors hover:bg-zinc-800/30"
                >
                  {/* Name */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-800/60 text-xs font-bold text-zinc-300">
                        {client.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-zinc-200 whitespace-nowrap">
                        {client.name}
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.bg} ${status.text}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                      />
                      {status.label}
                    </span>
                  </td>

                  {/* Next Action */}
                  <td className="px-4 py-3 max-w-[260px]">
                    <div className="flex items-start gap-2">
                      {(actionDueToday || actionOverdue) && (
                        <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-400" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`text-sm truncate ${
                            actionDueToday || actionOverdue
                              ? "text-rose-400 font-medium"
                              : "text-zinc-300"
                          }`}
                        >
                          {client.nextAction}
                        </p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            actionDueToday
                              ? "text-rose-400/70 font-medium"
                              : actionOverdue
                                ? "text-rose-400/70 font-medium"
                                : "text-zinc-600"
                          }`}
                        >
                          {actionDueToday
                            ? "Due today"
                            : actionOverdue
                              ? `Overdue · ${formatDate(client.nextActionDate)}`
                              : formatDate(client.nextActionDate)}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Last Contact */}
                  <td className="px-4 py-3">
                    <span className="text-sm text-zinc-400 whitespace-nowrap">
                      {relativeDateLabel(client.lastContact)}
                    </span>
                  </td>

                  {/* Payment Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${payment.bg} ${payment.text}`}
                    >
                      {payment.label}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEdit(client.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-700/60 hover:text-zinc-300"
                        title="Edit client"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(client.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-rose-500/20 hover:text-rose-400"
                        title="Delete client"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Empty state */}
        {clients.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800/60 mb-3">
              <ArrowUpDown className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium">No clients yet</p>
            <p className="text-xs mt-1">Add your first client to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
