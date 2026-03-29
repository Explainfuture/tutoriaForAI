import type { DocumentPage } from "@/content/schema";

export const attentionTransformerDocument: DocumentPage = {
  slug: ["architecture", "attention-and-transformer"],
  moduleId: "architecture",
  title: "Attention 与 Transformer，为什么它成了大模型的主干结构",
  summary:
    "Transformer 重要，不只是因为参数更大，而是因为 Attention 让模型能按条件查看上下文、并行处理序列，并在大规模训练中稳定扩展。",
  description:
    "大模型时代几乎绕不开 Transformer。真正值得理解的不是名词本身，而是：它为什么比更早的序列模型更适合语言，为什么它能扩展到今天这种规模，以及它又为什么会在长上下文上碰到新的成本问题。",
  readingTime: "14 分钟",
  level: "入门",
  order: 10,
  prerequisites: ["建议先读神经网络、层与参数，以及向量与矩阵。"],
  outcomes: [
    "理解 Attention 的核心是让 token 按条件关注其他 token。",
    "知道 Query、Key、Value 分别在表达什么角色。",
    "理解 Transformer 为什么适合并行训练和规模扩展。",
    "知道长上下文能力强的同时，注意力计算也会带来明显成本。",
  ],
  takeaway:
    "Transformer 的关键突破，是用 Attention 把上下文关系建模和大规模并行训练结合在一起，因此它成了现代大模型的默认主干。",
  sections: [
    {
      id: "why-attention",
      title: "为什么语言任务需要 Attention",
      summary: "因为一个词的含义往往取决于它和其他词之间的关系。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "在语言里，单个 token 的意义很少是孤立的。代词指代谁、否定作用在哪一段、一个词修饰哪一部分，都需要结合上下文关系来判断。只看局部邻居，常常不够。",
            "Attention 的核心直觉就是：当前 token 不必平均看待所有上下文，而是可以根据任务需要，把更多权重分给更相关的位置。这样模型就能动态地决定“现在该看哪里”。",
          ],
        },
        {
          type: "cards",
          title: "Attention 解决的三个问题",
          items: [
            { title: "看关系", description: "让 token 能直接和其他 token 建立条件关联，而不是只靠邻近位置传递信息。" },
            { title: "看远处", description: "长距离上下文也能参与当前判断，不必只依赖短期链式传递。" },
            { title: "看重点", description: "不同位置的重要性可以动态分配，而不是一刀切地平均处理。" },
          ],
        },
      ],
    },
    {
      id: "qkv-intuition",
      title: "Query、Key、Value 可以怎么直观理解",
      summary: "不是死记缩写，而是理解它们在匹配和取信息中的分工。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "可以把当前 token 想成在问一个问题，这个“问题向量”就是 Query。上下文里每个 token 都带着一个“我和哪些问题相关”的描述，这就是 Key；同时它们还携带着自己真正要提供的信息，这部分就是 Value。",
            "模型先用 Query 和各个 Key 算相似度，得到“应该多关注谁”的权重，再按这些权重把对应的 Value 聚合起来。这样一来，当前 token 的新表示就吸收了和它最相关的上下文信息。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一句直觉化定义",
          content: [
            "Attention 可以理解成：当前 token 先决定该向谁提问，再把那些位置提供的有用信息按权重混合回来。",
          ],
        },
      ],
    },
    {
      id: "transformer-stack",
      title: "Transformer 不只是 Attention，而是一整套组织方式",
      summary: "真正让它能扩展的，是层内组件和训练工程一起配合。",
      blocks: [
        {
          type: "list",
          title: "理解 Transformer 时可以抓住的几个部件",
          items: [
            "Embedding：先把 token 变成连续向量表示。",
            "位置编码：给模型补上顺序信息，否则它只看到一组向量集合。",
            "多头 Attention：从不同关系视角同时观察上下文，而不是只看一种相似度。",
            "前馈层：对每个位置继续做非线性变换，增强表示能力。",
            "残差连接与归一化：让深层堆叠更稳，帮助训练收敛。",
          ],
        },
        {
          type: "visual",
          visual: "neural-network-stack",
          caption: "Transformer 的关键不是“层堆得多”，而是每层内部如何用 Attention 处理上下文关系。",
        },
      ],
    },
    {
      id: "why-transformer-won",
      title: "为什么它最终赢了",
      summary: "因为它既擅长关系建模，又适合大规模并行计算。",
      blocks: [
        {
          type: "comparison",
          title: "Transformer 的优势与代价",
          columns: ["带来的收益", "对应代价"],
          rows: [
            { label: "并行训练", values: ["比逐步串行处理的结构更适合 GPU 和 TPU 并行。", "需要大量显存和高效工程实现。"] },
            { label: "长距离依赖", values: ["远距离上下文更容易直接参与当前表示。", "序列越长，注意力计算和内存成本越高。"] },
            { label: "可扩展性", values: ["层数、宽度、数据量、算力都能一起放大。", "训练成本和基础设施复杂度也会急剧上升。"] },
            { label: "统一性", values: ["文本、代码、图像、语音都能在相似框架下建模。", "不同模态仍需要专门的数据和工程适配。"] },
          ],
        },
      ],
    },
    {
      id: "limits-and-evolution",
      title: "Transformer 也不是没有问题",
      summary: "它的强项很明显，但长上下文、推理成本和记忆能力仍在持续演进。",
      blocks: [
        {
          type: "list",
          items: [
            "标准注意力对长序列的计算和显存成本会上升得很快。",
            "上下文变长后，模型不一定真的能稳定利用所有信息，仍需要上下文工程和检索配合。",
            "参数里学到的知识不是随时可更新的，所以很多系统会把 RAG、工具调用和外部记忆接进来。",
            "近年来大量工作都在优化 Attention 的效率、缓存机制和长上下文能力，但主干思想仍然是 Transformer。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Attention 是不是就是在找关键词？",
      answer: ["不是。它不是手工关键词匹配，而是在向量空间里根据当前任务动态计算相关性，能表达比字面匹配复杂得多的关系。"],
    },
    {
      question: "多头 Attention 的意义是什么？",
      answer: ["不同头可以从不同关系视角看上下文，例如语法、语义、位置或指代关系。它相当于让模型并行地用多种方式理解同一段序列。"],
    },
    {
      question: "Transformer 会不会被完全替代？",
      answer: ["局部模块和效率实现会持续变化，但到目前为止，现代大模型的主干思路仍主要建立在 Transformer 和 Attention 框架上。"],
    },
  ],
  related: [
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
    { title: "为什么“预测下一个 Token”会长出理解、知识与推理能力", slug: ["architecture", "next-token-capabilities"] },
  ],
  sources: [
    {
      title: "Attention Is All You Need",
      href: "https://arxiv.org/abs/1706.03762",
      kind: "paper",
      note: "Transformer 原始论文，是理解 Attention 与多头机制的核心起点。",
    },
    {
      title: "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
      href: "https://arxiv.org/abs/2205.14135",
      kind: "paper",
      note: "说明为什么 Transformer 的工程效率优化会成为长上下文和高吞吐场景的关键问题。",
    },
  ],
};
