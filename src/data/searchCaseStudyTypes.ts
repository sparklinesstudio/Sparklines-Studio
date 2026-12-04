export type SearchCaseStudy = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  title: string;
  summary: string;
  approach: string;
  result: string;
  duration: string;
  discipline: string;
  visual: "film" | "renovation" | "hospitality" | "research" | "storefront" | "editorial" | "clinic" | "interiors" | "architecture" | "international";
  tags: readonly string[];
  spotlight?: true;
  metrics: readonly (readonly [value: string, label: string])[];
  steps: readonly (readonly [title: string, detail: string])[];
  measurement: string;
  application: string;
  service: string;
};

export type SearchCaseChapter = {
  title: string;
  paragraphs: readonly string[];
  output: string;
};

export type SearchCaseDetail = {
  context: string;
  objective: string;
  challenge: readonly string[];
  chapters: readonly SearchCaseChapter[];
  rationale: readonly string[];
  deliverables: readonly string[];
};
