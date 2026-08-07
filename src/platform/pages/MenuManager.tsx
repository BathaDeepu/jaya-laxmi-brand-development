import { useMemo, useState } from "react";
import { db, type MenuItem } from "../db";
import { useAuth } from "../auth";
import { PageHeader, Button, Badge, Modal, Input, Select, EmptyState } from "../ui";

const blank = { name: "", category: "Biryani & Pulao", price: "0", veg: "true", available: "true", description: "" };

export default function MenuManager() {
  const { can } = useAuth();
  const [items, setItems] = useState<MenuItem[]>(() => db.listMenuItems());
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(blank);

  // Filters
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [vegOnly, setVegOnly] = useState(false);

  const canManage = can("manage_menu");
  const refresh = () => setItems(db.listMenuItems());

  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((m) => m.category)))], [items]);

  const filtered = items.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || m.category === activeCategory;
    const matchVeg = !vegOnly || m.veg;
    return matchSearch && matchCat && matchVeg;
  });

  // Group by category for display
  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    filtered.forEach((m) => {
      const list = map.get(m.category) || [];
      list.push(m);
      map.set(m.category, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  function openAdd() {
    setEditId(null);
    setForm(blank);
    setModalOpen(true);
  }
  function openEdit(m: MenuItem) {
    setEditId(m.id);
    setForm({ name: m.name, category: m.category, price: String(m.price), veg: String(m.veg), available: String(m.available), description: m.description ?? "" });
    setModalOpen(true);
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { name: form.name, category: form.category, price: Number(form.price), veg: form.veg === "true", available: form.available === "true", description: form.description };
    if (editId) db.updateMenuItem(editId, payload);
    else db.addMenuItem(payload);
    refresh();
    setModalOpen(false);
  }
  function remove(id: string) {
    if (confirm("Remove this menu item?")) { db.deleteMenuItem(id); refresh(); }
  }
  function toggle(m: MenuItem) {
    db.updateMenuItem(m.id, { available: !m.available });
    refresh();
  }

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader
        title="Product Catalog"
        subtitle={`${items.length} dishes · ${categories.length - 1} categories`}
        action={canManage && <Button variant="soft" onClick={openAdd}>+ Add Dish</Button>}
      />

      {/* Search + Veg Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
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
      <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        {categories.map((cat) => {
          const count = cat === "All" ? items.length : items.filter((m) => m.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                activeCategory === cat ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${activeCategory === cat ? "bg-amber-400" : "bg-gray-300"}`} />
              {cat} <span className="text-[10px] opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Items grouped by category */}
      {filtered.length === 0 ? (
        <EmptyState icon="🍽️" title="No dishes match your filters" hint="Try changing your search or category filter." />
      ) : (
        grouped.map(([category, categoryItems]) => (
          <div key={category}>
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {category}
              <span className="text-xs text-gray-400">({categoryItems.length})</span>
            </h2>
            <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-100 mb-6">
              {categoryItems.map((m) => (
                <div key={m.id} className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition ${!m.available ? "opacity-50" : ""}`}>
                  {/* Veg/Non-veg dot */}
                  <span className={`w-4 h-4 rounded-sm border-2 grid place-items-center shrink-0 ${m.veg ? "border-green-600" : "border-red-600"}`}>
                    <span className={`w-2 h-2 rounded-full ${m.veg ? "bg-green-600" : "bg-red-600"}`} />
                  </span>

                  {/* Name + description */}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 truncate">{m.name}</div>
                    {m.description && <div className="text-[11px] text-gray-400 truncate">{m.description}</div>}
                  </div>

                  {/* Status badge */}
                  <Badge tone={m.available ? "good" : "bad"}>{m.available ? "Active" : "Disabled"}</Badge>

                  {/* Price */}
                  <div className="text-sm font-bold text-amber-600 shrink-0 w-16 text-right">₹{m.price}</div>

                  {/* Admin actions */}
                  {canManage && (
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => toggle(m)} className="w-7 h-7 grid place-items-center rounded-md bg-gray-100 text-gray-500 text-xs hover:bg-gray-200" title={m.available ? "Disable" : "Enable"}>
                        {m.available ? "⏸" : "▶"}
                      </button>
                      <button onClick={() => openEdit(m)} className="w-7 h-7 grid place-items-center rounded-md bg-gray-100 text-gray-500 text-xs hover:bg-blue-100 hover:text-blue-600" title="Edit">
                        ✏️
                      </button>
                      <button onClick={() => remove(m.id)} className="w-7 h-7 grid place-items-center rounded-md bg-gray-100 text-gray-500 text-xs hover:bg-red-100 hover:text-red-600" title="Delete">
                        🗑
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {/* Add/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Edit Dish" : "Add Dish"}>
        <form onSubmit={submit} className="space-y-4">
          <Input label="Dish Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Category"
              value={form.category}
              onChange={(v) => setForm({ ...form, category: v })}
              options={["Combos", "Biryani & Pulao", "Starters", "South Indian Starters", "Soups", "Indo-Chinese", "Chinese", "Curries", "Main Course", "Breads"].map((c) => ({ value: c, label: c }))}
            />
            <Input label="Price (₹)" type="number" value={form.price} onChange={(v) => setForm({ ...form, price: v })} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Type" value={form.veg} onChange={(v) => setForm({ ...form, veg: v })} options={[{ value: "true", label: "🟢 Veg" }, { value: "false", label: "🔴 Non-Veg" }]} />
            <Select label="Status" value={form.available} onChange={(v) => setForm({ ...form, available: v })} options={[{ value: "true", label: "Available" }, { value: "false", label: "Sold Out" }]} />
          </div>
          <Input label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} placeholder="Optional short description" />
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)} className="flex-1">Cancel</Button>
            <Button variant="soft" type="submit" className="flex-1">{editId ? "Update" : "Add Dish"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
