export interface AuditModule {
  id: string;
  name: string;
  score: number;
  status: 'healthy' | 'warning' | 'critical';
  insights: string[];
  recommendations: string[];
}

export interface BrandSnapshot {
  id: string;
  name: string;
  visibilityScore: number;
  trustScore: number;
  keywordCoverage: number;
  modules: AuditModule[];
}