import { Card } from "@/components/ui/card";
import { Database, Cpu, Layout, ArrowDown } from "lucide-react";

export default function Architecture() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">System Architecture</h1>
        <p className="text-slate-500 dark:text-slate-400">Visualizing the data flow from ingestion to audit.</p>
      </div>

      <div className="w-full grid gap-8 relative">
        {/* Layer 1: Input */}
        <div className="flex justify-center">
            <Card className="w-64 p-6 text-center border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                <div className="flex justify-center mb-3 text-slate-400"><Database size={24} /></div>
                <div className="font-bold text-slate-700 dark:text-slate-100">Input Assembler</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Crawlers, APIs, User Data</div>
            </Card>
        </div>

        <Arrow />

        {/* Layer 2: Processing */}
        <div className="flex justify-center">
            <Card className="w-64 p-6 text-center bg-slate-900 dark:bg-blue-950 text-white shadow-xl ring-4 ring-slate-100 dark:ring-slate-800 border-none">
                <div className="flex justify-center mb-3 text-blue-400"><Cpu size={24} /></div>
                <div className="font-bold text-white">ContextPack Engine</div>
                <div className="text-xs text-slate-400 dark:text-blue-200 mt-1">Processing & Analysis</div>
            </Card>
        </div>

        <Arrow />

        {/* Layer 3: Output */}
        <div className="grid grid-cols-3 gap-4">
             {[1, 2, 3].map((i) => (
                <Card key={i} className="p-4 text-center border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="text-xs font-mono text-slate-400 dark:text-slate-500 mb-2">Module 0{i}</div>
                    <div className="font-medium text-sm text-slate-700 dark:text-slate-200">Audit Logic</div>
                </Card>
             ))}
        </div>
      </div>
    </div>
  );
}

function Arrow() {
    return (
        <div className="flex justify-center -my-4 z-10">
            <ArrowDown className="text-slate-300 dark:text-slate-600" />
        </div>
    )
}