import fs from "fs";
import path from "path";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuContent from "@/components/Menu/MenuContent";
import { MenuCategory } from "@/types/menu";

export const metadata: Metadata = {
  title: "Menu | Casa di Roma",
  description: "Experience the timeless soul of Rome through our carefully curated seasonal menu.",
};

async function getMenuData(): Promise<MenuCategory[]> {
  const filePath = path.join(process.cwd(), "data", "data.json");
  const fileContent = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContent);
}

export default async function MenuPage() {
  const categories = await getMenuData();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="relative rounded-xl overflow-hidden mb-8 h-64 md:h-80 group">
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCt5Ihrd35fAvaUrE-nWdfzKlX0fOYI3Gs8jTffIEw4yImFnbNv96o5NjuXao6tAyOwPuFX6dRxtThlzCQSQMVrcYjkMn23LkZbCFVb-6OlIhD0_EvpXXf3qDTxIrve-jKujM7JEiBUdSaUrV8_SKNCztwEtFgNsuGCU3l5bUhBvy_7pDNS1yx2-9zQ4MIVVfZ--dmKAR_MeJDUNED8m7eyKz8cmPcZZBhPWRImNEQkQV1pOVZIxulyuTcn97qIv02qHuYDZZ6YPm8")' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-10">
            <span className="inline-block px-3 py-1 rounded bg-primary text-white text-xs font-bold uppercase tracking-widest mb-3">Est. 1984</span>
            <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-2">L'Arte della Cucina</h1>
            <p className="text-slate-200 text-lg max-w-xl font-light italic">Experience the timeless soul of Rome through our carefully curated seasonal menu.</p>
          </div>
        </div>

        <MenuContent initialCategories={categories} />
      </main>

      <Footer />
    </div>
  );
}
