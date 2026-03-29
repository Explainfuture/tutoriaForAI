import type { DocumentPage } from "@/content/schema";

export const chunkingDocument: DocumentPage = {
  slug: ["rag", "why-chunking-matters-in-rag"],
  moduleId: "rag",
  title: "文档为什么要切块：Chunk 是怎么影响检索效果的",
  summary:
    "很多人理解 RAG 时会停在“文档向量化后去检索”。但真正决定效果的往往不是这条流程本身，而是文档在进入检索前被怎样切块。",
  description:
    "切块不是一个小工程细节，而是 RAG 系统里非常核心的设计点。切得太大、太小、太乱，都会直接拖垮召回质量和生成效果。",
  readingTime: "9 分钟",
  level: "入门",
  order: 20,
  prerequisites: ["建议先读 RAG 是什么、向量数据库与重排。"],
  outcomes: [
    "理解为什么文档不能整篇直接拿去检索。",
    "知道 chunk 大小、边界和语义完整性为什么重要。",
    "建立 chunk、embedding、召回和重排之间的整体关系。",
  ],
  takeaway:
    "RAG 的检索效果，很大程度上取决于文档切块是不是既保留语义完整性，又方便模型在有限上下文里拿到刚好够用的证据。",
  sections: [
    {
      id: "why-not-whole-doc",
      title: "为什么不能把整篇文档直接拿去检索",
      summary: "因为整篇太粗，既不利于召回，也不利于后续生成。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果一篇文档很长，你把整篇都做成一个向量，那么一个具体问题通常只和其中一小段真正相关。整篇向量会把很多无关内容混在一起，导致语义表示变钝，召回不够准。",
            "即使真的召回了整篇，把它整个塞进上下文也会浪费窗口，让模型在大量无关内容里自己找答案，最终影响生成质量。",
          ],
        },
      ],
    },
    {
      id: "too-big-too-small",
      title: "为什么切太大不行，切太小也不行",
      summary: "chunk 的难点就在于尺度平衡。",
      blocks: [
        {
          type: "comparison",
          title: "块大小的取舍",
          columns: ["切太大", "切太小"],
          rows: [
            {
              label: "召回表示",
              values: ["语义容易被很多无关信息稀释。", "语义上下文不完整，容易丢关键信息。"],
            },
            {
              label: "生成阶段",
              values: ["占窗口、带噪声。", "模型拿到的片段太碎，难以还原完整意思。"],
            },
            {
              label: "典型后果",
              values: ["召回命中了文档，但没命中真正有用的段。", "召回到了一堆半句、孤立句，证据拼不起来。"],
            },
          ],
        },
      ],
    },
    {
      id: "semantic-chunking",
      title: "为什么语义切块比机械切块更重要",
      summary: "切块最怕把一个完整意思从中间砍断。",
      blocks: [
        {
          type: "cards",
          title: "常见切块方式",
          items: [
            {
              title: "固定长度切块",
              description: "实现简单，但很容易把一个完整段落或规则拆断。",
            },
            {
              title: "按段落或标题切块",
              description: "更符合文档原始结构，通常比纯长度切块更稳。",
            },
            {
              title: "语义切块",
              description: "根据内容主题、段落关系或句意边界去切，更有利于保留完整语义单位。",
            },
          ],
        },
        {
          type: "paragraph",
          content: [
            "对用户来说，最理想的 chunk 不是“长度看起来差不多”，而是“刚好是一段完整可回答问题的证据单元”。这也是为什么很多成熟系统会结合标题层级、段落结构和语义边界一起切。",
          ],
        },
      ],
    },
    {
      id: "relation-to-reranking",
      title: "Chunk、Embedding、召回、重排之间是什么关系",
      summary: "切块不是独立步骤，它会一路影响后面的每一层。",
      blocks: [
        {
          type: "connections",
          title: "一条典型链路",
          items: [
            { from: "文档切块", to: "Embedding", relationship: "chunk 是被编码成向量的基本单位。" },
            { from: "Embedding", to: "初步召回", relationship: "向量相似度决定先召回哪些 chunk。" },
            { from: "初步召回", to: "重排", relationship: "重排模型再从候选里判断谁更相关。" },
            { from: "最终 chunk", to: "生成答案", relationship: "模型只能基于这些证据作答。" },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "一个关键事实",
          content: [
            "如果 chunk 本身切得差，后面的向量检索和重排再强，也很难把不存在的好证据“补出来”。",
          ],
        },
      ],
    },
    {
      id: "practical-advice",
      title: "给初学者最实用的几条建议",
      summary: "先做稳定版本，再谈更复杂优化。",
      blocks: [
        {
          type: "list",
          items: [
            "优先按文档自然结构切，比如标题、段落、小节，而不是只盯字符数。",
            "允许适度重叠，避免关键信息正好被切在边界上。",
            "把切块质量纳入评测，不要只测模型最后回答。",
            "遇到长表格、长规则、FAQ 这类结构时，切块策略要按文档类型调整。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "chunk 大小有没有标准答案？",
      answer: [
        "没有。最佳大小取决于文档类型、问题类型、Embedding 模型、重排策略和上下文预算。真正可靠的方法是通过评测调出来。",
      ],
    },
    {
      question: "有了重排模型，是不是 chunk 随便切都行？",
      answer: [
        "不行。重排只能在已有候选里做更细判断，如果原始 chunk 切坏了，候选本身就可能不包含完整证据。",
      ],
    },
    {
      question: "这篇后面建议接什么？",
      answer: [
        "建议接着看“什么时候该微调，什么时候该做 RAG”，再看“AI 里的记忆是什么”，你会更清楚知识增强和状态增强的边界。",
      ],
    },
  ],
  related: [
    { title: "向量数据库与重排，理解检索系统的工程细节", slug: ["rag", "vector-database-and-reranking"] },
    { title: "什么时候该微调，什么时候该做 RAG：知识问题和能力问题要分开处理", slug: ["rag", "when-to-finetune-vs-rag"] },
  ],
};
