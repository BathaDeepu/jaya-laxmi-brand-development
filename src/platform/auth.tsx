import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { db, type Role, type User } from "./db";

// ── Permission matrix ─────────────────────────────────────────────────────
// Define what each role can do. The UI uses `can()` to show/hide features.
// (In production, the SAME rules must also be enforced in the backend / RLS.)
export type Permission =
  | "view_dashboard"
  | "manage_raw_materials"
  | "view_raw_materials"
  | "manage_menu"
  | "view_menu"
  | "manage_orders"
  | "place_orders"
  | "view_own_orders"
  | "manage_users";

const matrix: Record<Role, Permission[]> = {
  admin: [
    "view_dashboard",
    "manage_raw_materials",
    "view_raw_materials",
    "manage_menu",
    "view_menu",
    "manage_orders",
    "place_orders",
    "view_own_orders",
    "manage_users",
  ],
  staff: [
    "view_dashboard",
    "view_raw_materials",
    "manage_raw_materials",
    "view_menu",
    "manage_orders",
  ],
  customer: ["view_menu", "place_orders", "view_own_orders"],
};

type SessionUser = Omit<User, "password">;

type AuthCtx = {
  user: SessionUser | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (input: { name: string; email: string; password: string; phone?: string }) => { ok: boolean; error?: string };
  logout: () => void;
  can: (perm: Permission) => boolean;
};

const Ctx = createContext<AuthCtx | null>(null);
const SESSION_KEY = "jl_foods_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }
  }, []);

  const value = useMemo<AuthCtx>(() => {
    function persist(u: SessionUser | null) {
      setUser(u);
      if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      else localStorage.removeItem(SESSION_KEY);
    }

    return {
      user,
      login(email, password) {
        const found = db.login(email, password);
        if (!found) return { ok: false, error: "Invalid email or password." };
        const { password: _pw, ...safe } = found;
        void _pw;
        persist(safe);
        return { ok: true };
      },
      register(input) {
        const result = db.registerCustomer(input);
        if ("error" in result) return { ok: false, error: result.error };
        const { password: _pw, ...safe } = result;
        void _pw;
        persist(safe);
        return { ok: true };
      },
      logout() {
        persist(null);
      },
      can(perm) {
        if (!user) return false;
        return matrix[user.role].includes(perm);
      },
    };
  }, [user]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const roleLabel: Record<Role, string> = {
  admin: "Administrator",
  staff: "Staff",
  customer: "Customer",
};
