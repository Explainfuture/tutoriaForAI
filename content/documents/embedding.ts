import type { DocumentPage } from "@/content/schema";

export const embeddingDocument: DocumentPage = {
  slug: ["data", "embedding"],
  moduleId: "data",
  title: "Embedding 是什么，为什么文本不能直接交给模型",
  summary: "Embedding 把离散文本映射成连续向量，让系统能够计算“谁和谁更接近”。",
  description: "理解 Embedding，等于理解文本为什么要先变成向量，以及 RAG 为什么总绕不开语义搜索。",
  readingTime: "12 分钟",
  level: "入门",
  order: 3,
  prerequisites: ["建议先读向量与矩阵。"],
  outcomes: [
    "知道 Embedding 是表示，不是直接回答问题的模型。",
    "理解为什么语义相似可以转成向量距离。",
    "知道 Embedding 模型和大语言模型分工不同。",
  ],
  takeaway: "Embedding 的核心价值，不是替你回答，而是先把“谁和谁相关”算出来。",
  sections: [
    {
      id: "what-it-is",
      title: "它是什么",
      summary: "把文本映射到可比较的语义空间。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "Embedding 的核心目标，是把原本离散的文本表示成连续向量。这样模型和检索系统就能比较两段内容是否在语义上接近。",
            "你可以先把它理解成“给一段文本一个坐标”。内容越接近，通常坐标也越接近。",
          ],
        },
        {
          type: "visual",
          visual: "embedding-analogy",
          caption: "像“中国-首都-北京”和“英国-首都-伦敦”这样的关系，能帮助你直觉理解语义空间。",
        },
        {
          type: "cards",
          title: "你最常见到 Embedding 的地方",
          items: [
            { title: "大模型内部", description: "Token 进入 Transformer 前会先变成向量。" },
            { title: "RAG 检索", description: "问题和文档都先被向量化，再做相似度搜索。" },
            { title: "推荐系统", description: "用户和内容都放进同一空间做匹配。" },
          ],
        },
      ],
    },
    {
      id: "why-it-matters",
      title: "为什么需要它",
      summary: "因为文本本身不能直接参与模型底层计算。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "模型底层擅长的是矩阵运算，而不是直接读字符串。把“猫”和“狗”看成两个词本身，并不能自动表达它们都和“动物”有关。",
            "Embedding 的作用，就是把这种“语义接近性”变成可以计算的几何关系。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "不是数字化就够了",
          content: ["简单把文本编号成 1、2、3 并不能表达语义，真正有用的是向量之间保留了“谁更像谁”的结构。"],
        },
      ],
    },
    {
      id: "how-it-works",
      title: "它怎么工作",
      summary: "训练让语义接近的内容在空间里靠近。",
      blocks: [
        {
          type: "steps",
          title: "从文本到语义空间的最短流程",
          items: [
            { title: "输入文本", description: "词、句子或文档先进入表示模型。" },
            { title: "映射成向量", description: "模型输出一个高维向量表示。" },
            { title: "比较距离", description: "用余弦相似度或点积判断接近程度。" },
          ],
        },
      ],
    },
    {
      id: "differences",
      title: "它和相邻概念的区别",
      summary: "Embedding 常被误认为大模型的一部分或向量数据库本身。",
      blocks: [
        {
          type: "comparison",
          title: "高频混淆对比",
          columns: ["左边概念", "右边概念"],
          rows: [
            { label: "Token vs Embedding", values: ["Token 是离散单位。", "Embedding 是 Token 的向量表示。"] },
            { label: "Embedding 模型 vs 大语言模型", values: ["前者主要输出向量。", "后者主要输出文本。"] },
            { label: "Embedding vs 向量数据库", values: ["Embedding 是表示。", "向量数据库负责存和检索这些表示。"] },
            { label: "关键词搜索 vs 向量搜索", values: ["关键词搜索看字面。", "向量搜索更关心语义接近。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "Embedding 一定是高维向量吗？", answer: ["通常是，因为更高维空间更容易容纳复杂语义关系，但并不是越高越好。"] },
    { question: "为什么向量相似度常用余弦相似度？", answer: ["因为很多场景更关心方向是否接近，而不是长度本身。"] },
    { question: "读完后先接什么？", answer: ["建议继续读 Token 与分词，以及 RAG。"] },
  ],
  related: [
    { title: "Token 与分词是什么", slug: ["data", "tokens-and-tokenization"] },
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
  ],
};
