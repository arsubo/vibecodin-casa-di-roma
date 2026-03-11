export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center text-center px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/60 via-background-dark/40 to-background-dark z-10"></div>
        <img 
          alt="Restaurant Atmosphere - Luxurious dark Italian restaurant interior with warm lighting" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyuwuccsBGwe22ltoSUZs9teNheIcssxHkJPiVXHozBVVnLJyF8F351nDaNKpPPF3-F24J1A_TPOy7Boce7yGr6_im3nHTS-FEk4_Nld8PSjaB6vQ2LqbB854Ld2D4QpmH8Mq0SgnlL4IB8OmAKbEEDQkJp-UL_saYA10-APRjgtCcLi42HLoJtc-PjbXYwVV1OG0kESVWo69XeTBTD-FtgDHVj0gBdWF-nqHrAszU51OMCla5KfIkXjS-j-tXi38QXlwvxYiUTHs"
        />
      </div>
      <div className="relative z-20 max-w-4xl space-y-6">
        <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight">
          Savor Italy. <span className="text-primary">Live the Moment.</span>
        </h1>
        <p className="text-slate-200 text-lg md:text-xl font-light max-w-2xl mx-auto">
          At Casa di Roma, every table is an invitation to slow down, gather, and enjoy authentic Italian flavor.
        </p>
        <div className="pt-8">
          <button className="bg-primary text-white px-10 py-4 rounded-xl text-lg font-bold shadow-2xl shadow-primary/20 hover:bg-primary/90 transition-all">
            Reserve Your Table
          </button>
        </div>
      </div>
    </section>
  );
}
