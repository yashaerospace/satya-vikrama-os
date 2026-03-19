"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import {
  X,
  User,
  Activity,
  MessageSquare,
  Calendar,
  CreditCard,
} from "lucide-react";
import type {
  Client,
  ClientStatus,
  PaymentStatus,
} from "@/app/clients/page";

interface ClientModalProps {
  mode: "add" | "edit";
  client?: Client | null;
  onSubmit: (data: Omit<Client, "id">) => void;
  onClose: () => void;
}

const STATUSES: { value: ClientStatus; label: string }[] = [
  { value: "lead", label: "Lead" },
  { value: "discussion", label: "Discussion" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

const PAYMENT_STATUSES: { value: PaymentStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "partial", label: "Partial" },
  { value: "paid", label: "Paid" },
  { value: "overdue", label: "Overdue" },
];

export function ClientModal({
  mode,
  client,
  onSubmit,
  onClose,
}: ClientModalProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<ClientStatus>("lead");
  const [nextAction, setNextAction] = useState("");
  const [nextActionDate, setNextActionDate] = useState("");
  const [lastContact, setLastContact] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("pending");

  // Pre-fill when editing
  useEffect(() => {
    if (mode === "edit" && client) {
      setName(client.name);
      setStatus(client.status);
      setNextAction(client.nextAction);
      setNextActionDate(client.nextActionDate);
      setLastContact(client.lastContact);
      setPaymentStatus(client.paymentStatus);
    }
  }, [mode, client]);

  // Escape to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !nextAction.trim() || !nextActionDate || !lastContact)
      return;
    onSubmit({
      name: name.trim(),
      status,
      nextAction: nextAction.trim(),
      nextActionDate,
      lastContact,
      paymentStatus,
    });
  };

  const isValid =
    name.trim().length > 0 &&
    nextAction.trim().length > 0 &&
    nextActionDate.length > 0 &&
    lastContact.length > 0;

  const isEdit = mode === "edit";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-xl border border-zinc-800/60 bg-zinc-900 shadow-2xl shadow-black/40">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800/40 px-5 py-4">
          <h3 className="text-sm font-semibold text-zinc-100">
            {isEdit ? "Edit Client" : "New Client"}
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
          {/* Client Name */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
              <User className="h-3 w-3" />
              Client Name
            </label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Company or client name"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 transition-colors focus:border-zinc-700 focus:bg-zinc-800/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30"
            />
          </div>

          {/* Status + Payment row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <Activity className="h-3 w-3" />
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ClientStatus)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 appearance-none cursor-pointer"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <CreditCard className="h-3 w-3" />
                Payment Status
              </label>
              <select
                value={paymentStatus}
                onChange={(e) =>
                  setPaymentStatus(e.target.value as PaymentStatus)
                }
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 appearance-none cursor-pointer"
              >
                {PAYMENT_STATUSES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Next Action */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
              <MessageSquare className="h-3 w-3" />
              Next Action
            </label>
            <input
              type="text"
              value={nextAction}
              onChange={(e) => setNextAction(e.target.value)}
              placeholder="e.g. Follow up on proposal"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 transition-colors focus:border-zinc-700 focus:bg-zinc-800/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30"
            />
          </div>

          {/* Date row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <Calendar className="h-3 w-3" />
                Next Action Date
              </label>
              <input
                type="date"
                value={nextActionDate}
                onChange={(e) => setNextActionDate(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 [color-scheme:dark]"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-1.5">
                <Calendar className="h-3 w-3" />
                Last Contact
              </label>
              <input
                type="date"
                value={lastContact}
                onChange={(e) => setLastContact(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/40 px-3 py-2.5 text-sm text-zinc-200 transition-colors focus:border-zinc-700 focus:outline-none focus:ring-1 focus:ring-violet-500/30 [color-scheme:dark]"
              />
            </div>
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
              {isEdit ? "Save Changes" : "Add Client"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
