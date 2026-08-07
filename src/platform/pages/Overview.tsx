import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import { db } from "../db";
import { PageHeader, StatCard, Card, Badge, Button } from "../ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function Overview() {
  const { user, can } = useAuth();
  const data = useMemo(() => {
    const orders = db.listOrders();
    const materials = db.listRawMaterials();
    const menu = db.listMenuItems();
    const users = db.listUsers();
    const lowStock = materials.filter((m) => m.quantity <= m.reorderLevel);
    const revenue = orders.filter((o) => o.status === "completed").reduce((s, o) => s + o.total, 0);
    const pending = orders.filter((o) => o.status === "pending" || o.status === "preparing");
    return { orders, materials, menu, users, lowStock, revenue, pending };
  }, []);

  if (!user) return null;

  // Customer dashboard
  if (user.role === "customer") {
    const myOrders = db.listOrdersByCustomer(user.id);
    const active = myOrders.filter((o) => !["completed", "cancelled"].includes(o.status));
    return (
      <div className="space-y-6">
        <PageHeader title={`Welcome, ${user.name.split(" ")[0]}! 👋`} subtitle="Hungry? Browse the menu and place your order." />
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="My Orders" value={myOrders.length} />
          <StatCard label="Active Orders" value={active.length} tone={active.length ? "warn" : "default"} />
          <StatCard label="Menu Items" value={db.listMenuItems().filter((m) => m.available).length} hint="available now" />
        </div>
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-forest">Ready to eat?</h3>
            <Link to="/app/order"><Button variant="soft">Place an Order →</Button></Link>
          </div>
          <p className="mt-2 text-sm font-medium text-ink/60">
            Pick from biryanis, curries, starters and Indo-Chinese — all cooked fresh to order.
          </p>
        </Card>
      </div>
    );
  }

  // Admin / Staff dashboard
  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}!`}
        subtitle="Here's what's happening at the kitchen today."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Orders" value={data.pending.length} tone={data.pending.length ? "warn" : "good"} hint="pending + preparing" />
        <StatCard label="Total Orders" value={data.orders.length} />
        {can("manage_users") && <StatCard label="Revenue (completed)" value={inr(data.revenue)} tone="good" />}
        <StatCard
          label="Low Stock Items"
          value={data.lowStock.length}
          tone={data.lowStock.length ? "bad" : "good"}
          hint={data.lowStock.length ? "needs reorder" : "all stocked"}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent orders */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-forest">Recent Orders</h3>
            <Link to="/app/orders" className="text-xs font-black text-chilli">View all →</Link>
          </div>
          <div className="mt-4 space-y-3">
            {data.orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between border-b border-ink/5 pb-3 last:border-0">
                <div>
                  <div className="text-sm font-black text-ink">{o.customerName}</div>
                  <div className="text-xs font-semibold text-ink/50">
                    {o.items.reduce((s, i) => s + i.qty, 0)} items · {o.type}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-forest">{inr(o.total)}</div>
                  <OrderBadge status={o.status} />
                </div>
              </div>
            ))}
            {data.orders.length === 0 && <p className="text-sm font-medium text-ink/50">No orders yet.</p>}
          </div>
        </Card>

        {/* Low stock */}
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-forest">Stock Alerts</h3>
            <Link to="/app/raw-materials" className="text-xs font-black text-chilli">Manage →</Link>
          </div>
          <div className="mt-4 space-y-3">
            {data.lowStock.map((m) => (
              <div key={m.id} className="flex items-center justify-between border-b border-ink/5 pb-3 last:border-0">
                <div>
                  <div className="text-sm font-black text-ink">{m.name}</div>
                  <div className="text-xs font-semibold text-ink/50">{m.supplier}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-chilli">{m.quantity} {m.unit}</div>
                  <Badge tone="bad">Reorder ≤ {m.reorderLevel}</Badge>
                </div>
              </div>
            ))}
            {data.lowStock.length === 0 && (
              <p className="text-sm font-medium text-ink/50">All materials are above reorder level. 🎉</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

function OrderBadge({ status }: { status: string }) {
  const map: Record<string, "good" | "warn" | "info" | "bad" | "default"> = {
    pending: "warn",
    preparing: "info",
    ready: "good",
    completed: "good",
    cancelled: "bad",
  };
  return <Badge tone={map[status] ?? "default"}>{status}</Badge>;
}
