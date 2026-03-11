export default function Newsletter() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto bg-primary rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary mix-blend-multiply opacity-20"></div>
        <div className="relative z-10 p-12 text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Join the Circle</h2>
          <p className="text-white/90 text-lg mb-8 max-w-xl">
            Become a member of our inner circle for priority reservations, exclusive recipes, and invitations to private tasting events.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
            <input 
              className="flex-1 bg-white/20 border-white/30 text-white placeholder-white/70 rounded-xl px-6 py-4 focus:ring-2 focus:ring-white border-none outline-none" 
              placeholder="Your email address" 
              type="email"
            />
            <button 
              type="button" 
              className="bg-white text-primary font-black px-8 py-4 rounded-xl hover:bg-slate-100 transition-colors uppercase tracking-widest text-sm"
            >
              Join Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
