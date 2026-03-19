import {
  TrendingUp,
  TrendingDown,
  ArrowRight,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface FinanceMetric {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

const metrics: FinanceMetric[] = [
  { label: "Revenue (MTD)", value: "₹18,42,000", change: "+12.5%", trend: "up" },
  { label: "Outstanding", value: "₹4,15,000", change: "+3.2%", trend: "up" },
  { label: "Expenses (MTD)", value: "₹6,78,500", change: "-8.1%", trend: "down" },
  { label: "Net Profit", value: "₹11,63,500", change: "+18.3%", trend: "up" },
];

interface RecentTransaction {
  id: string;
  description: string;
  amount: string;
  type: "income" | "expense";
  date: string;
}

const recentTransactions: RecentTransaction[] = [
  {
    id: "1",
    description: "Acme Corp — Project Alpha",
    amount: "₹3,50,000",
    type: "income",
    date: "Today",
  },
  {
    id: "2",
    description: "AWS Infrastructure",
    amount: "₹42,300",
    type: "expense",
    date: "Yesterday",
  },
  {
    id: "3",
    description: "Globe Inc. — Retainer",
    amount: "₹1,25,000",
    type: "income",
    date: "Mar 17",
  },
];

export function FinanceSummary() {
  return (
    <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
            <IndianRupee className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Finance Summary
            </h3>
            <p className="text-xs text-zinc-500">March 2026</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors">
          View all <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-zinc-800/40 bg-zinc-800/20 p-3"
          >
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mb-1">
              {metric.label}
            </p>
            <p className="text-lg font-semibold text-zinc-100 tabular-nums">
              {metric.value}
            </p>
            <div className="flex items-center gap-1 mt-1">
              {metric.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-emerald-400" />
              ) : (
                <TrendingDown className="h-3 w-3 text-emerald-400" />
              )}
              <span className="text-xs font-medium text-emerald-400">
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent transactions */}
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 mb-2.5">
          Recent Transactions
        </p>
        <div className="space-y-1">
          {recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-zinc-800/50"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-md ${
                    tx.type === "income"
                      ? "bg-emerald-500/10"
                      : "bg-rose-500/10"
                  }`}
                >
                  {tx.type === "income" ? (
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 text-rose-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-zinc-200">{tx.description}</p>
                  <p className="text-xs text-zinc-500">{tx.date}</p>
                </div>
              </div>
              <span
                className={`text-sm font-medium tabular-nums ${
                  tx.type === "income" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {tx.type === "income" ? "+" : "-"}
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
