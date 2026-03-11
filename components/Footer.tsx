import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background-dark border-t border-primary/20 py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-sm">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
            <h2 className="text-white text-xl font-bold tracking-tight">Casa di Roma</h2>
          </div>
          <p className="text-slate-400 font-light mb-8">
            The essence of Italian tradition, served with love in the heart of Rome since 1954.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">public</span>
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">favorite</span>
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">share</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-16">
          <div>
            <h5 className="text-white font-bold mb-6">Explore</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Private Events</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Gift Cards</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Press</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">In the News</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Media Kit</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Awards</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
        <p>© 2024 Casa di Roma. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
