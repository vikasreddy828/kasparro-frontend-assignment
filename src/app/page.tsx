import { Navbar } from '@/components/layout/Navbar';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// 1. Define the Interface strictly
interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
          Win the <span className="text-blue-600 dark:text-blue-500">AI-First Search</span> Era.
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Kasparro is the first AI-native SEO platform designed to help brands rank in ChatGPT, Perplexity, and Gemini.
        </p>
        
        {/* The CTA Button - Navigates directly to Dashboard */}
        <Link 
          href="/app/dashboard" 
          className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold text-lg hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
        >
          Run AI-SEO Audit
        </Link>
      </section>
      
      {/* Why Different Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">Why AI-SEO is Different</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Traditional SEO"
              description="Optimizes for 10 blue links, click-through rates, and keyword density."
              icon="📉"
            />
             <FeatureCard 
              title="AI-First Search"
              description="Optimizes for being the referenced entity in synthesized answers."
              icon="🤖"
              highlight
            />
             <FeatureCard 
              title="Kasparro Approach"
              description="Measures trust signals, entity strength, and visibility in LLMs."
              icon="🛡️"
            />
          </div>
        </div>
      </section>

      {/* Modules List Preview */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
         <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border border-slate-200 dark:border-slate-800 rounded-xl">
                <h3 className="font-bold text-lg mb-2 dark:text-white">Visibility</h3>
                <p className="text-slate-500 dark:text-slate-400">Track how often LLMs cite your brand.</p>
            </div>
            <div className="p-6 border border-slate-200 dark:border-slate-800 rounded-xl">
                <h3 className="font-bold text-lg mb-2 dark:text-white">Trust</h3>
                <p className="text-slate-500 dark:text-slate-400">Measure your entity authority score.</p>
            </div>
            <div className="p-6 border border-slate-200 dark:border-slate-800 rounded-xl">
                <h3 className="font-bold text-lg mb-2 dark:text-white">Optimization</h3>
                <p className="text-slate-500 dark:text-slate-400">Inject context into AI knowledge graphs.</p>
            </div>
         </div>
      </section>
    </div>
  );
}

// 2. Strictly Typed Component using the Interface
function FeatureCard({ title, description, icon, highlight = false }: FeatureCardProps) {
  return (
    <div className={cn(
        "p-8 rounded-2xl transition-all", 
        highlight 
            ? 'bg-white dark:bg-slate-800 shadow-xl border-blue-100 dark:border-blue-900 border' 
            : 'bg-transparent border border-slate-200 dark:border-slate-800'
    )}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold mb-2 text-xl text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}