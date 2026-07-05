import { useState } from "react";
import { db, type RawMaterial } from "../db";
import { useAuth } from "../auth";
import { PageHeader, Card, Button, Badge, Modal, Input, Select, EmptyState } from "../ui";

const categories = ["Grains", "Meat", "Seafood", "Dairy", "Vegetables", "Spices", "Other"];
const units = ["kg", "L", "pcs", "g", "ml"];

const blank = {
  name: "",
  category: "Grains",
  quantity: "0",
  unit: "kg",
  reorderLevel: "0",
  supplier: "",
  costPerUnit: "0",
};

export default function RawMaterials() {
  const { can } = useAuth();
  const [items, setItems] = useState<RawMaterial[]>(() => db.listRawMaterials());
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(blank);
  const [search, setSearch] = useState("");

  const canManage = can("manage_raw_materials");
  const refresh = () => setItems(db.listRawMaterials());

  const filtered = items.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setEditId(null);
    setForm(blank);
    setModalOpen(true);
  }

  function openEdit(m: RawMaterial) {
    setEditId(m.id);
    setForm({
      name: m.name,
      category: m.category,
      quantity: String(m.quantity),
      unit: m.unit,
      reorderLevel: String(m.reorderLevel),
      supplier: m.supplier,
      costPerUnit: String(m.costPerUnit),
    });
    setModalOpen(true);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      name: form.name,
      category: form.category,
      quantity: Number(form.quantity),
      unit: form.unit,
      reorderLevel: Number(form.reorderLevel),
      supplier: form.supplier,
      costPerUnit: Number(form.costPerUnit),
    };
    if (editId) db.updateRawMaterial(editId, payload);
    else db.addRawMaterial(payload);
    refresh();
    setModalOpen(false);
  }

  function remove(id: string) {
    if (confirm("Delete this material?")) {
      db.deleteRawMaterial(id);
      refresh();
    }
  }

  function adjust(m: RawMaterial, delta: number) {
    db.updateRawMaterial(m.id, { quantity: Math.max(0, m.quantity + delta) });
    refresh();
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Raw Materials"
        subtitle="Track inventory, stock levels and suppliers."
        action={canManage && <Button variant="soft" onClick={openAdd}>+ Add Material</Button>}
      />

      <Card className="!p-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search materials or categories..."
          className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm font-semibold focus:border-forest focus:outline-none"
        />
      </Card>

      {filtered.length === 0 ? (
        <EmptyState icon="📦" title="No materials found" hint="Add your first raw material to start tracking inventory." />
      ) : (
        <Card className="!p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-ink/10 bg-forest/5 text-xs font-black uppercase tracking-wider text-ink/55">
                <tr>
                  <th className="px-5 py-3">Material</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Stock</th>
                  <th className="px-5 py-3">Supplier</th>
                  <th className="px-5 py-3">Cost/Unit</th>
                  {canManage && <th className="px-5 py-3 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => {
                  const low = m.quantity <= m.reorderLevel;
                  return (
                    <tr key={m.id} className="border-b border-ink/5 last:border-0">
                      <td className="px-5 py-3 font-black text-ink">{m.name}</td>
                      <td className="px-5 py-3"><Badge tone="info">{m.category}</Badge></td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          {canManage && (
                            <button onClick={() => adjust(m, -1)} className="grid h-6 w-6 place-items-center rounded-full bg-ink/10 font-black text-ink hover:bg-ink/20">−</button>
                          )}
                          <span className={`font-black ${low ? "text-chilli" : "text-forest"}`}>
                            {m.quantity} {m.unit}
                          </span>
                          {canManage && (
                            <button onClick={() => adjust(m, 1)} className="grid h-6 w-6 place-items-center rounded-full bg-ink/10 font-black text-ink hover:bg-ink/20">+</button>
                          )}
                          {low && <Badge tone="bad">Low</Badge>}
                        </div>
                      </td>
                      <td className="px-5 py-3 font-semibold text-ink/70">{m.supplier}</td>
                      <td className="px-5 py-3 font-black text-forest">₹{m.costPerUnit}</td>
                      {canManage && (
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="ghost" onClick={() => openEdit(m)}>Edit</Button>
                            <Button size="sm" variant="danger" onClick={() => remove(m.id)}>Delete</Button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Edit Material" : "Add Material"}>
        <form onSubmit={submit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} options={categories.map((c) => ({ value: c, label: c }))} />
            <Input label="Supplier" value={form.supplier} onChange={(v) => setForm({ ...form, supplier: v })} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input label="Quantity" type="number" value={form.quantity} onChange={(v) => setForm({ ...form, quantity: v })} required />
            <Select label="Unit" value={form.unit} onChange={(v) => setForm({ ...form, unit: v })} options={units.map((u) => ({ value: u, label: u }))} />
            <Input label="Reorder ≤" type="number" value={form.reorderLevel} onChange={(v) => setForm({ ...form, reorderLevel: v })} />
          </div>
          <Input label="Cost per unit (₹)" type="number" value={form.costPerUnit} onChange={(v) => setForm({ ...form, costPerUnit: v })} />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="soft">{editId ? "Save Changes" : "Add Material"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
