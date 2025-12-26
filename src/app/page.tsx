import { Navbar } from "@/components/layout/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section className="pt-32 px-6 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Win the <span className="text-blue-600">AI-First Search</span> Era.
        </h1>
        <p className="text-xl text-slate-600 mb-10">
          Kasparro is the first AI-native SEO platform designed to help brands rank in ChatGPT, Perplexity, and Gemini.
        </p>
        <Link href="/app/dashboard" className="bg-black text-white px-8 py-4 rounded-full font-medium text-lg hover:scale-105 transition-transform">
          Run AI-SEO Audit
        </Link>
      </section>
      
      {/* Value Prop Section */}
      <section className="mt-32 bg-slate-50 py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { title: "Visibility", desc: "Track how often LLMs cite your brand." },
            { title: "Trust", desc: "Measure your entity authority score." },
            { title: "Optimization", desc: "Inject context into AI knowledge graphs." }
          ].map((f) => (
            <div key={f.title} className="p-6 bg-white rounded-xl border shadow-sm">
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}