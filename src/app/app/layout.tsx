'use client';

import { useState } from 'react';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Activity, Network, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils"; 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Helper to close sidebar when a link is clicked (for mobile UX)
  const handleLinkClick = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      
      {/* 1. MOBILE OVERLAY (Darkens background when sidebar is open) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* 2. SIDEBAR (Fixed slide-in on mobile, Static column on Desktop) */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full transition-transform duration-300 ease-in-out",
        "md:translate-x-0 md:static md:shrink-0", // Desktop: Always visible
        isSidebarOpen ? "translate-x-0" : "-translate-x-full" // Mobile: Toggle visibility
      )}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div>
            <div className="font-bold text-xl tracking-tight dark:text-white">Kasparro</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">Enterprise</div>
          </div>
          {/* Close Button (Mobile Only) */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-md"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1">
          <NavLink 
            href="/app/dashboard" 
            icon={LayoutDashboard} 
            label="Overview" 
            isActive={pathname === '/app/dashboard'}
            onClick={handleLinkClick} 
          />
          <NavLink 
            href="/app/audit" 
            icon={Activity} 
            label="Audit" 
            isActive={pathname === '/app/audit'}
            onClick={handleLinkClick} 
          />
          <NavLink 
            href="/app/architecture" 
            icon={Network} 
            label="System View" 
            isActive={pathname === '/app/architecture'}
            onClick={handleLinkClick} 
          />
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
           <Link href="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-600 transition-colors text-sm">
            <LogOut size={16} /> Exit Demo
          </Link>
        </div>
      </aside>
      
      {/* 3. MAIN CONTENT AREA */}
      <main className="flex-1 overflow-auto bg-slate-50/50 dark:bg-slate-950 w-full relative flex flex-col">
        {/* Mobile Header (Visible only on small screens) */}
        <div className="md:hidden p-4 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex justify-between items-center sticky top-0 z-30 shadow-sm">
            <span className="font-bold text-lg dark:text-white">Kasparro</span>
            {/* The Hamburger Button causing the issue - FIXED */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md active:scale-95 transition-transform"
            >
              <Menu size={24} />
            </button>
        </div>
        
        {/* Page Content */}
        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// Helper Component for consistent styling
// ----------------------------------------------------------------------
function NavLink({ href, icon: Icon, label, isActive, onClick }: any) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
        isActive 
          ? "bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-medium" 
          : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-black dark:hover:text-white"
      )}
    >
      <Icon size={18} /> 
      <span className="font-medium">{label}</span>
    </Link>
  );
}