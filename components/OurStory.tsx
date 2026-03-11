export default function OurStory() {
  return (
    <section className="py-24 px-6 md:px-20 bg-primary/5" id="heritage">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary"></div>
          <img 
            alt="Our Heritage - Black and white photo of a traditional Italian chef in Rome" 
            className="rounded-xl shadow-2xl relative z-10" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUft6W0GHUW5t_ZJa5sN_IfHa5V5JLmhykKctRthR31WPo0DizYajEFfDVQdt3RZv2NEADdRwhS9hGr6aoqB9daioATbXEwfISeLqcIRoSvxuKwxfkcgVPhP9lK7LkNyHf2wpMGYtUVAez14MAODkHuXMDm_h0Dri4hebEJb_ZSZYJyOsgH7DbEDEzcmKk_jcM4TXC1GpAFJtLq5xyndTB5PV6vMRURgt_yFLLw5ySw0TaD0Q_kRar9VQpgRiTR9g3a7XB9tjPtZg"
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-primary text-sm font-bold uppercase tracking-widest">Our Story</h2>
          <h3 className="text-4xl font-bold text-white leading-tight">Our Roman Heritage</h3>
          <p className="text-slate-300 font-light leading-relaxed">
            Founded in the heart of Rome in 1954, Casa di Roma began as a small family trattoria. Our recipes have been passed down through three generations, preserving the culinary secrets of the Eternal City.
          </p>
          <p className="text-slate-300 font-light leading-relaxed">
            Today, we bring that same passion for quality and tradition to your table. We source our flour from Umbria, our oil from Tuscany, and our inspiration from the vibrant streets of Rome.
          </p>
          <button className="flex items-center gap-2 text-primary font-bold group">
            Read full story <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
}
