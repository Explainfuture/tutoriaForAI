import type { DocumentPage } from "@/content/schema";

export const trainingProcessDocument: DocumentPage = {
  slug: ["training", "what-training-optimizes"],
  moduleId: "training",
  title: "训练到底在训练什么，模型其实是在不断改参数",
  summary:
    "训练不是把知识整段塞进模型，而是让模型在大量样本上不断预测、比较误差、回传梯度，再微调参数。真正学到的不是一条条显式规则，而是参数里的统计偏好。",
  description:
    "理解训练过程的关键，不是记术语，而是抓住“预测 - 看错多少 - 算出该往哪边调 - 更新参数”这条主线。你一旦把这条循环看清，后面的预训练、微调和优化方法都会连起来。",
  readingTime: "11 分钟",
  level: "入门",
  order: 6,
  prerequisites: ["建议先读神经网络、层与参数，以及损失函数、导数与梯度。"],
  outcomes: [
    "知道训练在优化的是参数，而不是直接存一条条规则。",
    "理解损失函数是在衡量当前预测错了多少。",
    "能用一条循环解释前向、反向和更新。",
    "理解 batch、epoch、学习率为什么会影响训练结果。",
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
      id: "batches-and-epochs",
      title: "为什么训练要分 batch、epoch 和很多次迭代",
      summary: "因为真实训练不可能每一步都把全数据完整算一遍。",
      blocks: [
        {
          type: "cards",
          title: "三个经常一起出现的词",
          items: [
            { title: "样本", description: "一条训练数据，比如一句文本或一个问答样例。" },
            { title: "Batch", description: "一次参数更新前拿来一起计算的一小批样本。" },
            { title: "Epoch", description: "把整个训练集大致看完一轮。" },
            { title: "Iteration", description: "完成一次 batch 前向、反向和更新。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "批量训练的好处是更适合并行计算，也能让梯度估计更稳定。但 batch 太大、学习率太高、数据太乱，都会让训练变得不稳定。很多训练技巧，本质上都在解决“如何让这个循环更稳、更快、更不容易跑偏”。",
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
            "为了稳定训练，还要控制学习率、批大小、优化器和混合精度等工程细节。",
            "模型越大，通信、显存、容错和并行调度这些系统成本也会快速上升。",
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
      question: "为什么训练好几轮后还可能学坏？",
      answer: ["因为优化目标不只受数据和模型影响，还受学习率、样本分布、正则化和过拟合影响。训练久不一定就更好。"],
    },
  ],
  related: [
    { title: "预训练与后训练是什么", slug: ["training", "pretraining-and-post-training"] },
    { title: "损失函数、导数与梯度", slug: ["math", "loss-derivatives-and-gradients"] },
  ],
  sources: [
    {
      title: "Deep Learning",
      href: "https://www.deeplearningbook.org/",
      kind: "official",
      note: "训练、优化、反向传播和泛化的经典基础资料。",
    },
    {
      title: "Scaling Laws for Neural Language Models",
      href: "https://arxiv.org/abs/2001.08361",
      kind: "paper",
      note: "说明模型规模、数据量和训练计算之间的关系，帮助理解为什么训练成本会急速上升。",
    },
  ],
};
