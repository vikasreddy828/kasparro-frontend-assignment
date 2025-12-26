import { Navbar } from "@/components/layout/Navbar";

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-bold mb-8">Engineering Trust in the AI Era</h1>
        
        <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
          <p>
            The internet is shifting from a library of links to a synthesized answer engine. 
            For the last two decades, SEO was about optimizing for a crawler. 
            For the next two, it will be about optimizing for a model.
          </p>
          
          <h2 className="text-2xl font-semibold text-white pt-4">Our Mission</h2>
          <p>
            Kasparro was built by engineers who saw the black box of LLM knowledge retrieval and wanted to shine a light on it.
            We believe that brands deserve to know how they are perceived by the AI models that now shape public opinion.
          </p>

          <h2 className="text-2xl font-semibold text-white pt-4">Product Philosophy</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Systems over Tactics:</strong> We don't do "hacks". We build sustainable entity authority.</li>
            <li><strong>Transparency:</strong> We show you exactly why a model thinks what it thinks.</li>
            <li><strong>Engineering First:</strong> Our audits are based on data structures, not guesswork.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}