import type { DocumentPage } from "@/content/schema";

export const gradientBasicsDocument: DocumentPage = {
  slug: ["math", "loss-derivatives-and-gradients"],
  moduleId: "math",
  title: "损失函数、导数与梯度，模型怎么知道自己错在哪里",
  summary:
    "训练不是盲调参数。损失函数负责量化“错多少”，导数和梯度负责告诉模型“往哪边调会更好”。",
  description:
    "很多初学者第一次听反向传播会觉得抽象，其实先抓住三个角色就够了：损失负责打分，导数负责看局部变化方向，梯度负责在多维参数空间里给出整体调整方向。",
  readingTime: "11 分钟",
  level: "入门",
  order: 5,
  prerequisites: ["建议先读概率、统计与不确定性，以及向量与矩阵。"],
  outcomes: [
    "理解损失函数、导数、梯度在训练中的分工。",
    "知道模型不是凭感觉更新，而是沿着降低损失的方向调整。",
    "为后面理解反向传播和梯度下降打下直觉基础。",
  ],
  takeaway: "损失告诉模型错了多少，梯度告诉模型该往哪边改。",
  sections: [
    {
      id: "three-roles",
      title: "先把三个角色分开",
      summary: "把词讲清楚，后面的训练链路就不神秘了。",
      blocks: [
        {
          type: "cards",
          title: "最短定义",
          items: [
            { title: "损失函数", description: "把预测和标准答案之间的差距量化成一个分数。" },
            { title: "导数", description: "描述某个量发生微小变化时，结果会往哪个方向变、变化多快。" },
            { title: "梯度", description: "在多维参数空间里，告诉你整体应该朝哪个方向调整。" },
            { title: "反向传播", description: "把误差信号沿网络往回传，算出每层参数的梯度。" },
          ],
        },
      ],
    },
    {
      id: "why-loss-matters",
      title: "为什么训练必须先有损失",
      summary: "没有误差度量，模型就不知道什么叫变好。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "想象你在调一个复杂设备，但系统从不告诉你当前结果是更接近目标还是更远离目标，那你几乎不可能稳定优化它。训练也是一样。",
            "损失函数的作用，就是把“这次答得怎么样”压缩成一个可计算的目标值。只有先把好坏转成数字，优化器才有东西可以追。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "不要把损失当成最终业务目标",
          content: [
            "训练时优化的损失，是为了让参数更适合当前任务；但业务里真正关心的可能是准确率、满意度、转化率或安全性。两者相关，但不完全等同。",
          ],
        },
      ],
    },
    {
      id: "from-derivative-to-gradient",
      title: "导数和梯度到底在帮什么忙",
      summary: "它们回答的是“往哪边改会更好”。",
      blocks: [
        {
          type: "steps",
          title: "一个可操作的直觉",
          items: [
            { title: "先算当前损失", description: "看模型这次预测与目标答案相差多少。" },
            { title: "看参数微调后的影响", description: "如果某个参数变大一点，损失会升还是降？" },
            { title: "汇总成梯度方向", description: "所有参数一起考虑，就得到整体最该调整的方向。" },
            { title: "交给优化器更新", description: "优化器按学习率等规则移动参数。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "单变量时你可以把导数理解成坡度；多变量时，梯度就是整片地形里最陡上升的方向。为了让损失下降，我们通常往梯度的反方向走。",
          ],
        },
      ],
    },
    {
      id: "misconceptions",
      title: "常见误区",
      summary: "把这些误区提前拆掉，后面学训练会顺得多。",
      blocks: [
        {
          type: "list",
          items: [
            "误区 1：损失越低，业务效果一定越好。实际上还要看泛化和真实使用场景。",
            "误区 2：梯度就是参数本身。不是，梯度是关于参数如何变化更好的信号。",
            "误区 3：只要会算梯度，训练就一定稳定。学习率过大、数据有噪声、初始化不好都会出问题。",
            "误区 4：反向传播是另一个神秘模型。它不是模型，而是计算梯度的方法。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "为什么不用人工直接告诉模型每个参数该改多少？",
      answer: ["因为参数量巨大，人不可能手工逐个调整。梯度提供了一种自动、可扩展的改法。"],
    },
    {
      question: "导数和梯度一定要会推公式吗？",
      answer: ["对入门阶段不是必须。更重要的是建立“损失负责打分，梯度负责找方向”的直觉。"],
    },
    {
      question: "这一页之后接什么？",
      answer: ["建议先去看神经网络、层与参数，然后再读训练到底在训练什么。这样从结构到优化会连起来。"],
    },
  ],
  related: [
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
    { title: "梯度下降与优化", slug: ["training", "gradient-descent-and-optimization"] },
  ],
};
