import type { DocumentPage } from "@/content/schema";

export const vectorsMatricesDocument: DocumentPage = {
  slug: ["math", "vectors-and-matrices"],
  moduleId: "math",
  title: "向量与矩阵是什么，为什么 AI 离不开它们",
  summary: "向量描述一个对象，矩阵组织很多对象并定义统一变换。神经网络、Embedding、注意力计算几乎都建立在这两者之上。",
  description: "不用先学线性代数证明，也能理解它们为什么关键。重点是建立“表示 + 变换”的直觉。",
  readingTime: "11 分钟",
  level: "入门",
  order: 2,
  prerequisites: ["建议先读 AI、机器学习、深度学习和大模型的关系。"],
  outcomes: [
    "知道向量负责表示，矩阵负责组织和变换。",
    "理解 Embedding 为什么通常是一个向量。",
    "理解神经网络层为什么总和矩阵乘法绑在一起。",
  ],
  takeaway: "向量让机器表示对象，矩阵让机器批量改写这种表示。",
  sections: [
    {
      id: "what-it-is",
      title: "它是什么",
      summary: "先把两个概念放进同一个画面。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "向量可以先理解成“一组按顺序排好的数字”。这些数字合起来描述一个对象，而不是单独看某一个值。",
            "矩阵可以理解成“由很多向量排成的表”。它既可以存很多对象，也可以定义一种统一的线性变换规则。",
          ],
        },
        {
          type: "visual",
          visual: "vector-space",
          caption: "先有向量表示对象，再有矩阵批量组织和变换这些表示。",
        },
        {
          type: "cards",
          title: "最短定义",
          items: [
            { title: "向量", description: "描述一个对象的多维数字表示。" },
            { title: "矩阵", description: "很多向量组成的二维数表。" },
            { title: "维度", description: "一个向量里一共有多少个数。" },
            { title: "线性变换", description: "用矩阵把一种表示改写成另一种表示。" },
          ],
        },
      ],
    },
    {
      id: "why-it-matters",
      title: "为什么 AI 需要它们",
      summary: "因为模型做的是数值计算。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "文本、图片、用户行为这些真实对象，本身都不能直接参与矩阵计算。模型必须先把它们变成向量，才能比较相似性、做分类、做预测。",
            "矩阵的重要性在于：同一种变换可以同时作用到很多样本，这正适合 GPU 做大规模并行计算。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "AI 处理的是世界的数字表示",
          content: ["你看到的是单词和图片，模型看到的是向量、矩阵和概率分布。"] ,
        },
      ],
    },
    {
      id: "how-it-works",
      title: "它们怎么工作",
      summary: "一个负责表示，一个负责变换。",
      blocks: [
        {
          type: "connections",
          title: "从对象到模型输出的链路",
          items: [
            { from: "现实对象", to: "向量", relationship: "先编码成一组可计算的数字。" },
            { from: "向量", to: "矩阵变换", relationship: "用矩阵把旧表示改写成新表示。" },
            { from: "矩阵变换", to: "模型输出", relationship: "连续变换后得到分类、概率或生成信号。" },
          ],
        },
      ],
    },
    {
      id: "misconceptions",
      title: "常见误区",
      summary: "很多误区来自把数学对象和业务含义强行一一对应。",
      blocks: [
        {
          type: "list",
          items: [
            "误区 1：向量每一维都要能被人类解释。实际很多维度是模型自己学出来的。",
            "误区 2：矩阵只是数据表。实际它更重要的作用是定义变换。",
            "误区 3：维度越高越好。维度更高也意味着更高成本和更多噪声。",
            "误区 4：必须先学完整线性代数才能看懂 AI。对入门来说，先建立直觉更重要。",
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "为什么很多文章爱讲“高维空间”？", answer: ["因为一旦对象进了同一个向量空间，模型就能用距离和变换表达相似性与关系。"] },
    { question: "矩阵乘法为什么在 AI 里这么高频？", answer: ["因为它非常适合表达“按统一规则改写一批输入”的过程。"] },
    { question: "这一页后适合接着读什么？", answer: ["建议继续读 Embedding 和神经网络、层与参数。"] },
  ],
  related: [
    { title: "Embedding 是什么", slug: ["data", "embedding"] },
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
  ],
};
