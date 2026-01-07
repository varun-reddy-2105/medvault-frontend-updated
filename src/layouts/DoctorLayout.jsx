import { Outlet } from "react-router-dom";
import DoctorSidebar from "../components/sidebars/DoctorSidebar";

export default function DoctorLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-72 bg-white border-r px-6 py-6">
        <DoctorSidebar />
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
