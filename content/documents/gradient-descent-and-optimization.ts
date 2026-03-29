import type { DocumentPage } from "@/content/schema";

export const optimizationDocument: DocumentPage = {
  slug: ["training", "gradient-descent-and-optimization"],
  moduleId: "training",
  title: "梯度下降与优化，模型为什么会越来越像会做题的人",
  summary:
    "梯度给出方向，梯度下降负责往更低损失的方向移动；而优化器、学习率、批大小等设置决定这条路走得稳不稳、快不快。",
  description:
    "很多入门材料会把训练讲成“算完梯度就结束了”，但工程上真正难的是如何稳定地利用这些梯度。优化这一步，决定模型能不能从会一点走到会很多。",
  readingTime: "11 分钟",
  level: "入门",
  order: 12,
  prerequisites: ["建议先读损失函数、导数与梯度，以及训练到底在训练什么。"],
  outcomes: [
    "理解梯度下降为什么能把参数一步步推向更好的区域。",
    "知道学习率、批大小、优化器对训练稳定性的影响。",
    "明白训练不是只看方向对不对，还要看步子怎么迈。",
  ],
  takeaway: "训练能不能学好，不只看有没有梯度，还看优化过程是不是稳定、有效、可扩展。",
  sections: [
    {
      id: "descent-intuition",
      title: "梯度下降的直觉到底是什么",
      summary: "可以把训练想成在复杂地形里找更低处。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "梯度告诉你当前位置朝哪个方向上升最快。如果你的目标是让损失下降，那就往相反方向走。这个过程重复很多次，参数就会慢慢进入更低损失的区域。",
            "但真实训练地形远比二维山谷复杂得多，参数空间高维、噪声大、局部区域形状也很不规则，所以“往下走”并不总是轻松。",
          ],
        },
        {
          type: "code",
          title: "把核心逻辑压成两行",
          language: "text",
          code: "gradient = dLoss / dParams\nparams = params - learningRate * gradient",
        },
      ],
    },
    {
      id: "what-controls-training",
      title: "哪些因素在控制训练过程",
      summary: "同样的梯度，不同设置会得到完全不同的训练结果。",
      blocks: [
        {
          type: "cards",
          title: "最关键的四个控制杆",
          items: [
            { title: "学习率", description: "步子大小。太大容易震荡，太小训练很慢。" },
            { title: "批大小", description: "每次用多少样本估计梯度，影响稳定性和吞吐量。" },
            { title: "优化器", description: "决定如何利用当前梯度与历史信息，例如 SGD、Adam。" },
            { title: "训练轮数", description: "看模型是否已经充分学习，还是还没收敛或已经过拟合。" },
          ],
        },
      ],
    },
    {
      id: "practical-tradeoffs",
      title: "为什么优化是工程问题，不只是数学问题",
      summary: "因为训练稳定性、成本和效果总是在拉扯。",
      blocks: [
        {
          type: "comparison",
          title: "典型取舍",
          columns: ["想得到什么", "可能付出的代价"],
          rows: [
            { label: "更快收敛", values: ["通常会尝试更大的学习率或更强的优化器。", "可能更不稳定，甚至直接发散。"] },
            { label: "更稳定的梯度", values: ["可能增大批大小或做更多正则化。", "显存和算力成本会上升。"] },
            { label: "更好泛化", values: ["通常要结合数据质量、评测和早停策略。", "训练调参周期更长。"] },
            { label: "更低成本", values: ["会限制模型规模、训练步数或数据量。", "上限也可能提前被压住。"] },
          ],
        },
      ],
    },
    {
      id: "debugging-signals",
      title: "训练不顺时通常看什么信号",
      summary: "很多问题不是玄学，先看曲线和配置。",
      blocks: [
        {
          type: "list",
          items: [
            "损失长期不降，先看学习率是否太小、数据是否有问题。",
            "损失剧烈震荡，先看学习率是否太大、批大小是否过小。",
            "训练集很好、验证集变差，警惕过拟合。",
            "同样设置复现不稳定，要看随机种子、数据顺序和硬件并行策略。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "为什么不一次把参数直接调到最优？",
      answer: ["因为参数空间太大、损失地形太复杂，通常只能通过迭代优化逐步逼近更优区域。"],
    },
    {
      question: "Adam 一定比 SGD 更好吗？",
      answer: ["不一定。不同任务和阶段的最优选择不同，关键看稳定性、收敛速度和最终泛化表现。"],
    },
    {
      question: "这一页后推荐接什么？",
      answer: ["建议进入预训练与后训练，再读 SFT、RLHF、DPO。因为训练主循环明白后，就该看不同训练阶段分别在塑造什么。"],
    },
  ],
  related: [
    { title: "预训练与后训练是什么", slug: ["training", "pretraining-and-post-training"] },
    { title: "SFT、RLHF、DPO 的关系", slug: ["training", "sft-rlhf-dpo"] },
  ],
};
