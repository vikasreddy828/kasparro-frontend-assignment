'use client';
import { useState } from 'react';
import { MOCK_DATA } from '@/data/mock';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, ChevronRight, LayoutGrid } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuditPage() {
  const [selectedId, setSelectedId] = useState(MOCK_DATA.modules[0].id);
  const activeModule = MOCK_DATA.modules.find(m => m.id === selectedId);

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-140px)] gap-6">
      {/* Module List Sidebar */}
      <div className="w-full md:w-80 flex flex-col gap-3 overflow-y-auto pr-2 pb-4">
        <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <LayoutGrid size={16} /> Audit Modules
        </h2>
        {MOCK_DATA.modules.map((mod) => (
          <button
            key={mod.id}
            onClick={() => setSelectedId(mod.id)}
            className="relative group p-4 text-left rounded-xl transition-all duration-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
             {/* Micro-interaction: Sliding Background */}
            {selectedId === mod.id && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-slate-900 dark:bg-blue-600 rounded-xl shadow-md"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            <div className="relative z-10 flex justify-between items-start mb-2">
              <span className={cn("font-semibold transition-colors", selectedId === mod.id ? "text-white" : "text-slate-700 dark:text-slate-200")}>
                {mod.name}
              </span>
              {selectedId === mod.id && <ChevronRight size={16} className="text-white/70"/>}
            </div>
            
            <div className="relative z-10 flex justify-between items-end">
               <span className={cn("text-xs font-medium px-2 py-0.5 rounded transition-colors", 
                 selectedId === mod.id ? "bg-white/20 text-white" : 
                 mod.score < 60 ? "bg-red-500/10 text-red-600 dark:bg-red-900/40 dark:text-red-400" : 
                 mod.score < 85 ? "bg-orange-500/10 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400" :
                 "bg-green-500/10 text-green-600 dark:bg-green-900/40 dark:text-green-400"
              )}>
                Score: {mod.score}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Detail View */}
      <AnimatePresence mode='wait'>
        {activeModule ? (
            <motion.div 
                key={activeModule.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex-1 overflow-hidden flex flex-col"
            >
                <Card className="h-full flex flex-col border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900 overflow-hidden">
                    <div className="p-8 border-b dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex justify-between items-start">
                        <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{activeModule.name}</h2>
                            <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border",
                                activeModule.status === 'critical' ? "bg-red-50 text-red-700 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900" :
                                activeModule.status === 'warning' ? "bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-900" :
                                "bg-green-50 text-green-700 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900"
                            )}>
                                {activeModule.status}
                            </span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 max-w-xl">Analysis of your brand's standing within this specific vector of AI-Search.</p>
                        </div>
                        <div className="text-center">
                        <div className="text-5xl font-black text-slate-900 dark:text-white">{activeModule.score}</div>
                        <div className="text-xs text-slate-400 font-medium uppercase mt-1">Impact Score</div>
                        </div>
                    </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-thin">
                        <section>
                            <h3 className="font-semibold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
                            <AlertCircle size={20} className="text-blue-600 dark:text-blue-400"/> Key Insights
                            </h3>
                            <div className="grid gap-3">
                            {activeModule.insights.length > 0 ? activeModule.insights.map((insight, i) => (
                                <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-slate-700 dark:text-slate-300 text-sm border border-slate-100 dark:border-slate-700 flex gap-3 items-start">
                                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                {insight}
                                </div>
                            )) : (
                                // Clean Empty State
                                <div className="p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                                    <div className="text-slate-400 text-sm">No critical insights flagged for this module.</div>
                                </div>
                            )}
                            </div>
                        </section>

                        <section>
                            <h3 className="font-semibold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
                            <CheckCircle size={20} className="text-green-600 dark:text-green-400"/> Recommended Actions
                            </h3>
                            <div className="grid gap-3">
                            {activeModule.recommendations.length > 0 ? activeModule.recommendations.map((rec, i) => (
                                <div key={i} className="p-4 bg-green-50/50 dark:bg-green-900/10 rounded-lg text-green-900 dark:text-green-100 text-sm border border-green-100 dark:border-green-900 flex gap-3 items-start">
                                <div className="mt-1 font-bold text-green-600 dark:text-green-400">→</div>
                                {rec}
                                </div>
                            )) : (
                                // Clean Empty State
                                <div className="p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
                                    <div className="text-slate-400 text-sm">No actions required. Great job!</div>
                                </div>
                            )}
                            </div>
                        </section>
                    </div>
                </Card>
            </motion.div>
        ) : (
             <div className="flex-1 flex items-center justify-center text-slate-400">Select a module to view details</div>
        )}
      </AnimatePresence>
    </div>
  );
}