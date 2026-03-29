import type { DocumentPage } from "@/content/schema";

export const trainingProcessDocument: DocumentPage = {
  slug: ["training", "what-training-optimizes"],
  moduleId: "training",
  title: "训练到底在训练什么，模型其实是在不断改参数",
  summary:
    "训练不是把知识整段塞进模型，而是让模型在大量样本上不断预测、比较误差、回传梯度，再微调参数。",
  description:
    "理解训练过程的关键，不是记术语，而是抓住“预测 - 看错多少 - 调整参数”这条主线。",
  readingTime: "9 分钟",
  level: "入门",
  order: 6,
  prerequisites: ["建议先读神经网络、层与参数。"],
  outcomes: [
    "知道训练在优化的是参数，而不是直接存一条条规则。",
    "理解损失函数是在衡量当前预测错了多少。",
    "能用一条循环解释前向、反向和更新。",
  ],
  takeaway: "训练的核心不是背答案，而是让参数逐步朝更低损失的方向移动。",
  sections: [
    {
      id: "core-loop",
      title: "训练的主循环",
      summary: "把复杂流程压缩成一个可重复的闭环。",
      blocks: [
        {
          type: "visual",
          visual: "training-loop",
          caption: "预测、算误差、反向传播、更新参数，这个闭环会执行很多很多次。",
        },
        {
          type: "steps",
          title: "每一步在做什么",
          items: [
            { title: "前向传播", description: "当前参数下，模型先给出预测。" },
            { title: "计算损失", description: "把预测结果和标准答案比较，量化误差。" },
            { title: "反向传播", description: "把误差信号传回去，算出每个参数该往哪边调。" },
            { title: "参数更新", description: "优化器按学习率等规则调整参数。" },
          ],
        },
      ],
    },
    {
      id: "what-is-actually-learned",
      title: "模型到底学到了什么",
      summary: "学到的是参数配置，不是显式的规则表。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果训练语料里经常出现“英国的首都是伦敦”，模型不会把这句话原样存在某个固定格子里。它更像是在参数空间里调整出一种偏好：看到类似上下文时，更倾向预测“伦敦”。",
            "这也是为什么模型能泛化，但也会犯错。它学到的是统计规律和表示结构，不是严格的知识库记录。",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "重要区分",
          content: [
            "训练得到的是分布上的偏好，不是精确数据库。需要精确事实时，后面才会引出 RAG 这样的外部知识增强方案。",
          ],
        },
      ],
    },
    {
      id: "why-training-takes-so-long",
      title: "为什么训练这么耗时耗钱",
      summary: "因为这个循环要在海量数据和海量参数上反复执行。",
      blocks: [
        {
          type: "list",
          items: [
            "参数很多，每次更新都要做大规模矩阵运算。",
            "数据很多，要让模型见到足够广泛的模式。",
            "训练不是一次就好，需要很多轮迭代。",
            "为了稳定训练，还要控制学习率、批大小、优化器等超参数。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "训练是不是把答案背下来？",
      answer: ["不是。模型更多是在参数里形成统计偏好和表示结构，而不是逐条硬编码知识。"],
    },
    {
      question: "损失函数越低就一定越好吗？",
      answer: ["在训练集上更低通常是好信号，但如果泛化变差，也可能是过拟合。"],
    },
    {
      question: "这一页后面接什么？",
      answer: ["建议继续读预训练与后训练，理解模型为什么先学通用语言，再学更像人类偏好的回答方式。"],
    },
  ],
  related: [
    { title: "预训练与后训练是什么", slug: ["training", "pretraining-and-post-training"] },
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
  ],
};
