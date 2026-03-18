"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Heritage', href: '/#heritage' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Reservations', href: '#reservations' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
          <h2 className="text-slate-100 text-xl font-bold tracking-tight">Casa di Roma</h2>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            
            return (
              <Link 
                key={link.name}
                href={link.href} 
                className={`transition-all text-sm font-medium relative py-1 ${
                  isActive 
                    ? "text-primary" 
                    : "text-slate-300 hover:text-primary"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105">
          Book a Table
        </button>
      </div>
    </header>
  );
}
