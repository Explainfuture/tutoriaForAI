import { studyRoadmapDocument } from "@/content/documents/ai-course-roadmap";
import { curriculumModules } from "@/content/curriculum";
import { enrichDocument } from "@/content/document-enrichments";
import { productTechStackDocument } from "@/content/documents/ai-product-tech-stack";
import { attentionTransformerDocument } from "@/content/documents/attention-and-transformer";
import { applicationsDocument } from "@/content/documents/chatbot-copilot-agent-rag";
import { chunkingDocument } from "@/content/documents/chunking-for-rag";
import { contextEngineeringDocument } from "@/content/documents/context-engineering";
import { dataCleaningDocument } from "@/content/documents/data-cleaning-and-labeling";
import { embeddingDocument } from "@/content/documents/embedding";
import { evaluatingAiSystemsDocument } from "@/content/documents/evaluating-ai-systems";
import { finetuneVsRagDocument } from "@/content/documents/finetuning-vs-rag";
import { foundationsDocument } from "@/content/documents/foundations-ai-ml-dl-llm";
import { gptToAgentDocument } from "@/content/documents/gpt-to-agent-era";
import { optimizationDocument } from "@/content/documents/gradient-descent-and-optimization";
import { inferenceDocument } from "@/content/documents/inference-context-and-sampling";
import { gradientBasicsDocument } from "@/content/documents/loss-derivatives-and-gradients";
import { memorySystemsDocument } from "@/content/documents/memory-in-ai-systems";
import { evaluationDocument } from "@/content/documents/model-evaluation-hallucination-cost";
import { modernAiProductSystemsDocument } from "@/content/documents/modern-ai-product-systems";
import { neuralNetworkDocument } from "@/content/documents/neural-network-layers-parameters";
import { nextTokenCapabilitiesDocument } from "@/content/documents/next-token-capabilities";
import { pretrainingDocument } from "@/content/documents/pretraining-and-posttraining";
import { probabilityDocument } from "@/content/documents/probability-statistics-uncertainty";
import { ragPrerequisitesDocument } from "@/content/documents/rag-prerequisites";
import { postTrainingMethodsDocument } from "@/content/documents/sft-rlhf-dpo";
import { capabilityBoundaryDocument } from "@/content/documents/training-finetuning-prompt-rag-memory";
import { tokensDocument } from "@/content/documents/tokens-and-tokenization";
import { toolUseDocument } from "@/content/documents/tool-use-and-function-calling";
import { vectorDatabaseDocument } from "@/content/documents/vector-database-and-reranking";
import { vectorsMatricesDocument } from "@/content/documents/vectors-and-matrices";
import { workflowVsAgentDocument } from "@/content/documents/workflow-vs-agent";
import { llmThinkingDocument } from "@/content/documents/why-llms-feel-like-thinking";
import { answerVariationDocument } from "@/content/documents/why-same-question-different-answers";
import { ragDocument } from "@/content/documents/what-is-rag";
import { trainingProcessDocument } from "@/content/documents/what-training-optimizes";
import type { DocumentPage } from "@/content/schema";

export const readyDocuments: DocumentPage[] = [
  studyRoadmapDocument,
  foundationsDocument,
  llmThinkingDocument,
  nextTokenCapabilitiesDocument,
  vectorsMatricesDocument,
  probabilityDocument,
  gradientBasicsDocument,
  embeddingDocument,
  tokensDocument,
  dataCleaningDocument,
  neuralNetworkDocument,
  attentionTransformerDocument,
  trainingProcessDocument,
  optimizationDocument,
  pretrainingDocument,
  postTrainingMethodsDocument,
  inferenceDocument,
  contextEngineeringDocument,
  answerVariationDocument,
  ragPrerequisitesDocument,
  ragDocument,
  vectorDatabaseDocument,
  chunkingDocument,
  finetuneVsRagDocument,
  memorySystemsDocument,
  evaluationDocument,
  evaluatingAiSystemsDocument,
  capabilityBoundaryDocument,
  modernAiProductSystemsDocument,
  gptToAgentDocument,
  applicationsDocument,
  toolUseDocument,
  workflowVsAgentDocument,
  productTechStackDocument,
].map(enrichDocument);

const documentMap = new Map(
  readyDocuments.map((document) => [document.slug.join("/"), document]),
);

export function getDocumentBySlug(slug: string[]) {
  return documentMap.get(slug.join("/"));
}

export function getDocumentPath(slug: string[]) {
  return `/docs/${slug.join("/")}`;
}

export function getAdjacentDocuments(slug: string[]) {
  const currentIndex = readyDocuments.findIndex(
    (document) => document.slug.join("/") === slug.join("/"),
  );

  if (currentIndex === -1) {
    return { previous: null, next: null, index: 0, total: readyDocuments.length };
  }

  return {
    previous: readyDocuments[currentIndex - 1] ?? null,
    next: readyDocuments[currentIndex + 1] ?? null,
    index: currentIndex + 1,
    total: readyDocuments.length,
  };
}

export function getModuleById(moduleId: string) {
  return curriculumModules.find((module) => module.id === moduleId);
}
