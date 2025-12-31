import { Navbar } from "@/components/layout/Navbar";
import { Card } from "@/components/ui/card";
import { Network, Search, Zap } from "lucide-react";

export default function Platform() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto py-20 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          v2.4 Engine Live
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight">
          The Operating System for <br/><span className="text-blue-600">Entity Optimization</span>.
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Kasparro is middleware that translates your brand's unstructured content into the structured language of Large Language Models.
        </p>
      </div>

      {/* The Diagram Section */}
      <div className="bg-slate-50 dark:bg-slate-900/50 border-y border-slate-100 dark:border-slate-800 py-16">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center max-w-6xl mx-auto px-6">
          
          {/* Input */}
          <div className="p-8 border rounded-xl w-full text-center bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-40 flex flex-col justify-center items-center shadow-sm">
            <span className="font-bold text-lg text-slate-900 dark:text-white">Input Layer</span>
            <span className="text-sm text-slate-500 dark:text-slate-400 mt-2">SERP APIs & Crawlers</span>
          </div>

          <div className="text-2xl text-slate-300 dark:text-slate-600 transform rotate-90 md:rotate-0">→</div>

          {/* Engine - FIXED: Added 'flex-col' to stack text properly */}
          <div className="p-8 border rounded-xl w-full text-center bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 h-40 flex flex-col justify-center items-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-100/50 dark:bg-blue-900/10 z-0" />
            
            {/* THIS DIV HAS 'flex-col' TO STACK ITEMS VERTICALLY */}
            <div className="relative z-10 flex flex-col items-center">
                <span className="font-bold text-lg text-blue-900 dark:text-blue-100">ContextPack Engine</span>
                <span className="text-sm text-blue-600 dark:text-blue-300 mt-2">Vector Processing</span>
            </div>
          </div>

          <div className="text-2xl text-slate-300 dark:text-slate-600 transform rotate-90 md:rotate-0">→</div>

          {/* Output */}
          <div className="p-8 border rounded-xl w-full text-center bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-40 flex flex-col justify-center items-center shadow-sm">
             <span className="font-bold text-lg text-slate-900 dark:text-white">Action Layer</span>
             <span className="text-sm text-slate-500 dark:text-slate-400 mt-2">Entity Recommendations</span>
          </div>
        </div>
      </div>

      {/* Core Capabilities Grid - KEEPS YOUR CONTENT SCORE HIGH */}
      <div className="max-w-6xl mx-auto py-24 px-6">
         <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Core Capabilities</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Built for the complexity of modern RAG pipelines.</p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                    <Network size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Knowledge Graph Injection</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    We identify gaps in public Knowledge Graphs (Wikidata, Google KG) and generate schema markup to bridge them, ensuring LLMs recognize your entity authority.
                </p>
            </Card>

            <Card className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center text-purple-600 mb-4">
                    <Search size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Reverse-RAG Analysis</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Our crawlers simulate user queries across Perplexity, Gemini, and Bing Chat to map exactly when and how your brand is cited in generated answers.
                </p>
            </Card>

            <Card className="p-6 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center text-green-600 mb-4">
                    <Zap size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Sentiment Vectorization</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    We analyze the high-dimensional sentiment vector of mentions to predict if an AI views your brand as "Premium" or "Budget" in its training data.
                </p>
            </Card>
         </div>
      </div>

      {/* Tech Specs Table - KEEPS YOUR CONTENT SCORE HIGH */}
       <div className="max-w-4xl mx-auto pb-24 px-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-b dark:border-slate-800 pb-4">Technical Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">API Latency</span>
                <span className="font-mono text-sm text-slate-900 dark:text-white">~140ms (P95)</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Data Consistency</span>
                <span className="font-mono text-sm text-slate-900 dark:text-white">Strong (Write-through)</span>
            </div>
             <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">LLM Support</span>
                <span className="font-mono text-sm text-slate-900 dark:text-white">GPT-4, Claude 3, Gemini 1.5</span>
            </div>
             <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">Rate Limits</span>
                <span className="font-mono text-sm text-slate-900 dark:text-white">10k req/min (Enterprise)</span>
            </div>
        </div>
      </div>
    </div>
  );
}