import type { DocumentPage } from "@/content/schema";

export const attentionTransformerDocument: DocumentPage = {
  slug: ["architecture", "attention-and-transformer"],
  moduleId: "architecture",
  title: "Attention 与 Transformer，为什么它成了大模型的主干结构",
  summary:
    "Transformer 之所以重要，不只是因为它“更大”，而是因为 Attention 让模型能更灵活地看上下文、做并行计算并建立长距离依赖。",
  description:
    "在大模型时代，Transformer 几乎成了默认底座。真正值得理解的不是术语本身，而是它为什么比更早的序列模型更适合语言任务。",
  readingTime: "12 分钟",
  level: "入门",
  order: 10,
  prerequisites: ["建议先读神经网络、层与参数，以及向量与矩阵。"],
  outcomes: [
    "理解 Attention 的核心任务是让 token 有条件地关注其他 token。",
    "知道 Transformer 为什么能并行、高效地处理长序列。",
    "能把 Transformer 放回“表示 + 关系建模 + 生成”的主线里理解。",
  ],
  takeaway: "Transformer 的关键突破，是用 Attention 更灵活地建模上下文关系，并让训练更适合大规模并行。",
  sections: [
    {
      id: "why-attention",
      title: "为什么语言任务需要 Attention",
      summary: "因为一个词的含义常常取决于它和别的词之间的关系。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "在语言里，单个 token 的意义很少是孤立的。比如代词指代谁、一个形容词修饰哪个对象、一个否定词作用在哪一段，通常都要结合更远的上下文看。",
            "Attention 的核心直觉就是：当前 token 在生成或理解时，不必平均看待所有上下文，而是可以动态分配“关注权重”。",
          ],
        },
        {
          type: "cards",
          title: "Attention 解决的三个问题",
          items: [
            { title: "看关系", description: "让 token 与其他 token 建立条件关联，而不是只看局部邻居。" },
            { title: "看远处", description: "长距离信息也能进入当前表示，不必只靠短期记忆传递。" },
            { title: "看重点", description: "不同位置的重要性不一样，模型可以按任务需要分配权重。" },
          ],
        },
      ],
    },
    {
      id: "transformer-stack",
      title: "Transformer 在结构上做了什么",
      summary: "它不是只有 Attention，而是一整套适合大规模训练的组织方式。",
      blocks: [
        {
          type: "visual",
          visual: "neural-network-stack",
          caption: "把层堆起来并不新鲜，Transformer 的关键在于每层内部如何处理上下文关系。",
        },
        {
          type: "list",
          title: "理解 Transformer 时可以抓住的几个部件",
          items: [
            "Embedding：先把 token 变成向量表示。",
            "位置编码：告诉模型顺序信息，不然它只看到一堆向量。",
            "多头 Attention：让模型从不同关系视角同时观察上下文。",
            "前馈层：对每个位置再做非线性变换，增强表达能力。",
            "残差与归一化：帮助深层网络更稳定地训练。",
          ],
        },
      ],
    },
    {
      id: "why-transformer-won",
      title: "为什么它成为大模型时代主流",
      summary: "因为它既能学复杂关系，又适合扩展规模。",
      blocks: [
        {
          type: "comparison",
          title: "Transformer 的优势",
          columns: ["带来的收益", "对应代价"],
          rows: [
            { label: "并行训练", values: ["比逐步串行处理的结构更适合 GPU 大规模并行。", "长序列时显存和计算开销会明显增加。"] },
            { label: "长距离依赖", values: ["更容易把远距离上下文纳入当前判断。", "上下文越长，注意力计算成本越高。"] },
            { label: "可扩展性", values: ["层数、宽度、数据量、算力都能一起放大。", "训练成本也会急剧上升。"] },
            { label: "通用性", values: ["不只适合文本，也被迁移到多模态任务。", "不同任务通常还要配套额外工程设计。"] },
          ],
        },
      ],
    },
    {
      id: "common-misunderstandings",
      title: "几个容易误解的点",
      summary: "知道这些，能避免把 Attention 神化。",
      blocks: [
        {
          type: "list",
          items: [
            "误解 1：有了 Attention 就等于模型真的理解了语义。Attention 更像一种关系建模机制，不是理解本身。",
            "误解 2：Transformer 强只是因为参数大。规模重要，但结构为什么能承载规模同样关键。",
            "误解 3：Attention 就是解释性。注意力权重能提供线索，但不等于完整可解释机制。",
            "误解 4：所有 AI 系统都必须用 Transformer。任务简单或结构化场景下，并不一定。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "多头 Attention 里的“多头”是在做什么？",
      answer: ["可以把它理解成从不同关系视角同时看上下文，例如有的头更关注位置关系，有的更关注语义关联。"],
    },
    {
      question: "Transformer 为什么上下文越长越贵？",
      answer: ["因为每个位置都可能和其他很多位置发生注意力计算，序列拉长后成本会快速上升。"],
    },
    {
      question: "这一页后适合接什么？",
      answer: ["建议接训练到底在训练什么，再读梯度下降与优化。结构明白之后，就该看它怎么被真正训练起来。"],
    },
  ],
  related: [
    { title: "训练到底在训练什么", slug: ["training", "what-training-optimizes"] },
    { title: "梯度下降与优化", slug: ["training", "gradient-descent-and-optimization"] },
  ],
};
