import { useState } from "react";
import { db, type User, type Role } from "../db";
import { useAuth, roleLabel } from "../auth";
import { PageHeader, Card, Button, Badge, Modal, Input, Select } from "../ui";

const blank = { name: "", email: "", password: "", phone: "", role: "staff" as Role };

const roleTone: Record<Role, "warn" | "good" | "info"> = {
  admin: "warn",
  staff: "good",
  customer: "info",
};

export default function Users() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState<User[]>(() => db.listUsers());
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(blank);
  const [filter, setFilter] = useState<"all" | Role>("all");

  const refresh = () => setUsers(db.listUsers());
  const filtered = filter === "all" ? users : users.filter((u) => u.role === filter);

  function openAdd() {
    setEditId(null);
    setForm(blank);
    setModalOpen(true);
  }
  function openEdit(u: User) {
    setEditId(u.id);
    setForm({ name: u.name, email: u.email, password: u.password, phone: u.phone ?? "", role: u.role });
    setModalOpen(true);
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (editId) db.updateUser(editId, form);
    else db.addUser(form);
    refresh();
    setModalOpen(false);
  }
  function remove(u: User) {
    if (u.id === me?.id) return alert("You can't delete your own account.");
    if (confirm(`Remove ${u.name}?`)) {
      db.deleteUser(u.id);
      refresh();
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Franchise & Staff Management"
        subtitle="Manage franchise owners, branch managers, and kitchen staff roles."
        action={<Button variant="soft" onClick={openAdd}>+ Add Staff</Button>}
      />

      <div className="flex flex-wrap gap-2">
        {(["all", "admin", "staff", "customer"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setFilter(r)}
            className={`rounded-full px-4 py-1.5 text-xs font-black capitalize transition ${
              filter === r ? "bg-forest text-cream" : "bg-white border border-ink/15 text-ink/60 hover:bg-ink/5"
            }`}
          >
            {r} {r !== "all" && `(${users.filter((u) => u.role === r).length})`}
          </button>
        ))}
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/10 bg-forest/5 text-xs font-black uppercase tracking-wider text-ink/55">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-black text-ink">
                    {u.name} {u.id === me?.id && <span className="text-[10px] font-black text-chilli">(you)</span>}
                  </td>
                  <td className="px-5 py-3 font-semibold text-ink/70">{u.email}</td>
                  <td className="px-5 py-3 font-semibold text-ink/70">{u.phone ?? "—"}</td>
                  <td className="px-5 py-3"><Badge tone={roleTone[u.role]}>{roleLabel[u.role]}</Badge></td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={() => openEdit(u)}>Edit</Button>
                      <Button size="sm" variant="danger" onClick={() => remove(u)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Edit User" : "Add User"}>
        <form onSubmit={submit} className="space-y-4">
          <Input label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <Input label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
            <Input label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          </div>
          <Select
            label="Role"
            value={form.role}
            onChange={(v) => setForm({ ...form, role: v as Role })}
            options={[
              { value: "admin", label: "Administrator — full access" },
              { value: "staff", label: "Staff — orders & inventory" },
              { value: "customer", label: "Customer — order only" },
            ]}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="soft">{editId ? "Save Changes" : "Add User"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
