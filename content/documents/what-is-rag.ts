import type { DocumentPage } from "@/content/schema";

export const ragDocument: DocumentPage = {
  slug: ["rag", "what-is-rag"],
  moduleId: "rag",
  title: "RAG 是什么，为什么要让模型先检索再生成",
  summary:
    "RAG 的核心不是让模型更聪明，而是让它在回答前先拿到更相关、更新的外部材料，再基于这些材料生成答案。",
  description:
    "当模型参数里没有最新事实、业务私有知识或精确证据时，RAG 往往比盲目微调更直接、更可控。",
  readingTime: "10 分钟",
  level: "入门",
  order: 9,
  prerequisites: ["建议先读 Embedding、推理与采样参数。"],
  outcomes: [
    "理解 RAG 是检索增强生成，而不是把知识写回参数。",
    "知道向量检索、召回、拼接上下文和生成的基本流程。",
    "能理解为什么“中国-首都-北京 / 英国-首都-伦敦”这种例子适合用来建立向量相似性的直觉。",
  ],
  takeaway: "RAG 让模型先找到相关资料，再带着资料回答，从而提升事实性和可追溯性。",
  sections: [
    {
      id: "why-rag",
      title: "为什么需要 RAG",
      summary: "因为模型参数不是实时知识库，也不是企业文档仓库。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "只靠模型参数回答问题，有三个常见问题：知识可能过时，企业私有文档不在训练集里，回答时也不一定能明确引用证据。",
            "RAG 的思路是，把问题先转成向量，到外部知识库里找最相关的片段，再把这些片段连同问题一起交给模型生成答案。",
          ],
        },
        {
          type: "visual",
          visual: "rag-pipeline",
          caption: "问题先检索证据，再把证据送进生成阶段。这比单纯“靠记忆回答”更适合知识密集场景。",
        },
      ],
    },
    {
      id: "vector-intuition",
      title: "为什么向量能帮你找到相关知识",
      summary: "因为相似语义会在向量空间里靠得更近。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "你提到的例子很适合直觉理解：如果“中国、首都、北京”和“英国、首都、伦敦”在语义关系上相似，那么它们在向量空间里的相对结构也会呈现出相近模式。",
            "RAG 不是直接做知识推理等式，而是利用这种语义邻近性，把与问题最相关的文档片段先召回出来。",
          ],
        },
        {
          type: "connections",
          title: "RAG 里几层关键连接",
          items: [
            { from: "问题文本", to: "查询向量", relationship: "把自然语言问题映射到向量空间。" },
            { from: "查询向量", to: "相似文档片段", relationship: "在向量数据库中检索邻近内容。" },
            { from: "相关片段", to: "生成答案", relationship: "把检索到的证据注入上下文，辅助回答。" },
          ],
        },
      ],
    },
    {
      id: "benefits-and-limits",
      title: "RAG 能解决什么，不能解决什么",
      summary: "它提升的是知识注入和证据支持，不是所有能力问题。",
      blocks: [
        {
          type: "comparison",
          title: "RAG 的边界",
          columns: ["更适合", "不直接解决"],
          rows: [
            { label: "知识更新", values: ["最新文档、企业知识、政策库。", "模型逻辑推理能力不足。"] },
            { label: "可追溯性", values: ["可以给出引用片段或来源。", "来源本身质量差的问题。"] },
            { label: "成本", values: ["相比全量微调，常更灵活。", "检索链路本身的工程复杂度。"] },
            { label: "准确性", values: ["有机会显著提升事实回答。", "召回错文档时的误导风险。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "RAG 会把新知识写进模型参数里吗？",
      answer: ["通常不会。它是在回答前临时把外部知识取回来塞进上下文，而不是改写底层权重。"],
    },
    {
      question: "有了 RAG 就不会幻觉吗？",
      answer: ["不会。检索错、切片差、提示词设计差、模型总结错误，都仍然可能导致幻觉。"],
    },
    {
      question: "下一步推荐读什么？",
      answer: ["建议继续读模型评估与现实问题，理解即使接了 RAG，也仍要系统评估可靠性和成本。"],
    },
  ],
  related: [
    { title: "Embedding 是什么", slug: ["data", "embedding"] },
    { title: "模型怎么评估，为什么会幻觉、偏见，而且训练这么贵", slug: ["evaluation", "model-evaluation-hallucination-cost"] },
  ],
};
