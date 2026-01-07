import { Outlet } from "react-router-dom";
import BaseDashboardLayout from "../components/ui/BaseDashboardLayout";
import PatientSidebar from "../components/sidebars/PatientSidebar";

export default function PatientLayout() {
  return (
    <BaseDashboardLayout sidebar={<PatientSidebar />}>
      {/* 🔥 THIS IS THE FIX */}
      <Outlet />
    </BaseDashboardLayout>
  );
}
