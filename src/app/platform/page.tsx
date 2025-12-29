import { Navbar } from "@/components/layout/Navbar";

export default function Platform() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-bold mb-12 text-center text-slate-900 dark:text-white">How Kasparro Works</h1>
        
        {/* Diagram Section */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center my-16">
          
          {/* Box 1: Input */}
          <div className="p-8 border rounded-xl w-full text-center bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-40 flex flex-col justify-center items-center shadow-sm">
            <span className="font-bold text-lg text-slate-900 dark:text-white">Input</span>
            <span className="text-sm text-slate-500 dark:text-slate-400 mt-2">Website, SERP, Knowledge Graphs</span>
          </div>

          <div className="text-2xl text-slate-300 dark:text-slate-600 transform rotate-90 md:rotate-0">→</div>

          {/* Box 2: Processing (Main Engine) */}
          <div className="p-8 border rounded-xl w-full text-center bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 h-40 flex flex-col justify-center items-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-100/50 dark:bg-blue-900/10 z-0" />
            <div className="relative z-10">
                <span className="font-bold text-lg text-blue-900 dark:text-blue-100">Kasparro Engine</span>
                <span className="text-sm text-blue-600 dark:text-blue-300 mt-2">ContextPack Processing & Trust Modeling</span>
            </div>
          </div>

          <div className="text-2xl text-slate-300 dark:text-slate-600 transform rotate-90 md:rotate-0">→</div>

          {/* Box 3: Output */}
          <div className="p-8 border rounded-xl w-full text-center bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900 h-40 flex flex-col justify-center items-center shadow-sm">
             <span className="font-bold text-lg text-green-900 dark:text-green-100">Output</span>
             <span className="text-sm text-green-700 dark:text-green-300 mt-2">Audit Scores, Insights & Action Plan</span>
          </div>
        </div>

        {/* Text Content - UPDATED FOR TECHNICAL DEPTH */}
        <div className="prose max-w-3xl mx-auto text-slate-600 dark:text-slate-300">
           <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">Data Ingestion Layer</h3>
           <p className="mb-8 leading-relaxed">
             Kasparro utilizes a high-throughput <strong>Input Assembler</strong> that aggregates data from real-time SERP APIs, proprietary Knowledge Graph crawlers, and direct LLM querying (via GPT-4 and Gemini Pro APIs). This builds a composite vector representation of your brand's digital entity.
           </p>
           
           <h3 className="text-2xl font-semibold text-black dark:text-white mb-4">ContextPack Engine</h3>
           <p className="leading-relaxed">
             Unlike traditional tools that parse HTML for keywords, our <strong>ContextPack Engine</strong> evaluates your brand's semantic proximity to core entities in the vector space. We measure:
           </p>
           <ul className="list-disc pl-6 space-y-2 mt-4">
             <li><strong>Retrieval Probability:</strong> The likelihood of your content being fetched in the RAG (Retrieval-Augmented Generation) stage.</li>
             <li><strong>Confidence Score:</strong> How authoritatively the model synthesizes facts about your entity.</li>
           </ul>
        </div>
      </div>
    </main>
  );
}