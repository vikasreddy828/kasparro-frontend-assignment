import { Navbar } from "@/components/layout/Navbar";
import { Card } from "@/components/ui/card";
import { ArrowRight, Users, Globe, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      
      {/* DIFFERENT UI: Left-Aligned Hero Split */}
      <div className="border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto pt-24 pb-20 px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-blue-600 dark:text-blue-400 font-mono text-sm mb-4 tracking-wider uppercase">
              Our Mission
            </div>
            <h1 className="text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Decoding the <br/>
              <span className="text-slate-400">Black Box</span> of Search.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              We are a team of engineers and researchers dedicated to making AI-Search transparent, measurable, and fair for every creator on the open web.
            </p>
          </div>
          
          {/* Visual Element: Abstract Pattern instead of a Diagram */}
          <div className="relative h-64 md:h-96 rounded-2xl bg-slate-100 dark:bg-slate-900 overflow-hidden flex items-center justify-center border border-slate-200 dark:border-slate-800">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="text-center p-8">
                <p className="text-2xl font-serif italic text-slate-400 dark:text-slate-500">
                  "The future of SEO isn't about keywords. <br/>It's about Entity Authority."
                </p>
                <p className="mt-4 text-sm font-bold text-slate-900 dark:text-white">— The Kasparro Team</p>
            </div>
          </div>
        </div>
      </div>

      {/* DIFFERENT CONTENT: The Story Section (Prose) */}
      <div className="max-w-4xl mx-auto py-24 px-6">
        <div className="prose prose-lg dark:prose-invert mx-auto">
            <h3>Why we built this</h3>
            <p>
                In 2023, we noticed a shift. Search traffic started dropping, but brand mentions in ChatGPT started rising. 
                The problem was, there were no tools to measure this new "Invisible Traffic."
            </p>
            <p>
                Traditional SEO tools were built for 10 blue links. They couldn't tell you why Gemini cited your competitor 
                instead of you. We realized the world needed a new "Operating System" for Entity Optimization.
            </p>
        </div>
      </div>

      {/* DIFFERENT LAYOUT: 3-Column Stats Row */}
      <div className="bg-slate-50 dark:bg-slate-900/50 py-20 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">Built by Engineers from</h2>
            
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <Card className="p-8 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 mb-4">
                        <Users size={24} />
                    </div>
                    <div className="font-bold text-lg dark:text-white">Ex-Google Search</div>
                    <p className="text-sm text-slate-500 mt-2">Ranking Core Team</p>
                </Card>
                <Card className="p-8 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center text-purple-600 mb-4">
                        <Globe size={24} />
                    </div>
                    <div className="font-bold text-lg dark:text-white">Ex-OpenAI Research</div>
                    <p className="text-sm text-slate-500 mt-2">RLHF Data Team</p>
                </Card>
                <Card className="p-8 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center text-green-600 mb-4">
                        <ShieldCheck size={24} />
                    </div>
                    <div className="font-bold text-lg dark:text-white">Stanford NLP Group</div>
                    <p className="text-sm text-slate-500 mt-2">Semantic Web Researchers</p>
                </Card>
            </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-4xl mx-auto py-24 px-6 text-center">
         <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Join the Movement</h2>
         <p className="text-slate-600 dark:text-slate-400 mb-8">We are hiring frontend engineers and data scientists.</p>
         <div className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline cursor-pointer">
            View Open Roles <ArrowRight size={16} />
         </div>
      </div>
    </div>
  );
}