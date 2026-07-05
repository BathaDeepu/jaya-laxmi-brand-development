import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth, roleLabel } from "./auth";
import type { Permission } from "./auth";

type NavItem = { to: string; label: string; icon: string; perm: Permission; roles: string[] };

const navItems: NavItem[] = [
  { to: "/app", label: "Overview", icon: "📊", perm: "view_dashboard", roles: ["admin", "staff"] },
  { to: "/app/raw-materials", label: "Inventory & Stock", icon: "📦", perm: "view_raw_materials", roles: ["admin", "staff"] },
  { to: "/app/menu", label: "Product Catalog", icon: "🍽️", perm: "manage_menu", roles: ["admin"] },
  { to: "/app/orders", label: "Order Tracking", icon: "🧾", perm: "manage_orders", roles: ["admin", "staff"] },
  { to: "/app/order", label: "Browse Menu", icon: "🛒", perm: "place_orders", roles: ["customer"] },
  { to: "/app/my-orders", label: "Order History", icon: "🛍️", perm: "view_own_orders", roles: ["customer"] },
  { to: "/app/users", label: "Franchise & Staff", icon: "👥", perm: "manage_users", roles: ["admin"] },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const visible = navItems.filter((n) => n.roles.includes(user.role));

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(!open)} className="grid h-8 w-8 place-items-center rounded-lg bg-gray-100 text-gray-600 lg:hidden">☰</button>
          <Link to="/app" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-xs font-black text-gray-950">JL</span>
            <span className="hidden sm:block leading-tight">
              <span className="block text-sm font-bold text-gray-900">
                {user.role === "customer" ? "Order Online" : "Jaya Laxmi Foods"}
              </span>
              <span className="block text-[10px] font-medium text-gray-400">
                {user.name} · <span className="capitalize text-amber-600">{roleLabel[user.role]}</span>
              </span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/" className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-500 hover:bg-gray-50">
            ← Site
          </Link>
          <button onClick={handleLogout} className="rounded-lg bg-gray-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-gray-800">
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-14 left-0 z-20 w-56 border-r border-gray-200 bg-white p-3 transition-transform lg:static lg:inset-y-0 lg:translate-x-0 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <nav className="space-y-0.5">
            {visible.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/app"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition ${
                    isActive ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                <span>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {open && <div className="fixed inset-0 z-10 bg-black/20 lg:hidden" onClick={() => setOpen(false)} />}

        {/* Content */}
        <main className="flex-1 min-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
