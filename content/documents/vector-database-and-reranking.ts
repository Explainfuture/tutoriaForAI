import type { DocumentPage } from "@/content/schema";

export const vectorDatabaseDocument: DocumentPage = {
  slug: ["rag", "vector-database-and-reranking"],
  moduleId: "rag",
  title: "向量数据库与重排，检索系统为什么不只是“算个相似度”",
  summary:
    "RAG 最难的部分往往不在“能不能搜到”，而在“能不能稳定搜到对的内容并把排序排好”。向量数据库、召回策略和重排模型共同决定了这条链路的质量。",
  description:
    "很多入门文章把 RAG 讲成“问题向量化后去数据库查一下”，但真实工程里至少还要面对切片粒度、索引结构、混合检索、重排质量、上下文拼接和评测回归这些问题。",
  readingTime: "14 分钟",
  level: "入门",
  order: 18,
  prerequisites: ["建议先读 RAG 是什么和 Embedding 是什么。"],
  outcomes: [
    "理解向量数据库在 RAG 系统里的职责边界。",
    "知道召回和重排为什么通常要分两层做。",
    "理解 ANN 索引是在效率和精度之间做什么权衡。",
    "能识别一个检索系统最常见的失真点在哪里。",
  ],
  takeaway:
    "检索质量从来不只是向量化质量，它取决于切片、索引、召回、混合策略、重排和上下文组装的整条链路。",
  sections: [
    {
      id: "why-not-enough",
      title: "为什么“算相似度”远远不够",
      summary: "因为真实检索关心的是证据质量，而不是只找最近邻。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "向量相似度只能回答“在当前表示空间里哪些片段更接近问题”。但业务上真正关心的是：这些片段是否包含完整证据、是否可信、是否覆盖用户问题中的关键条件。",
            "这也是为什么很多 RAG demo 看起来能跑，一进真实场景就答偏。问题往往不是模型不会说，而是检索系统先把错误、残缺或排序不佳的证据送进了上下文。",
          ],
        },
      ],
    },
    {
      id: "retrieval-stack",
      title: "一条像样的检索链路通常长什么样",
      summary: "向量数据库只是其中一层，不是整套系统。",
      blocks: [
        {
          type: "steps",
          title: "常见处理流程",
          items: [
            { title: "文档切片", description: "先把原始文档拆成适合检索的片段，避免太长或太碎。" },
            { title: "生成向量", description: "用 embedding 模型把片段映射到语义空间。" },
            { title: "建立索引并召回", description: "向量数据库负责高效存储和近邻检索。" },
            { title: "混合检索", description: "把向量召回和关键词召回结合，兼顾语义相似和精确术语。" },
            { title: "重排", description: "对小范围候选做更精细的相关性判断，让真正有用的证据排到前面。" },
            { title: "拼接上下文", description: "把最有价值的证据组织成 prompt，交给生成模型。" },
          ],
        },
      ],
    },
    {
      id: "index-and-ann",
      title: "向量数据库到底在做什么工程工作",
      summary: "它的价值不只是“存向量”，更关键是高效近似搜索。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果你每次查询都把问题向量和全库所有向量逐个比较，数据一大就会完全不可用。向量数据库真正解决的是：如何在大规模向量集合里快速找到“足够接近”的候选。",
            "这通常依赖近似最近邻搜索，也就是 ANN。像 HNSW、IVF、PQ 这类索引，本质上都是在搜索速度、内存占用和召回精度之间做权衡。工程上没有唯一最优解，只有更适合当前数据规模和延迟预算的选择。",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "一个常见误区",
          content: [
            "向量数据库不是“比 MySQL 更高级的数据库”。它解决的是高维向量近邻搜索问题，而不是替代所有结构化数据系统。很多真实系统里，两者是并存的。",
          ],
        },
      ],
    },
    {
      id: "roles",
      title: "向量召回、关键词搜索、重排模型分别在做什么",
      summary: "不要把它们混成一个模糊的“检索模块”。",
      blocks: [
        {
          type: "comparison",
          title: "三类能力的分工",
          columns: ["主要优势", "主要短板"],
          rows: [
            { label: "向量召回", values: ["擅长语义相似、同义改写和自然语言表达差异。", "可能召回语义像但关键事实不对的片段。"] },
            { label: "关键词搜索", values: ["对编号、专有名词、精确术语非常稳。", "对语义改写和隐式表达不够敏感。"] },
            { label: "重排模型", values: ["能在小候选集上更精细地理解问题与文档关系。", "计算更贵，不适合对全库直接使用。"] },
          ],
        },
        {
          type: "paragraph",
          content: [
            "因此很多系统都会采用“先粗召回，再精排”的两段式设计。第一层追求高召回，不漏掉可能相关的证据；第二层追求高精度，把真正最有用的内容排到前面。",
          ],
        },
      ],
    },
    {
      id: "pitfalls",
      title: "RAG 检索系统最常见的坑",
      summary: "很多幻觉，其实在进入生成阶段之前就已经埋下了。",
      blocks: [
        {
          type: "list",
          items: [
            "切片太大，多个主题混在一起，召回后难以精确引用。",
            "切片太小，关键上下文被拆散，模型看到的是碎片证据。",
            "只做向量召回，不补关键词检索，导致编号、术语和实体名找不准。",
            "召回数量过多，把噪声一起塞进上下文，反而冲淡真正相关内容。",
            "重排缺失或质量差，导致“擦边相关”的文档排在真正证据前面。",
            "文档更新后没有及时重建向量和索引，系统持续引用过期信息。",
          ],
        },
      ],
    },
    {
      id: "how-to-evaluate",
      title: "检索链路应该怎么评测",
      summary: "如果不单独评检索，你很难知道问题出在召回还是生成。",
      blocks: [
        {
          type: "cards",
          title: "几个实用评测视角",
          items: [
            { title: "Recall@k", description: "相关文档有没有进入前 k 个候选，先看系统会不会漏。" },
            { title: "MRR / nDCG", description: "相关结果排得靠不靠前，衡量排序质量。" },
            { title: "引用命中率", description: "生成答案实际引用的证据是否真的来自正确文档。" },
            { title: "失败案例回流", description: "把线上答偏的真实问题沉淀回测试集，避免同类错误反复出现。" },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "有了向量数据库，是不是就不需要关键词搜索了？",
      answer: ["通常不是。专有名词、编号、日期、错误码这类精确匹配场景，关键词搜索往往仍然很重要，所以很多系统会做混合检索。"],
    },
    {
      question: "重排是不是必须的？",
      answer: ["小规模 demo 未必必须，但一旦文档量增大、问题复杂度提高，重排通常能明显提升前几条结果的质量，是把“能用”变成“稳定可用”的关键环节。"],
    },
    {
      question: "为什么检索看起来相关，回答还是错？",
      answer: ["可能是切片不完整、排序靠后、上下文拼接顺序不好，或者生成模型没有正确使用证据。检索相关不等于证据就足够支撑最终回答。"],
    },
  ],
  related: [
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "Chunking 为什么决定 RAG 上限", slug: ["rag", "chunking-for-rag"] },
  ],
  sources: [
    {
      title: "Dense Passage Retrieval for Open-Domain Question Answering",
      href: "https://arxiv.org/abs/2004.04906",
      kind: "paper",
      note: "DPR 是现代 dense retrieval 的代表性工作，适合理解向量召回在问答系统中的位置。",
    },
    {
      title: "Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs",
      href: "https://arxiv.org/abs/1603.09320",
      kind: "paper",
      note: "HNSW 论文，帮助理解向量数据库为什么能在大规模场景下做近似近邻搜索。",
    },
    {
      title: "ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT",
      href: "https://arxiv.org/abs/2004.12832",
      kind: "paper",
      note: "说明为什么在粗召回之后，还需要更细粒度的相关性建模和重排。",
    },
  ],
};
