import { menuItems } from "@/lib/data";
import Link from "next/link";

export default function MenuPreview() {
  return (
    <section className="py-24 px-6 md:px-20 bg-background-dark" id="menu">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-primary/20 pb-8">
          <div>
            <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-2">The Gastronomy</h2>
            <h3 className="text-4xl font-bold text-white">Signature Dishes</h3>
          </div>
          <div className="flex gap-8 mt-6 md:mt-0 overflow-x-auto">
            <Link href="/menu#antipasti" className="text-primary border-b-2 border-primary pb-2 font-bold whitespace-nowrap">Antipasti</Link>
            <Link href="/menu#primi" className="text-slate-400 hover:text-white transition-colors pb-2 font-bold whitespace-nowrap">Primi</Link>
            <Link href="/menu#secondi" className="text-slate-400 hover:text-white transition-colors pb-2 font-bold whitespace-nowrap">Secondi</Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <Link href={`/menu#${item.slug}`} key={item.id} className="group cursor-pointer block">
              <div className="overflow-hidden rounded-xl mb-4 aspect-[4/3] relative">
                <img 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={item.image}
                />
              </div>
              <h4 className="text-white text-xl font-bold mb-1 group-hover:text-primary transition-colors">{item.name}</h4>
              <p className="text-slate-400 text-sm font-light">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
