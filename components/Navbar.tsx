import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
          <h2 className="text-slate-100 text-xl font-bold tracking-tight">Casa di Roma</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#menu" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">Menu</Link>
          <Link href="#heritage" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">Heritage</Link>
          <Link href="#gallery" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">Gallery</Link>
          <Link href="#reservations" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium text-primary">Reservations</Link>
        </nav>
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105">
          Book a Table
        </button>
      </div>
    </header>
  );
}
