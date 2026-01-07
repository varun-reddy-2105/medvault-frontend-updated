function StatCard({ title, value, icon, gradient }) {
  return (
    <div
      className={`bg-gradient-to-br ${gradient} text-white rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <p className="text-4xl font-bold mt-1">{value}</p>
        </div>

        <div className="bg-white/20 p-3 rounded-xl">
          {icon}
        </div>
      </div>
    </div>
  );
}
