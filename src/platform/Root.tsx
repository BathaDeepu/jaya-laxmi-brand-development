import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth";
import { RequireAuth, RequirePermission } from "./ProtectedRoute";
import MarketingSite from "../App";
import Login from "./Login";
import DashboardLayout from "./DashboardLayout";
import Overview from "./pages/Overview";
import RawMaterials from "./pages/RawMaterials";
import MenuManager from "./pages/MenuManager";
import Orders from "./pages/Orders";
import PlaceOrder from "./pages/PlaceOrder";
import MyOrders from "./pages/MyOrders";
import Users from "./pages/Users";

export default function Root() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public marketing site */}
          <Route path="/" element={<MarketingSite />} />
          <Route path="/login" element={<Login />} />

          {/* Authenticated app */}
          <Route
            path="/app"
            element={
              <RequireAuth>
                <DashboardLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Overview />} />
            <Route
              path="raw-materials"
              element={<RequirePermission perm="view_raw_materials"><RawMaterials /></RequirePermission>}
            />
            <Route
              path="menu"
              element={<RequirePermission perm="view_menu"><MenuManager /></RequirePermission>}
            />
            <Route
              path="orders"
              element={<RequirePermission perm="manage_orders"><Orders /></RequirePermission>}
            />
            <Route
              path="order"
              element={<RequirePermission perm="place_orders"><PlaceOrder /></RequirePermission>}
            />
            <Route
              path="my-orders"
              element={<RequirePermission perm="view_own_orders"><MyOrders /></RequirePermission>}
            />
            <Route
              path="users"
              element={<RequirePermission perm="manage_users"><Users /></RequirePermission>}
            />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}
