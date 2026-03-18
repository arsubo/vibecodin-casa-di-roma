import { MenuItem } from "@/types/menu";

interface DrinkItemRowProps {
  item: MenuItem;
}

export default function DrinkItemRow({ item }: DrinkItemRowProps) {
  return (
    <div className="flex justify-between items-center border-b border-primary/10 pb-4 last:border-0 last:pb-0">
      <div>
        <h4 className="font-bold text-slate-900 dark:text-slate-100">{item.name}</h4>
        <p className="text-xs text-slate-500">
          {item.ingredients?.join(", ") || item.description}
        </p>
      </div>
      <div className="text-right">
        <p className="text-primary font-bold">${item.price.toFixed(2)}</p>
        {item.tags && item.tags.length > 0 && (
          <p className="text-[10px] text-slate-500 uppercase tracking-tighter">
            {item.tags.join(" / ")}
          </p>
        )}
      </div>
    </div>
  );
}
