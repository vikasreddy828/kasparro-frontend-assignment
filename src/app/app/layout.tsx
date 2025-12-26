import Link from "next/link";
import { LayoutDashboard, Activity, Network, LogOut, Menu } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Sidebar - Hidden on mobile, shown on md+ */}
      <aside className="hidden md:flex w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col h-full shrink-0">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="font-bold text-xl tracking-tight dark:text-white">Kasparro</div>
          <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Enterprise</div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/app/dashboard" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white rounded-lg transition-colors">
            <LayoutDashboard size={18} /> 
            <span className="font-medium">Overview</span>
          </Link>
          <Link href="/app/audit" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white rounded-lg transition-colors">
            <Activity size={18} /> 
            <span className="font-medium">Audit</span>
          </Link>
          <Link href="/app/architecture" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white rounded-lg transition-colors">
            <Network size={18} /> 
            <span className="font-medium">System View</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
           <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-600 transition-colors text-sm">
            <LogOut size={16} /> Exit Demo
          </Link>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50/50 dark:bg-slate-950">
        {/* Mobile Header */}
        <div className="md:hidden p-4 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex justify-between items-center">
            <span className="font-bold text-lg dark:text-white">Kasparro</span>
            <button className="text-slate-600 dark:text-slate-400"><Menu /></button>
        </div>
        
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}