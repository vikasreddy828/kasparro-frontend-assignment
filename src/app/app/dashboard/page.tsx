'use client';

import { useState, useEffect } from 'react';
import { MOCK_DATA } from "@/data/mock";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight, Clock, Minus } from "lucide-react";
import { cn } from '@/lib/utils';
// Import the new component
import { RecentActivity } from "@/components/dashboard/RecentActivity";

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
        /* HERE IS THE FIX: Using the separated component */
        <RecentActivity />
      )}
    </div>
  );
}

// ------------------------------------------------------------------
// COMPONENT DEFINITIONS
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