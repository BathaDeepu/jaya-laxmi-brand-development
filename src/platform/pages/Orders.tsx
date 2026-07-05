import { useState } from "react";
import { db, type Order, type OrderStatus } from "../db";
import { PageHeader, Card, Button, Badge, EmptyState } from "../ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const statuses: OrderStatus[] = ["pending", "preparing", "ready", "completed", "cancelled"];
const flow: Record<OrderStatus, OrderStatus | null> = {
  pending: "preparing",
  preparing: "ready",
  ready: "completed",
  completed: null,
  cancelled: null,
};

const tone: Record<OrderStatus, "warn" | "info" | "good" | "bad" | "default"> = {
  pending: "warn",
  preparing: "info",
  ready: "good",
  completed: "good",
  cancelled: "bad",
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(() => db.listOrders());
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const refresh = () => setOrders(db.listOrders());
  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  function advance(o: Order) {
    const next = flow[o.status];
    if (next) {
      db.updateOrderStatus(o.id, next);
      refresh();
    }
  }
  function cancel(o: Order) {
    db.updateOrderStatus(o.id, "cancelled");
    refresh();
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Live Order Tracking" subtitle="Real-time kitchen queue. Update status from Pending to Completed." />

      <div className="flex flex-wrap gap-2">
        {(["all", ...statuses] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-1.5 text-xs font-black capitalize transition ${
              filter === s ? "bg-forest text-cream" : "bg-white border border-ink/15 text-ink/60 hover:bg-ink/5"
            }`}
          >
            {s} {s !== "all" && `(${orders.filter((o) => o.status === s).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="🧾" title="No orders here" hint="Orders will appear as customers place them." />
      ) : (
        <div className="space-y-4">
          {filtered.map((o) => (
            <Card key={o.id}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-black text-ink">{o.customerName}</h3>
                    <Badge tone={tone[o.status]}>{o.status}</Badge>
                    <Badge tone="info">{o.type}</Badge>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink/70">
                    {o.items.map((it, i) => (
                      <span key={i}>{it.qty}× {it.name}</span>
                    ))}
                  </div>
                  {o.note && <div className="mt-1 text-xs font-semibold italic text-ink/50">Note: {o.note}</div>}
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-ink/40">
                    {new Date(o.createdAt).toLocaleString("en-IN")}
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <div className="text-xl font-black text-forest">{inr(o.total)}</div>
                  <div className="flex gap-2">
                    {flow[o.status] && (
                      <Button size="sm" variant="soft" onClick={() => advance(o)}>
                        Mark {flow[o.status]} →
                      </Button>
                    )}
                    {o.status !== "completed" && o.status !== "cancelled" && (
                      <Button size="sm" variant="danger" onClick={() => cancel(o)}>Cancel</Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
