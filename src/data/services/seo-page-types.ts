export interface SeoPageContent {
  heroNotes: [string, string, string, string];
  intro: string;
  visual: "answers" | "network" | "catalog" | "map" | "code" | "property" | "interiors" | "b2b";
  flow: [string, string, string];
  comparisonTitle: string;
  comparisonIntro: string;
  comparisonLabels: [string, string];
  comparison: [string, string, string][];
  fitTitle: string;
  fit: [string, string][];
  costIntro: string;
  costFactors: [string, string][];
  costQuestion: string;
  costAnswer: string;
  handoverTitle: string;
  ctaTitle: string;
  ctaBody: string;
}
