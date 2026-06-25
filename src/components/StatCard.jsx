function StatCard({ title, value }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4 md:p-5 text-center border border-slate-200 hover:shadow-lg transition-all duration-300">
      <h3 className="text-sm text-slate-500">{title}</h3>

      <p className="text-2xl md:text-3xl font-bold text-blue-600 mt-2">
        {value}
      </p>
    </div>
  );
}

export default StatCard;