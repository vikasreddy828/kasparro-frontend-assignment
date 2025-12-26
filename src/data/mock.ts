import { BrandSnapshot } from "@/lib/types";

export const MOCK_DATA: BrandSnapshot = {
  id: "brand-1",
  name: "Acme Corp",
  visibilityScore: 78,
  trustScore: 85,
  keywordCoverage: 420,
  modules: [
    {
      id: "ai-vis",
      name: "AI Visibility",
      score: 65,
      status: "warning",
      insights: ["Perplexity references you in 40% of queries.", "Missing context in Gemini answers."],
      recommendations: ["Add structured data for pricing.", "Create entity-focused blog posts."]
    },
    {
      id: "eeat",
      name: "EEAT & Trust",
      score: 92,
      status: "healthy",
      insights: ["Strong backlink profile from Tier 1 news."],
      recommendations: ["Maintain current citation velocity."]
    },
    {
      id: "content",
      name: "Content Gaps",
      score: 45,
      status: "critical",
      insights: ["Competitors rank for 'Enterprise Solutions'.", "Your documentation is unreadable by bots."],
      recommendations: ["Rewrite /docs for LLM readability.", "Create comparison pages."]
    },
    // Add dummy data for remaining 4 modules to hit total of 7
    { id: "4", name: "Entity Strength", score: 80, status: "healthy", insights: [], recommendations: [] },
    { id: "5", name: "Risk Signals", score: 88, status: "healthy", insights: [], recommendations: [] },
    { id: "6", name: "Non-Branded", score: 60, status: "warning", insights: [], recommendations: [] },
    { id: "7", name: "Tech Health", score: 95, status: "healthy", insights: [], recommendations: [] },
  ]
};