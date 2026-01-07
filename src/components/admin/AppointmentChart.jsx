import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", appointments: 120 },
  { day: "Tue", appointments: 210 },
  { day: "Wed", appointments: 180 },
  { day: "Thu", appointments: 260 },
  { day: "Fri", appointments: 300 },
  { day: "Sat", appointments: 190 },
];

export default function AppointmentChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border">
      <h3 className="text-lg font-semibold mb-4">
        Weekly Appointments
      </h3>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="appointments"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
