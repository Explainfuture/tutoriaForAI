import type { DocumentPage } from "@/content/schema";

export const vectorDatabaseDocument: DocumentPage = {
  slug: ["rag", "vector-database-and-reranking"],
  moduleId: "rag",
  title: "向量数据库与重排，检索系统为什么不只是“算个相似度”",
  summary:
    "RAG 真正难的部分，往往不在“能不能搜到”，而在“能不能稳定搜到对的内容并把排序排好”。向量数据库与重排就是这条链路里的核心部件。",
  description:
    "很多入门文章把 RAG 讲成“问题向量化后去数据库查一下”，但真实工程里至少还要面对切片策略、召回范围、混合检索、重排质量和上下文拼接这些问题。",
  readingTime: "11 分钟",
  level: "入门",
  order: 18,
  prerequisites: ["建议先读 RAG 是什么和 Embedding 是什么。"],
  outcomes: [
    "理解向量数据库在 RAG 系统里的职责边界。",
    "知道召回和重排为什么通常要分两层做。",
    "能识别一个检索系统常见的失真点在哪里。",
  ],
  takeaway: "检索质量不只是向量化质量，还取决于切片、索引、召回、重排和上下文组装的整条链路。",
  sections: [
    {
      id: "why-not-enough",
      title: "为什么“算相似度”还远远不够",
      summary: "因为真正的知识检索，不只是找近邻这么简单。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "向量相似度只能回答“在当前表示空间里，哪些片段看起来更接近问题”。但业务上真正关心的是：这些片段是否完整、是否可信、是否覆盖了用户真正需要的关键条件。",
            "这也是为什么很多 RAG demo 看起来能跑，到了真实场景却总是答偏。问题可能并不出在模型，而是检索系统把错误或不完整的证据送进了上下文。",
          ],
        },
      ],
    },
    {
      id: "retrieval-stack",
      title: "一条像样的检索链路通常长什么样",
      summary: "向量数据库只是其中一层。",
      blocks: [
        {
          type: "steps",
          title: "常见处理流程",
          items: [
            { title: "文档切片", description: "把原始文档拆成合适粒度的片段，避免太长或太碎。" },
            { title: "生成向量", description: "用 embedding 模型把片段映射到语义空间。" },
            { title: "建立索引并召回", description: "向量数据库负责高效存储和近邻检索。" },
            { title: "重排", description: "对初步召回结果再次精排，提升真正相关内容的排名。" },
            { title: "拼接上下文", description: "把最有价值的证据组织进 prompt，交给生成模型。" },
          ],
        },
      ],
    },
    {
      id: "roles",
      title: "向量数据库、关键词搜索、重排模型分别在做什么",
      summary: "不要把它们混成一个“检索模块”。",
      blocks: [
        {
          type: "comparison",
          title: "三类角色的分工",
          columns: ["主要优势", "主要短板"],
          rows: [
            { label: "向量数据库", values: ["擅长语义相似召回，适合处理表达不完全一致的问题。", "可能召回语义像但关键事实不对的片段。"] },
            { label: "关键词搜索", values: ["对精确术语、编号、专有名词很稳。", "对同义表达和语义改写不够敏感。"] },
            { label: "重排模型", values: ["能在小范围候选里更细致地判断相关性。", "计算更贵，不适合一开始就对全库使用。"] },
          ],
        },
      ],
    },
    {
      id: "pitfalls",
      title: "RAG 检索系统最常见的坑",
      summary: "很多幻觉，其实在进入生成阶段之前就埋下了。",
      blocks: [
        {
          type: "list",
          items: [
            "切片太大，单块里混了太多主题，召回后难以精确引用。",
            "切片太小，关键上下文被拆散，模型看到的证据不完整。",
            "只做向量检索，不处理关键词和结构化条件，导致精确事实丢失。",
            "召回后不重排，结果里相关和不相关内容混在一起。",
            "上下文窗口被低质量片段占满，真正有用的证据反而没进 prompt。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "有了向量数据库，还需要传统数据库吗？",
      answer: ["通常需要。向量数据库擅长语义检索，但结构化数据、权限关系和业务事务仍然更适合传统数据库。"],
    },
    {
      question: "重排一定是必要的吗？",
      answer: ["在知识密集、候选很多或要求较高准确率的场景里，通常很有价值。简单场景可以先不加。"],
    },
    {
      question: "这一页后推荐接什么？",
      answer: ["建议接模型怎么评估，为什么会幻觉、偏见，而且训练这么贵，再读怎么评测一个 AI 系统。检索系统搭好后，下一步就是评估可靠性。"],
    },
  ],
  related: [
    { title: "模型怎么评估，为什么会幻觉、偏见，而且训练这么贵", slug: ["evaluation", "model-evaluation-hallucination-cost"] },
    { title: "怎么评测一个 AI 系统", slug: ["evaluation", "evaluating-ai-systems"] },
  ],
};
