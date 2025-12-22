import DashboardLayout from "../../components/ui/DashboardLayout";
import AnalyticsCard from "../../components/ui/AnalyticsCard";

export default function ManagePatients() {
  return (
    <DashboardLayout
      title="Manage Patients"
      subtitle="Patient management features will be available in future releases"
    >
      <AnalyticsCard title="Patients">
        <p className="text-sm text-slate-500 py-6 text-center">
          Patient listing is restricted to protect medical data privacy.
        </p>
      </AnalyticsCard>
    </DashboardLayout>
  );
}
