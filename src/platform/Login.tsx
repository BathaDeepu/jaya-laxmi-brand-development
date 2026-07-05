import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "./auth";

const demos = [
  { role: "Admin", email: "admin@jayalaxmi.com", password: "admin123", color: "bg-amber-500 text-gray-950" },
  { role: "Staff", email: "staff@jayalaxmi.com", password: "staff123", color: "bg-emerald-500 text-white" },
  { role: "Customer", email: "customer@jayalaxmi.com", password: "cust123", color: "bg-rose-500 text-white" },
];

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "login") {
      const res = login(form.email, form.password);
      if (!res.ok) return setError(res.error ?? "Login failed");
    } else {
      const res = register(form);
      if (!res.ok) return setError(res.error ?? "Registration failed");
    }
    navigate("/app");
  }

  function quickFill(email: string, password: string) {
    setForm((f) => ({ ...f, email, password }));
    setMode("login");
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-12 px-5 py-10 lg:flex-row lg:gap-20">
        {/* Left: brand + demo accounts */}
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-xl font-black text-gray-950 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">JL</span>
            <span className="leading-tight">
              <span className="block text-xl font-bold tracking-tight text-white">Jaya Laxmi</span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.25em] text-amber-500">Management Console</span>
            </span>
          </Link>
          <h1 className="mt-10 text-4xl font-bold leading-tight tracking-tight text-white">
            Kitchen & Order <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Management</span>
          </h1>
          <p className="mt-4 text-gray-400 leading-7 text-base">
            Sign in to manage raw materials, the live menu and customer orders — with role-based access for admins, staff and customers.
          </p>

          <div className="mt-10">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Quick access demo accounts</div>
            <div className="grid gap-3">
              {demos.map((d) => (
                <button
                  key={d.role}
                  onClick={() => quickFill(d.email, d.password)}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-left transition hover:border-amber-500/50 hover:bg-white/10 group"
                >
                  <span className="flex items-center gap-3">
                    <span className={`rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase shadow-sm ${d.color}`}>{d.role}</span>
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{d.email}</span>
                  </span>
                  <span className="text-xs font-bold text-gray-500 group-hover:text-amber-400 transition-colors">Sign in →</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: form card */}
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-gray-900/50 p-8 backdrop-blur-2xl shadow-2xl shadow-black/50">
          <div className="flex gap-1 rounded-2xl bg-gray-950/80 p-1.5 border border-white/5">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                className={`flex-1 rounded-xl py-2.5 text-sm font-bold capitalize transition-all ${
                  mode === m ? "bg-gray-800 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-8 space-y-5">
            {mode === "register" && (
              <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            )}
            <Field label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            <Field label="Password" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
            {mode === "register" && (
              <Field label="Phone Number (optional)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            )}

            {error && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-400 flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 py-3.5 text-sm font-bold text-gray-950 shadow-lg shadow-amber-500/20 transition hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              {mode === "login" ? "Sign In to Console" : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-500">
            New customers can self-register. Staff & admin accounts are created by an administrator.
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-white/10 bg-gray-950/50 px-4 py-3 text-sm font-medium text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all"
      />
    </label>
  );
}
