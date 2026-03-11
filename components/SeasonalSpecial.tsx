export default function SeasonalSpecial() {
  return (
    <section className="py-16 bg-primary/20 border-y border-primary/30">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <span className="material-symbols-outlined text-5xl text-primary">local_fire_department</span>
          <div>
            <h4 className="text-2xl font-bold text-white">Seasonal Special: White Truffle Week</h4>
            <p className="text-slate-300">Experience the rare Alba white truffle, shaved tableside on our signature risotto.</p>
          </div>
        </div>
        <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors">
          View Seasonal Menu
        </button>
      </div>
    </section>
  );
}
