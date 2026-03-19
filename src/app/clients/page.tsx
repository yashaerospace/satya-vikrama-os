"use client";

import { useState, useCallback } from "react";
import { Plus, Users } from "lucide-react";
import { ClientsTable } from "@/components/clients/ClientsTable";
import { ClientModal } from "@/components/clients/ClientModal";

export type ClientStatus = "lead" | "discussion" | "active" | "completed";
export type PaymentStatus = "paid" | "partial" | "pending" | "overdue";

export interface Client {
  id: string;
  name: string;
  status: ClientStatus;
  nextAction: string;
  nextActionDate: string;
  lastContact: string;
  paymentStatus: PaymentStatus;
}

const INITIAL_CLIENTS: Client[] = [
  {
    id: "c1",
    name: "Acme Corp",
    status: "active",
    nextAction: "Send revised proposal",
    nextActionDate: "2026-03-19",
    lastContact: "2026-03-18",
    paymentStatus: "paid",
  },
  {
    id: "c2",
    name: "Globe Industries",
    status: "active",
    nextAction: "Follow up on invoice #1042",
    nextActionDate: "2026-03-17",
    lastContact: "2026-03-15",
    paymentStatus: "overdue",
  },
  {
    id: "c3",
    name: "NovaTech Solutions",
    status: "discussion",
    nextAction: "Schedule discovery call",
    nextActionDate: "2026-03-20",
    lastContact: "2026-03-16",
    paymentStatus: "pending",
  },
  {
    id: "c4",
    name: "Meridian Partners",
    status: "lead",
    nextAction: "Send intro email",
    nextActionDate: "2026-03-19",
    lastContact: "2026-03-12",
    paymentStatus: "pending",
  },
  {
    id: "c5",
    name: "Zenith Consulting",
    status: "completed",
    nextAction: "Request testimonial",
    nextActionDate: "2026-03-25",
    lastContact: "2026-03-10",
    paymentStatus: "paid",
  },
  {
    id: "c6",
    name: "Pinnacle Designs",
    status: "active",
    nextAction: "Review deliverables",
    nextActionDate: "2026-03-19",
    lastContact: "2026-03-18",
    paymentStatus: "partial",
  },
  {
    id: "c7",
    name: "Bright Horizon Media",
    status: "discussion",
    nextAction: "Share case studies",
    nextActionDate: "2026-03-21",
    lastContact: "2026-03-14",
    paymentStatus: "pending",
  },
  {
    id: "c8",
    name: "CloudBridge Systems",
    status: "lead",
    nextAction: "Cold outreach follow-up",
    nextActionDate: "2026-03-18",
    lastContact: "2026-03-08",
    paymentStatus: "pending",
  },
];

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [modalMode, setModalMode] = useState<"closed" | "add" | "edit">("closed");
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // ── Add ──
  const handleAdd = useCallback(
    (data: Omit<Client, "id">) => {
      setClients((prev) => [{ ...data, id: `c${Date.now()}` }, ...prev]);
      setModalMode("closed");
    },
    []
  );

  // ── Edit ──
  const openEdit = useCallback(
    (id: string) => {
      const client = clients.find((c) => c.id === id);
      if (!client) return;
      setEditingClient(client);
      setModalMode("edit");
    },
    [clients]
  );

  const handleEdit = useCallback(
    (data: Omit<Client, "id">) => {
      if (!editingClient) return;
      setClients((prev) =>
        prev.map((c) => (c.id === editingClient.id ? { ...c, ...data } : c))
      );
      setEditingClient(null);
      setModalMode("closed");
    },
    [editingClient]
  );

  // ── Delete ──
  const handleDelete = useCallback((id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const closeModal = () => {
    setModalMode("closed");
    setEditingClient(null);
  };

  // Summary counts
  const counts = {
    total: clients.length,
    active: clients.filter((c) => c.status === "active").length,
    leads: clients.filter((c) => c.status === "lead").length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">
            Clients
          </h2>
          <p className="text-sm text-zinc-500 mt-0.5">
            {counts.total} total · {counts.active} active · {counts.leads} leads
          </p>
        </div>
        <button
          onClick={() => setModalMode("add")}
          className="flex h-9 items-center gap-2 rounded-lg bg-violet-600 px-4 text-sm font-medium text-white shadow-lg shadow-violet-600/20 transition-all hover:bg-violet-500 hover:shadow-violet-500/25 active:scale-[0.97]"
        >
          <Plus className="h-4 w-4" />
          Add Client
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {(
          [
            { label: "Leads", value: clients.filter((c) => c.status === "lead").length, color: "text-blue-400 bg-blue-500/10" },
            { label: "Discussion", value: clients.filter((c) => c.status === "discussion").length, color: "text-amber-400 bg-amber-500/10" },
            { label: "Active", value: clients.filter((c) => c.status === "active").length, color: "text-emerald-400 bg-emerald-500/10" },
            { label: "Completed", value: clients.filter((c) => c.status === "completed").length, color: "text-zinc-400 bg-zinc-500/10" },
          ] as const
        ).map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4"
          >
            <p className="text-2xl font-bold text-zinc-100 tabular-nums">
              {stat.value}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${stat.color.split(" ")[0]}`}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Table */}
      <ClientsTable
        clients={clients}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {/* Modal */}
      {modalMode !== "closed" && (
        <ClientModal
          mode={modalMode}
          client={editingClient}
          onSubmit={modalMode === "edit" ? handleEdit : handleAdd}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
