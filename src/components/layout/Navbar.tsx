import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      {/* Container: Aligns header with the rest of the page (max-w-7xl) */}
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
        
        {/* Logo: Explicitly Dark Text (Slate-950) */}
        <Link href="/" className="font-bold text-xl tracking-tight text-slate-950 dark:text-white hover:opacity-80 transition-opacity">
          Kasparro
        </Link>
        
        {/* Navigation: Enforce single line (whitespace-nowrap) */}
        <div className="flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
          <Link href="/platform" className="hover:text-slate-950 dark:hover:text-white transition-colors">
            Platform
          </Link>
          <Link href="/about" className="hover:text-slate-950 dark:hover:text-white transition-colors">
            About
          </Link>
          <Link 
            href="/app/dashboard" 
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 bg-slate-900 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}