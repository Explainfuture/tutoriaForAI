export type CalloutTone = "note" | "tip" | "warning" | "definition";

export type VisualId =
  | "ai-landscape"
  | "vector-space"
  | "embedding-analogy"
  | "tokenization-flow"
  | "neural-network-stack"
  | "training-loop"
  | "pretrain-posttrain"
  | "inference-sampling"
  | "rag-pipeline"
  | "evaluation-tradeoffs"
  | "product-landscape";

export type DocumentBlock =
  | {
      type: "paragraph";
      content: string[];
    }
  | {
      type: "list";
      title?: string;
      items: string[];
    }
  | {
      type: "callout";
      tone: CalloutTone;
      title: string;
      content: string[];
    }
  | {
      type: "cards";
      title?: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    }
  | {
      type: "steps";
      title?: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    }
  | {
      type: "comparison";
      title?: string;
      columns: [string, string];
      rows: Array<{
        label: string;
        values: [string, string];
      }>;
    }
  | {
      type: "connections";
      title?: string;
      items: Array<{
        from: string;
        to: string;
        relationship: string;
      }>;
    }
  | {
      type: "code";
      title?: string;
      language: string;
      code: string;
    }
  | {
      type: "visual";
      title?: string;
      visual: VisualId;
      caption?: string;
    };

export type DocumentSection = {
  id: string;
  title: string;
  summary?: string;
  blocks: DocumentBlock[];
};

export type DocumentFaq = {
  question: string;
  answer: string[];
};

export type DocumentLink = {
  title: string;
  slug: string[];
};

export type DocumentSourceKind = "paper" | "survey" | "official" | "benchmark";

export type DocumentSource = {
  title: string;
  href: string;
  kind: DocumentSourceKind;
  note: string;
};

export type DocumentPage = {
  slug: string[];
  moduleId: string;
  title: string;
  summary: string;
  description: string;
  readingTime: string;
  level: string;
  order: number;
  prerequisites: string[];
  outcomes: string[];
  takeaway: string;
  sections: DocumentSection[];
  faq: DocumentFaq[];
  related: DocumentLink[];
  sources?: DocumentSource[];
};

export type CurriculumChapter = {
  title: string;
  description: string;
  status: "ready" | "planned";
  slug?: string[];
};

export type CurriculumModule = {
  id: string;
  index: string;
  title: string;
  description: string;
  chapters: CurriculumChapter[];
};
