import type { DocumentPage } from "@/content/schema";

export const ragPrerequisitesDocument: DocumentPage = {
  slug: ["rag", "why-rag-requires-embedding-and-retrieval"],
  moduleId: "rag",
  title: "学 RAG 前，为什么要先懂 Embedding、向量相似度和检索",
  summary:
    "RAG 看起来像“先搜再答”，但真正决定你能不能看懂它的，是前面的 Embedding、向量相似度、召回和重排这些基础。",
  description:
    "如果这些前置概念没有立住，RAG 很容易被学成一个流程图黑箱。先把表示与检索补清楚，再读 RAG，理解会顺很多。",
  readingTime: "7 分钟",
  level: "入门",
  order: 18,
  prerequisites: ["建议先读向量与矩阵、Embedding 是什么。"],
  outcomes: [
    "知道 RAG 本质上依赖表示与检索，而不只是生成。",
    "理解 Embedding、召回、重排在链路里的职责分工。",
    "拿到一条更顺的 RAG 学习顺序。",
  ],
  takeaway: "先有表示和检索能力，RAG 才成立；不是先有 RAG，再回头补这些基础。",
  sections: [
    {
      id: "why-prerequisites",
      title: "为什么 RAG 不能脱离前置概念单独学",
      summary: "因为它不是独立黑箱，而是几种能力拼起来的系统。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "很多人第一次看 RAG，会把它理解成“模型回答前先查一下资料”。这句话没有错，但太粗了，因为它跳过了一个关键问题：系统到底怎么知道哪些资料和当前问题更相关。",
            "答案不在生成模型本身，而在前面的表示与检索链路。问题要先变成向量，文档片段也要先变成向量，系统才能比较谁更接近谁，再决定把哪些证据送进上下文。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一句话理解",
          content: ["RAG 的“R”不是装饰，它成立的前提是系统已经具备语义表示和检索能力。"],
        },
      ],
    },
    {
      id: "core-concepts",
      title: "读 RAG 前，至少先立住这四个概念",
      summary: "少一个，后面都会开始糊。",
      blocks: [
        {
          type: "cards",
          title: "四个关键前置概念",
          items: [
            {
              title: "Embedding",
              description: "先把文本变成可比较的向量，否则系统根本不知道“相关”该怎么计算。",
            },
            {
              title: "向量相似度",
              description: "理解为什么语义接近的内容会在空间里更靠近，以及相似度到底在比较什么。",
            },
            {
              title: "召回",
              description: "先从大库里筛出一批可能相关的候选片段，而不是一步就找到唯一正确答案。",
            },
            {
              title: "重排",
              description: "在小范围候选里再做更细的排序，否则最关键的证据不一定排在前面。",
            },
          ],
        },
        {
          type: "comparison",
          title: "常见误解",
          columns: ["容易形成的误解", "更准确的理解"],
          rows: [
            {
              label: "RAG 就是联网搜索",
              values: ["像是在回答前去网上搜一下。", "核心是把问题和文档映射到同一语义空间，再做受控检索。"],
            },
            {
              label: "向量数据库等于 RAG",
              values: ["有了向量库就算搭好了。", "向量数据库只是其中一层，前后还有切块、重排和上下文组装。"],
            },
          ],
        },
      ],
    },
    {
      id: "reading-path",
      title: "更顺的 RAG 学习顺序",
      summary: "先学“为什么能找到”，再学“找到以后怎么用”。",
      blocks: [
        {
          type: "steps",
          title: "推荐路径",
          items: [
            {
              title: "先读向量与 Embedding",
              description: "先把文本如何进入向量空间这件事弄清楚。",
            },
            {
              title: "再读向量检索、召回和重排",
              description: "先理解系统为什么能从知识库里找到更相关的片段。",
            },
            {
              title: "然后再读 RAG 主流程",
              description: "这时你看到的就不是流程图，而是一条有因果关系的系统链路。",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "如果你就是冲着 RAG 来的",
          content: ["不要直接从“RAG 是什么”开始，至少先补 Embedding 和这篇桥梁文。"],
        },
      ],
    },
  ],
  faq: [
    {
      question: "是不是读完 Embedding 就等于读完 RAG 前置了？",
      answer: ["还不够。Embedding 解决的是表示问题，但 RAG 还依赖召回、重排、切块和上下文拼接。"],
    },
    {
      question: "为什么很多 demo 看起来不需要讲这些？",
      answer: ["因为 demo 往往把文档规模和检索复杂度都压得很低。真实系统里，这些前置概念会直接决定效果。"],
    },
    {
      question: "这篇之后最适合接哪一篇？",
      answer: ["建议先接“RAG 是什么”，再读“向量数据库与重排”和“文档为什么要切块”。"],
    },
  ],
  related: [
    { title: "Embedding 是什么", slug: ["data", "embedding"] },
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "向量数据库与重排", slug: ["rag", "vector-database-and-reranking"] },
  ],
};
