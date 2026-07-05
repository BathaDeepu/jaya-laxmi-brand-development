import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db, type MenuItem, type OrderItem } from "../db";
import { useAuth } from "../auth";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function PlaceOrder() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const allMenu = useMemo(() => db.listMenuItems().filter((m) => m.available), []);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [type, setType] = useState<"takeaway" | "dine-in" | "delivery">("takeaway");
  const [note, setNote] = useState("");

  const categories = useMemo(() => ["All", ...Array.from(new Set(allMenu.map((m) => m.category)))], [allMenu]);

  const filteredMenu = allMenu.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || m.category === activeCategory;
    const matchesVeg = !vegOnly || m.veg;
    return matchesSearch && matchesCategory && matchesVeg;
  });

  function addOne(item: MenuItem) {
    setCart((c) => ({ ...c, [item.id]: (c[item.id] || 0) + 1 }));
  }
  function removeOne(itemId: string) {
    setCart((c) => {
      const next = { ...c };
      if (next[itemId] > 1) next[itemId]--;
      else delete next[itemId];
      return next;
    });
  }

  const cartLines: (OrderItem & { id: string })[] = allMenu
    .filter((m) => cart[m.id])
    .map((m) => ({ id: m.id, menuItemId: m.id, name: m.name, price: m.price, qty: cart[m.id] }));

  const totalItems = cartLines.reduce((s, l) => s + l.qty, 0);
  const totalAmount = cartLines.reduce((s, l) => s + l.price * l.qty, 0);

  function handleWhatsApp() {
    if (cartLines.length === 0) return;
    let msg = `*New Order — ${user?.name}*\n`;
    cartLines.forEach((l) => { msg += `${l.qty}× ${l.name} — ${inr(l.price * l.qty)}\n`; });
    msg += `\n*Total: ${inr(totalAmount)}*\nType: ${type}`;
    if (note) msg += `\nNote: ${note}`;
    window.open(`https://wa.me/917794916742?text=${encodeURIComponent(msg)}`, "_blank");
  }

  function placeOrder() {
    if (!user || cartLines.length === 0) return;
    db.addOrder({
      customerId: user.id,
      customerName: user.name,
      items: cartLines.map(({ menuItemId, name, price, qty }) => ({ menuItemId, name, price, qty })),
      total: totalAmount,
      type,
      note,
    });
    setCart({});
    setNote("");
    navigate("/app/my-orders");
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-[calc(100vh-3.5rem)]">
      {/* Left: Menu */}
      <div className="flex-1 p-4 lg:p-6 overflow-y-auto">
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">🍽 Browse Menu</h1>

        {/* Search + Veg Toggle */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="w-full rounded-lg border border-gray-200 bg-white pl-9 pr-4 py-2.5 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
              vegOnly ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span className={`w-3 h-3 rounded-full border-2 ${vegOnly ? "border-green-600 bg-green-600" : "border-gray-400"}`} />
            Veg Only
          </button>
        </div>

        {/* Category Chips */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                activeCategory === cat ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${activeCategory === cat ? "bg-amber-400" : "bg-gray-300"}`} />
              {cat}
            </button>
          ))}
        </div>

        {/* Dish List */}
        <div className="mt-4 rounded-xl border border-gray-200 bg-white divide-y divide-gray-100">
          {filteredMenu.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-400">No dishes found.</div>
          ) : (
            filteredMenu.map((m) => {
              const qty = cart[m.id] || 0;
              return (
                <div key={m.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition">
                  {/* Veg/Non-veg dot */}
                  <span className={`w-4 h-4 rounded-sm border-2 grid place-items-center shrink-0 ${m.veg ? "border-green-600" : "border-red-600"}`}>
                    <span className={`w-2 h-2 rounded-full ${m.veg ? "bg-green-600" : "bg-red-600"}`} />
                  </span>

                  {/* Name + tags */}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 truncate">{m.name}</div>
                    {m.description && <div className="text-[11px] text-gray-400 truncate">{m.description}</div>}
                  </div>

                  {/* Price */}
                  <div className="text-sm font-bold text-amber-600 shrink-0">{inr(m.price)}</div>

                  {/* Add / Qty controls */}
                  {qty > 0 ? (
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => removeOne(m.id)} className="w-7 h-7 grid place-items-center rounded-md bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200">−</button>
                      <span className="w-6 text-center text-sm font-bold text-gray-900">{qty}</span>
                      <button onClick={() => addOne(m)} className="w-7 h-7 grid place-items-center rounded-md bg-gray-900 text-white font-bold text-sm hover:bg-gray-800">+</button>
                    </div>
                  ) : (
                    <button onClick={() => addOne(m)} className="shrink-0 w-7 h-7 grid place-items-center rounded-md border border-amber-400 bg-amber-50 text-amber-600 font-bold text-sm hover:bg-amber-100 transition">+</button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Cart Sidebar */}
      <div className="w-full lg:w-[340px] border-l border-gray-200 bg-white p-4 lg:p-5 lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
        <h2 className="text-base font-bold text-gray-900 flex items-center justify-between">
          🛒 Your Cart
          <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{totalItems} items</span>
        </h2>

        {cartLines.length === 0 ? (
          <div className="mt-10 text-center">
            <div className="text-3xl">🛒</div>
            <div className="mt-2 text-sm font-semibold text-gray-400">Your cart is empty</div>
            <div className="text-xs text-gray-300 mt-1">Tap + on any dish to add it</div>
          </div>
        ) : (
          <>
            <div className="mt-4 space-y-2 max-h-[40vh] overflow-y-auto">
              {cartLines.map((l) => (
                <div key={l.id} className="flex items-center justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 truncate">{l.name}</div>
                    <div className="text-xs text-gray-400">{l.qty} × {inr(l.price)}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-gray-900">{inr(l.price * l.qty)}</span>
                    <button onClick={() => removeOne(l.id)} className="text-gray-400 hover:text-red-500 text-xs">✕</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span className="text-amber-600">{inr(totalAmount)}</span>
              </div>

              <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
                {(["takeaway", "dine-in", "delivery"] as const).map((t) => (
                  <button key={t} onClick={() => setType(t)} className={`flex-1 rounded-md py-1.5 text-xs font-bold capitalize transition ${type === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}>
                    {t}
                  </button>
                ))}
              </div>

              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Special instructions..."
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:border-amber-500 focus:outline-none"
              />

              <button onClick={placeOrder} className="w-full rounded-lg bg-gray-900 py-3 text-sm font-bold text-white hover:bg-gray-800 transition">
                Confirm Order · {inr(totalAmount)}
              </button>
              <button onClick={handleWhatsApp} className="w-full rounded-lg border border-green-200 bg-green-50 py-2.5 text-sm font-bold text-green-700 hover:bg-green-100 transition">
                💬 Send via WhatsApp
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
