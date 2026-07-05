import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "./auth";
import type { Permission } from "./auth";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function RequirePermission({ perm, children }: { perm: Permission; children: ReactNode }) {
  const { can } = useAuth();
  if (!can(perm)) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <div className="text-5xl">🔒</div>
          <h2 className="mt-4 text-2xl font-black text-forest">Access restricted</h2>
          <p className="mt-2 font-medium text-ink/60">You don't have permission to view this page.</p>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
