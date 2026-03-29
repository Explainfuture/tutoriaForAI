import type { DocumentPage } from "@/content/schema";

export const ragDocument: DocumentPage = {
  slug: ["rag", "what-is-rag"],
  moduleId: "rag",
  title: "RAG 是什么，为什么要让模型先检索再生成",
  summary:
    "RAG 的核心不是让模型“变聪明”，而是让它在回答前先拿到更相关、更新、可引用的外部材料，再基于这些材料生成答案。",
  description:
    "当模型参数里没有最新事实、企业私有知识或精确证据时，RAG 往往比盲目微调更直接、更可控。它本质上是在给生成模型接一条外部证据通道。",
  readingTime: "12 分钟",
  level: "入门",
  order: 9,
  prerequisites: ["建议先读“学 RAG 前，为什么要先懂 Embedding、向量相似度和检索”以及推理与采样参数。"],
  outcomes: [
    "理解 RAG 是检索增强生成，而不是把知识写回参数。",
    "知道查询向量、召回、重排、上下文拼接和生成的基本流程。",
    "理解 RAG 更适合补知识和证据，不直接解决所有推理问题。",
    "知道一个 RAG 系统最常见的失败点在哪里。",
  ],
  takeaway:
    "RAG 不是替代模型，而是在模型外接了一层可更新、可追溯的知识获取机制。它提升的核心是事实支持和知识新鲜度。",
  sections: [
    {
      id: "why-rag",
      title: "为什么需要 RAG",
      summary: "因为模型参数不是实时知识库，也不是企业文档仓库。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "只靠模型参数回答问题，有三个常见问题：知识可能过时，企业私有文档不在训练集里，回答时也不一定能明确引用证据。尤其在政策、产品文档、客服知识库、内部制度这类场景里，这几个问题会直接影响可用性。",
            "RAG 的思路是，先把问题转成可检索表示，到外部知识库中找最相关的片段，再把这些片段连同问题一起送进模型。这样模型不必完全靠参数记忆，而是可以“看着资料回答”。",
          ],
        },
        {
          type: "visual",
          visual: "rag-pipeline",
          caption: "问题先检索证据，再把证据送入生成阶段。这比单纯依赖参数记忆更适合知识密集型场景。",
        },
      ],
    },
    {
      id: "vector-intuition",
      title: "为什么向量能帮你找到相关知识",
      summary: "因为相似语义通常会在表示空间里靠得更近。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果“中国、首都、北京”和“英国、首都、伦敦”在语义关系上相似，那么它们在向量空间里的相对结构也往往呈现出相近模式。Embedding 模型就是在把文本压缩成这种可比较的表示。",
            "RAG 不是在做某种神奇的知识公式推导，而是在利用这种语义邻近性，把和问题最相关的文档片段先召回出来。之后模型再基于这些片段组织答案。",
          ],
        },
        {
          type: "connections",
          title: "RAG 里几层关键连接",
          items: [
            { from: "问题文本", to: "查询向量", relationship: "把自然语言问题映射到向量空间。" },
            { from: "查询向量", to: "候选文档片段", relationship: "在外部索引里检索语义相近内容。" },
            { from: "候选文档片段", to: "最终答案", relationship: "把证据注入上下文，约束生成结果。" },
          ],
        },
      ],
    },
    {
      id: "rag-pipeline-details",
      title: "把 RAG 拆开看，它其实是一整条证据链路",
      summary: "生成只是最后一步，前面的每一环都可能决定结果。",
      blocks: [
        {
          type: "steps",
          title: "典型 RAG 流程",
          items: [
            { title: "文档准备", description: "把知识源切片、清洗、加元数据，变成适合检索的单位。" },
            { title: "索引构建", description: "为片段生成 embedding，并建立向量索引或混合索引。" },
            { title: "查询改写与召回", description: "把用户问题转成检索友好的形式，找出可能相关的候选。" },
            { title: "重排", description: "在小范围候选里重新判断问题与文档的真实相关性。" },
            { title: "上下文组装", description: "把最有价值的证据按顺序拼进 prompt，而不是机械堆叠全文。" },
            { title: "受证据约束的生成", description: "模型基于提供的材料回答，并最好给出引用或依据。" },
          ],
        },
      ],
    },
    {
      id: "benefits-and-limits",
      title: "RAG 能解决什么，不能解决什么",
      summary: "它擅长补知识和证据，不是万能补丁。",
      blocks: [
        {
          type: "comparison",
          title: "RAG 的边界",
          columns: ["更适合", "不直接解决"],
          rows: [
            { label: "知识更新", values: ["最新文档、企业知识、政策库、产品手册。", "模型底层推理能力本身不足。"] },
            { label: "可追溯性", values: ["可以给出引用片段、来源和证据。", "来源本身质量差或冲突的问题。"] },
            { label: "成本灵活性", values: ["相比全量微调，通常更容易更新和维护。", "检索链路本身新增的工程复杂度。"] },
            { label: "事实性", values: ["有机会显著提升知识密集型回答。", "模型对证据的误读、过度总结和遗漏。"] },
          ],
        },
      ],
    },
    {
      id: "failure-modes",
      title: "一个 RAG 系统最常见的失败模式",
      summary: "很多“模型幻觉”，根源其实发生在生成之前。",
      blocks: [
        {
          type: "list",
          items: [
            "召回阶段没把真正相关的文档找出来。",
            "文档切片太碎或太杂，模型拿到的是残缺证据。",
            "重排缺失，导致擦边相关内容排在真正证据前面。",
            "上下文组装太拥挤，把噪声也一起塞给模型。",
            "模型没有被明确要求只基于证据回答，仍按参数记忆自由发挥。",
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
      answer: ["不会。检索错、切片差、重排弱、提示词设计差、模型总结失真，都仍然可能导致幻觉。"],
    },
    {
      question: "什么时候优先考虑 RAG，而不是微调？",
      answer: ["当问题主要是知识更新、私有文档接入、可引用性和维护灵活性时，RAG 通常更优先；如果问题主要是行为风格、任务格式或专项能力塑形，再考虑微调。"],
    },
  ],
  related: [
    { title: "学 RAG 前，为什么要先懂 Embedding、向量相似度和检索", slug: ["rag", "rag-prerequisites"] },
    { title: "向量数据库与重排，检索系统为什么不只是“算个相似度”", slug: ["rag", "vector-database-and-reranking"] },
  ],
  sources: [
    {
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      href: "https://arxiv.org/abs/2005.11401",
      kind: "paper",
      note: "RAG 原始代表性论文，是理解“先检索再生成”范式的起点。",
    },
    {
      title: "Dense Passage Retrieval for Open-Domain Question Answering",
      href: "https://arxiv.org/abs/2004.04906",
      kind: "paper",
      note: "帮助理解现代 RAG 中 dense retrieval 的基础角色。",
    },
  ],
};
