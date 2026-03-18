import Image from "next/image";
import { MenuItem } from "@/types/menu";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const isSignature = item.tags.includes("Signature");

  return (
    <div id={item.slug} className="group relative flex flex-col md:flex-row gap-6 p-4 rounded-2xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10">
      {isSignature && (
        <div className="absolute -top-2 -left-2 z-10 bg-primary text-white text-[10px] font-black uppercase tracking-tighter px-2 py-1 rounded shadow-lg transform -rotate-3 group-hover:rotate-0 transition-transform">
          Signature
        </div>
      )}
      <div className="relative w-full md:w-32 h-44 md:h-32 rounded-xl overflow-hidden flex-shrink-0 border border-primary/10 relative">
        <Image
          src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500"} // default fallback
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, 96px"
        />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
        </div>
        
        {item.tags.length > 0 && (
          <div className="flex gap-2 mb-2 flex-wrap">
            {item.tags.map(tag => {
              const isSpicy = tag.toLowerCase() === "spicy";
              const isSignature = tag.toLowerCase() === "signature";
              const baseClasses = "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase";
              
              const colors = 
                isSpicy ? "bg-red-500/20 text-red-600" :
                isSignature ? "bg-amber-500/20 text-amber-600" :
                "bg-primary/20 text-primary";

              return (
                <span key={tag} className={`${baseClasses} ${colors}`}>
                  {tag}
                </span>
              );
            })}
          </div>
        )}
        
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-1">
          {item.description}
        </p>
        {item.ingredients && item.ingredients.length > 0 && (
          <p className="text-slate-500 text-xs italic">
            {item.ingredients.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
