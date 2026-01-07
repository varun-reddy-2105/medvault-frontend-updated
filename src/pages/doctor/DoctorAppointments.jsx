import { useEffect, useState } from "react";
import { Calendar, Video, Hospital } from "lucide-react";
import Card from "../../components/ui/Card";
import StatusBadge from "../../components/ui/StatusBadge";
import Skeleton from "../../components/ui/Skeleton";
import { getDoctorAppointments } from "../../services/doctorService";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDoctorAppointments()
      .then((res) => {
        setAppointments(res || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} height="h-24" />
        ))}
      </div>
    );
  }

  /* ================= EMPTY STATE ================= */
  if (appointments.length === 0) {
    return (
      <Card className="p-10 text-center">
        <Calendar size={40} className="mx-auto text-slate-400 mb-3" />
        <h3 className="text-lg font-semibold">No Appointments</h3>
        <p className="text-slate-500 mt-1">
          You don’t have any appointments scheduled yet.
        </p>
      </Card>
    );
  }

  /* ================= LIST ================= */
  return (
    <div className="space-y-4">
      {appointments.map((a) => (
        <Card
          key={a.id}
          className="p-5 flex justify-between items-center hover:shadow-md transition"
        >
          {/* LEFT */}
          <div>
            <h4 className="font-medium">{a.patientName}</h4>
            <p className="text-sm text-slate-500">
              {a.date} • {a.time}
            </p>

            <div className="flex items-center gap-2 mt-2 text-sm text-slate-600">
              {a.mode === "ONLINE" ? (
                <>
                  <Video size={16} /> Online Consultation
                </>
              ) : (
                <>
                  <Hospital size={16} /> In-Clinic Visit
                </>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <StatusBadge status={a.status} />
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700">
              View
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}
