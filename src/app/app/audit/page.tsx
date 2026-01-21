'use client';

import { useState, useRef } from 'react';
import { Card } from "@/components/ui/card";
// REMOVED the Badge import to prevent conflict with the helper function below
import { CheckCircle2, AlertTriangle, ArrowRight, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// ----------------------------------------------------------------------
// MOCK DATA
// ----------------------------------------------------------------------
const AUDIT_MODULES = [
  {
    id: 'ai-visibility',
    title: 'AI Visibility',
    score: 65,
    status: 'warning',
    desc: "Analysis of your brand's standing within this specific vector of AI-Search.",
    insights: [
      "Perplexity references you in 40% of queries.",
      "Missing context in Gemini answers."
    ],
    actions: [
      "Add structured data for pricing.",
      "Create entity-focused blog posts."
    ]
  },
  {
    id: 'eeat',
    title: 'EEAT & Trust',
    score: 92,
    status: 'healthy',
    desc: "Evaluation of Experience, Expertise, Authoritativeness, and Trust signals.",
    insights: ["Strong author bio signals detected.", "Wikipedia backlink active."],
    actions: ["Maintain current citation velocity."]
  },
  {
    id: 'content-gaps',
    title: 'Content Gaps',
    score: 45,
    status: 'critical',
    desc: "Topics your competitors own in LLM latent space that you do not.",
    insights: ["Competitors dominate 'Enterprise Pricing' queries.", "No vector overlap for 'API Documentation'."],
    actions: ["Launch 'Enterprise' landing page.", "Update technical docs schema."]
  },
  {
    id: 'entity',
    title: 'Entity Strength',
    score: 80,
    status: 'warning',
    desc: "Knowledge Graph confidence score for your brand entity.",
    insights: ["Google Knowledge Graph ID found.", "Wikidata entity is stable."],
    actions: ["Connect social profiles to sameAs schema."]
  },
  {
    id: 'risk',
    title: 'Risk Signals',
    score: 88,
    status: 'healthy',
    desc: "Negative sentiment or hallucination risks associated with your brand.",
    insights: ["Low hallucination rate (2%).", "Sentiment is largely positive."],
    actions: ["Monitor Reddit for brand mentions."]
  },
  {
    id: 'non-branded',
    title: 'Non-Branded',
    score: 60,
    status: 'warning',
    desc: "Visibility for generic category keywords.",
    insights: ["Ranking for 3/10 category keywords.", "Lost visibility in Chat-GPT-4."],
    actions: ["Optimize for 'Best AI SEO Tool' intent."]
  },
  {
    id: 'tech',
    title: 'Tech Health',
    score: 95,
    status: 'healthy',
    desc: "Technical infrastructure and crawlability for AI bots.",
    insights: ["Robots.txt allows GPTBot.", "Sitemap is perfectly structured."],
    actions: ["None required."]
  }
];

export default function AuditPage() {
  const [selectedId, setSelectedId] = useState(AUDIT_MODULES[0].id);
  
  // Find the active module details
  const activeModule = AUDIT_MODULES.find(m => m.id === selectedId) || AUDIT_MODULES[0];

  // Ref for auto-scrolling on mobile
  const detailsRef = useRef<HTMLDivElement>(null);

  // Handle click: Set ID and scroll to details on mobile
  const handleModuleClick = (id: string) => {
    setSelectedId(id);
    // On mobile, scroll down to the details view so the user sees the change
    if (window.innerWidth < 768) {
      setTimeout(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    // THE FIX: flex-col ensures vertical stacking on mobile
    <div className="h-full flex flex-col md:flex-row gap-6 md:h-[calc(100vh-theme(spacing.32))]">
      
      {/* LEFT COLUMN: LIST */}
      <div className="w-full md:w-1/3 flex flex-col gap-4 overflow-y-auto pr-0 md:pr-2 shrink-0">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Audit Modules</h2>
        <div className="space-y-3">
          {AUDIT_MODULES.map((module) => (
            <button
              key={module.id}
              onClick={() => handleModuleClick(module.id)}
              className={cn(
                "w-full text-left p-4 rounded-xl border transition-all duration-200 group relative overflow-hidden",
                selectedId === module.id
                  ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={cn("font-bold text-lg", selectedId === module.id ? "text-white" : "text-slate-900 dark:text-white")}>
                  {module.title}
                </span>
                {selectedId === module.id && <ChevronRight className="text-white/80" size={20} />}
              </div>
              
              <div className="flex items-center gap-2">
                 <Badge variant={selectedId === module.id ? "white" : module.status} />
                 <span className={cn("text-xs font-mono", selectedId === module.id ? "text-blue-100" : "text-slate-500")}>
                   Score: {module.score}
                 </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN: DETAILS (Stacked below on Mobile, Side-by-Side on Desktop) */}
      <div ref={detailsRef} className="w-full md:w-2/3 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 md:overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{activeModule.title}</h1>
                    <Badge variant={activeModule.status} className="text-sm px-3 py-1" />
                </div>
                <p className="text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                    {activeModule.desc}
                </p>
            </div>
            <div className="text-right">
                <div className="text-5xl font-bold text-slate-900 dark:text-white tracking-tighter">{activeModule.score}</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Impact Score</div>
            </div>
        </div>

        <div className="grid gap-8">
            {/* Insights Section */}
            <Card className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-4">
                    <AlertTriangle size={18} className="text-blue-500" /> Key Insights
                </h3>
                <div className="space-y-3">
                    {activeModule.insights.map((insight, i) => (
                        <div key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                            {insight}
                        </div>
                    ))}
                </div>
            </Card>

            {/* Actions Section */}
            <Card className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <h3 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-4">
                    <CheckCircle2 size={18} className="text-green-500" /> Recommended Actions
                </h3>
                <div className="space-y-3">
                    {activeModule.actions.map((action, i) => (
                        <div key={i} className="flex items-center justify-between group p-3 rounded-lg border border-slate-100 dark:border-slate-700/50 hover:border-green-200 dark:hover:border-green-900 transition-colors cursor-pointer">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{action}</span>
                            <ArrowRight size={16} className="text-slate-300 group-hover:text-green-500 transition-colors" />
                        </div>
                    ))}
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// HELPER COMPONENT (Inline Badge)
// ----------------------------------------------------------------------
function Badge({ variant, className }: { variant: string, className?: string }) {
    if (variant === 'white') {
        return <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white border border-white/30", className)}>Active</span>
    }
    const styles: Record<string, string> = {
        healthy: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900",
        warning: "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-900",
        critical: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-900",
    };

    const style = styles[variant] || "bg-slate-100 text-slate-800";

    return (
        <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", style, className)}>
            {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </span>
    );
}