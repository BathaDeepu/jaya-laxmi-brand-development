import { Link } from "react-router-dom";
import { db } from "../db";
import { useAuth } from "../auth";
import { PageHeader, Card, Button, Badge, EmptyState } from "../ui";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const tone: Record<string, "warn" | "info" | "good" | "bad" | "default"> = {
  pending: "warn",
  preparing: "info",
  ready: "good",
  completed: "good",
  cancelled: "bad",
};

const steps = ["pending", "preparing", "ready", "completed"];

export default function MyOrders() {
  const { user } = useAuth();
  if (!user) return null;
  const orders = db.listOrdersByCustomer(user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Orders"
        subtitle="Track your current and past orders."
        action={<Link to="/app/order"><Button variant="soft">+ New Order</Button></Link>}
      />

      {orders.length === 0 ? (
        <EmptyState icon="🛍️" title="No orders yet" hint="Place your first order to see it here." />
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const stepIndex = steps.indexOf(o.status);
            return (
              <Card key={o.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-ink">Order #{o.id.slice(0, 6).toUpperCase()}</span>
                      <Badge tone={tone[o.status]}>{o.status}</Badge>
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/40">
                      {new Date(o.createdAt).toLocaleString("en-IN")} · {o.type}
                    </div>
                  </div>
                  <div className="text-xl font-black text-forest">{inr(o.total)}</div>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink/70">
                  {o.items.map((it, i) => (
                    <span key={i}>{it.qty}× {it.name}</span>
                  ))}
                </div>

                {/* Progress tracker */}
                {o.status !== "cancelled" && (
                  <div className="mt-5 flex items-center">
                    {steps.map((s, i) => (
                      <div key={s} className="flex flex-1 items-center last:flex-none">
                        <div className="flex flex-col items-center">
                          <div className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black ${
                            i <= stepIndex ? "bg-forest text-cream" : "bg-ink/10 text-ink/40"
                          }`}>
                            {i < stepIndex ? "✓" : i + 1}
                          </div>
                          <span className="mt-1 text-[9px] font-black uppercase tracking-wider text-ink/50 capitalize">{s}</span>
                        </div>
                        {i < steps.length - 1 && (
                          <div className={`mx-1 h-0.5 flex-1 ${i < stepIndex ? "bg-forest" : "bg-ink/10"}`} />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
