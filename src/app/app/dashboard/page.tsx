'use client';

import { useState, useEffect } from 'react';
import { MOCK_DATA } from "@/data/mock";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight, Clock, AlertTriangle, CheckCircle2, Minus } from "lucide-react";
import { cn } from '@/lib/utils';

// Defined Interface for Badge Props
interface BadgeProps {
  children: React.ReactNode;
  status: 'critical' | 'warning' | 'healthy' | 'neutral';
}

// Defined Interface for ScoreCard Props
interface ScoreCardProps {
  title: string;
  score: number;
  isRawNumber?: boolean;
  trend: string;
  desc: string;
  status: 'healthy' | 'warning' | 'critical' | 'neutral';
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Brand Snapshot</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Real-time visibility metrics for <span className="font-semibold text-black dark:text-white">{MOCK_DATA.name}</span>
          </p>
        </div>
        <div className="text-sm text-slate-400 flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
          <Clock size={14} /> Last updated: Just now
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </>
        ) : (
          <>
            <ScoreCard 
              title="AI Visibility Score" 
              score={MOCK_DATA.visibilityScore} 
              trend="+5%"
              desc="Frequency of brand citation in generic queries."
              status="warning"
            />
            <ScoreCard 
              title="Trust / EEAT" 
              score={MOCK_DATA.trustScore} 
              trend="+2%"
              desc="Authority signal strength across knowledge graphs."
              status="healthy"
            />
            <ScoreCard 
              title="Keyword Coverage" 
              score={MOCK_DATA.keywordCoverage} 
              isRawNumber 
              trend="Stable"
              desc="Total non-branded topics owned."
              status="neutral"
            />
          </>
        )}
      </div>

      <h2 className="text-xl font-bold pt-4 text-slate-900 dark:text-white">Recent Audit Activity</h2>
      
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <Card className="p-0 overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b dark:border-slate-700">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">Module</th>
                  <th className="px-6 py-4 whitespace-nowrap">Status</th>
                  <th className="px-6 py-4 whitespace-nowrap">Impact</th>
                  <th className="px-6 py-4 text-right whitespace-nowrap">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium dark:text-slate-200">Content Gaps Analysis</td>
                  <td className="px-6 py-4"><Badge status="critical">Critical</Badge></td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">High</td>
                  <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">2 mins ago</td>
                </tr>
                <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium dark:text-slate-200">AI Visibility Check</td>
                  <td className="px-6 py-4"><Badge status="warning">Warning</Badge></td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Medium</td>
                  <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">1 hour ago</td>
                </tr>
                 <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium dark:text-slate-200">Trust Signals</td>
                  <td className="px-6 py-4"><Badge status="healthy">Healthy</Badge></td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">Low</td>
                  <td className="px-6 py-4 text-right text-slate-500 dark:text-slate-500">5 hours ago</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

// ------------------------------------------------------------------
// COMPONENT DEFINITIONS WITH STRICT TYPING
// ------------------------------------------------------------------

function ScoreCard({ title, score, isRawNumber, trend, desc, status }: ScoreCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group">
      <div className="flex justify-between items-start mb-4">
        <div className="font-medium text-slate-500 dark:text-slate-400 text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{title}</div>
        <span className={cn("text-xs font-medium px-2 py-1 rounded flex items-center gap-1", 
           status === 'healthy' ? "text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400" :
           status === 'warning' ? "text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-400" :
           status === 'neutral' ? "text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300" :
           "text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400"
        )}>
          {trend} 
          {status === 'neutral' ? <Minus size={12} /> : <ArrowUpRight size={12} />}
        </span>
      </div>
      <div className="text-4xl font-bold tracking-tight mb-2 dark:text-white">
        {score}{!isRawNumber && <span className="text-lg text-slate-400 font-normal">/100</span>}
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500">{desc}</p>
    </Card>
  );
}

function Badge({ children, status }: BadgeProps) {
    const styles = {
        critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-900",
        warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900",
        healthy: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-900",
        neutral: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-800"
    }
    return (
        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border", styles[status])}>
            {status === 'critical' && <AlertTriangle size={10} />}
            {status === 'healthy' && <CheckCircle2 size={10} />}
            {children}
        </span>
    )
}