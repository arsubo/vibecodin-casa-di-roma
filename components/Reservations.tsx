export default function Reservations() {
  return (
    <section className="py-24 px-6 md:px-20 bg-background-dark" id="reservations">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-4xl font-bold text-white mb-6">Reserve Your Table</h3>
          <p className="text-slate-400 mb-8 font-light">
            Experience the art of Roman dining. We recommend booking at least 48 hours in advance for weekend dinners.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-slate-300">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <span>12 Via della Conciliazione, Rome, IT</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <span className="material-symbols-outlined text-primary">call</span>
              <span>+39 06 123 4567</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <span className="material-symbols-outlined text-primary">schedule</span>
              <span>Mon-Sun: 12:00 PM - 11:00 PM</span>
            </div>
          </div>
          <div className="mt-8 h-48 rounded-xl overflow-hidden border border-primary/20">
            <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-500">
              <span className="material-symbols-outlined text-4xl mb-2">map</span>
              <span className="ml-2 font-bold">Interactive Map</span>
            </div>
          </div>
        </div>
        <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-slate-300 text-sm font-bold mb-2">Guest Name</label>
              <input className="w-full bg-background-dark border border-primary/20 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-primary outline-none" type="text"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 text-sm font-bold mb-2">Date</label>
                <input className="w-full bg-background-dark border border-primary/20 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-primary outline-none" type="date"/>
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-bold mb-2">Time</label>
                <select className="w-full bg-background-dark border border-primary/20 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-primary outline-none">
                  <option>7:00 PM</option>
                  <option>8:00 PM</option>
                  <option>9:00 PM</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-slate-300 text-sm font-bold mb-2">Party Size</label>
              <select className="w-full bg-background-dark border border-primary/20 rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-primary outline-none">
                <option>2 Guests</option>
                <option>4 Guests</option>
                <option>6+ Guests</option>
              </select>
            </div>
            <button className="w-full bg-primary text-white font-bold py-4 rounded-xl mt-4 hover:bg-primary/90 transition-all">
              Confirm Reservation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
