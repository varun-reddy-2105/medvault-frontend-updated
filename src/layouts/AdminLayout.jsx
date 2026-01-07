import { Outlet } from "react-router-dom";
import BaseDashboardLayout from "../components/ui/BaseDashboardLayout";
import AdminSidebar from "../components/sidebars/AdminSidebar";

export default function AdminLayout() {
  return (
    <BaseDashboardLayout sidebar={<AdminSidebar />}>
      <Outlet />
    </BaseDashboardLayout>
  );
}
