"use client";

import { useState, useEffect } from "react";
import { MenuItem, MenuCategory } from "@/types/menu";
import MenuItemCard from "./MenuItemCard";
import DrinkItemRow from "./DrinkItemRow";

interface MenuContentProps {
  initialCategories: MenuCategory[];
}

export default function MenuContent({ initialCategories }: MenuContentProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Handle deep linking to items
  useEffect(() => {
    const handleHashControl = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;

      // Find if hash is a categoryId
      const isCategory = initialCategories.some(c => c.categoryId === hash);
      if (isCategory) {
        setActiveCategory(hash);
        return;
      }

      // Find if hash is an item slug
      for (const cat of initialCategories) {
        if (cat.items.some(item => item.slug === hash)) {
          setActiveCategory(cat.categoryId);
          // Wait for render to complete before scrolling
          setTimeout(() => {
            const element = document.getElementById(hash);
            if (element) {
              const navbarHeight = 140; // Approx height of sticky header + navbar
              const elementPosition = element.getBoundingClientRect().top + window.scrollY;
              window.scrollTo({
                top: elementPosition - navbarHeight,
                behavior: "smooth"
              });
            }
          }, 100);
          return;
        }
      }
    };

    handleHashControl();
    window.addEventListener("hashchange", handleHashControl);
    return () => window.removeEventListener("hashchange", handleHashControl);
  }, [initialCategories]);

  // Filter logic
  const filteredCategories = initialCategories.map(category => {
    const filteredItems = category.items.filter(item => {
      const search = searchTerm.toLowerCase();
      return (
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search) ||
        item.ingredients?.some(i => i.toLowerCase().includes(search)) ||
        item.tags?.some(t => t.toLowerCase().includes(search))
      );
    });
    return { ...category, items: filteredItems };
  }).filter(category => category.items.length > 0)
    .filter(category => activeCategory === "all" || category.categoryId === activeCategory);

  // Grouping categories
  const foodCategories = filteredCategories.filter(c => !["wines", "cocktails"].includes(c.categoryId));
  const drinkCategories = filteredCategories.filter(c => ["wines", "cocktails"].includes(c.categoryId));

  return (
    <>
      {/* Search and Navigation wrapper */}
      <div className="sticky top-[65px] z-40 bg-background-light dark:bg-background-dark/95 backdrop-blur-md pt-4 pb-4 border-b border-primary/10">
        <div className="max-w-md mx-auto mb-4 px-4 hidden md:block">
          <label className="relative w-full block">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary/60">
              <span className="material-symbols-outlined">search</span>
            </span>
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-full border-none bg-primary/10 dark:bg-primary/5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary placeholder:text-slate-500 text-sm" 
              placeholder="Find a dish, ingredient, or wine..." 
              type="text"
            />
          </label>
        </div>
        
        {/* Mobile Search */}
        <div className="mb-4 px-4 md:hidden block">
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 px-4 rounded-full border-none bg-primary/10 dark:bg-primary/5 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary placeholder:text-slate-500 text-sm" 
              placeholder="Search menu..." 
              type="text"
            />
        </div>

        {/* Sticky Category Navigation */}
        <nav className="overflow-x-auto no-scrollbar px-4">
          <div className="flex items-center justify-center md:justify-start gap-2 min-w-max pb-2">
            <button 
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all focus:outline-none ${
                activeCategory === "all" 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              All
            </button>
            {initialCategories.map(cat => (
              <button 
                key={cat.categoryId} 
                onClick={() => setActiveCategory(cat.categoryId)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all focus:outline-none ${
                  activeCategory === cat.categoryId 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Menu Content */}
      <div className="space-y-16 py-10 px-4 max-w-7xl mx-auto">
        {filteredCategories.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            No dishes found matching "{searchTerm}"
          </div>
        )}

        {/* Food Categories */}
        {foodCategories.map(category => (
          <section className="scroll-mt-48" id={category.categoryId} key={category.categoryId}>
             <div className="flex items-center justify-between mb-8 border-l-4 border-primary pl-4">
               <div>
                 <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{category.category}</h2>
                 <p className="text-primary font-medium italic">{category.description}</p>
               </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
               {category.items.map(item => (
                 <MenuItemCard key={item.id} item={item} />
               ))}
             </div>
          </section>
        ))}

        {/* Drink Categories Grid */}
        {drinkCategories.length > 0 && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 pt-16 border-t border-primary/20">
             {drinkCategories.map(category => (
                <section className="scroll-mt-48" id={category.categoryId} key={category.categoryId}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl">
                      {category.categoryId === "wines" ? "wine_bar" : "local_bar"}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{category.category}</h2>
                  </div>
                  <div className="space-y-6">
                    {category.items.map(item => (
                      <DrinkItemRow key={item.id} item={item} />
                    ))}
                  </div>
                </section>
             ))}
           </div>
        )}
      </div>
    </>
  );
}
