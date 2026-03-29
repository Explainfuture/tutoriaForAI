import type { DocumentPage } from "@/content/schema";

export const probabilityDocument: DocumentPage = {
  slug: ["math", "probability-statistics-uncertainty"],
  moduleId: "math",
  title: "概率、统计与不确定性，为什么模型只能给更可能的答案",
  summary:
    "模型输出的不是绝对真理，而是在当前参数和上下文下更可能的结果。理解概率视角后，幻觉、采样、评测都会更容易串起来。",
  description:
    "很多人把模型出错理解成“怎么会连这个都不知道”。但如果你从概率与统计的角度看，大模型本来就不是数据库，而是在估计某个输出出现的可能性。",
  readingTime: "10 分钟",
  level: "入门",
  order: 4,
  prerequisites: ["建议先读大模型为什么看起来像会思考。"],
  outcomes: [
    "知道模型输出本质上是概率分布上的选择。",
    "理解统计规律、样本偏差和不确定性会如何影响模型表现。",
    "能把“偶尔答错”放回概率系统的视角里理解。",
  ],
  takeaway: "模型擅长给出更可能的答案，不擅长保证每次都给出绝对正确的答案。",
  sections: [
    {
      id: "probability-view",
      title: "为什么 AI 离不开概率视角",
      summary: "因为现实世界充满噪声、歧义和不完整信息。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果一个任务永远只有唯一、确定、无歧义的规则，很多时候根本不需要现代机器学习。真正难的是：数据不完整、标签有噪声、问题表达也不统一。",
            "概率方法的价值，就是允许系统在不确定条件下仍然给出相对更合理的判断，而不是要求世界先变成完全可穷举的规则表。",
          ],
        },
        {
          type: "cards",
          title: "四个常见词先分清",
          items: [
            { title: "概率", description: "某件事发生的可能性。" },
            { title: "统计", description: "从样本中总结总体规律的方法。" },
            { title: "分布", description: "不同结果分别有多大可能。" },
            { title: "不确定性", description: "信息不完整或规律不稳定时，答案天然带有波动。" },
          ],
        },
      ],
    },
    {
      id: "model-output",
      title: "模型回答问题时在算什么",
      summary: "本质上是在比较候选输出的相对可能性。",
      blocks: [
        {
          type: "steps",
          title: "一个直观理解方式",
          items: [
            { title: "看到上下文", description: "模型先读取当前输入和历史信息。" },
            { title: "形成候选分布", description: "对很多可能的下一个 token 估计概率。" },
            { title: "结合采样策略", description: "有时拿最高概率，有时在高概率候选里抽样。" },
            { title: "继续展开", description: "每一步的新输出又会改变后续分布。" },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "一个重要后果",
          content: [
            "只要输出是概率过程，就很难把“偶尔不稳定”完全消灭。工程上能做的是把波动压到业务可接受范围内。",
          ],
        },
      ],
    },
    {
      id: "data-and-bias",
      title: "统计规律为什么也会带来偏差",
      summary: "模型是从数据里学规律，数据本身的结构会直接投影到模型上。",
      blocks: [
        {
          type: "comparison",
          title: "统计系统的两面性",
          columns: ["带来的好处", "带来的风险"],
          rows: [
            { label: "从样本学习", values: ["不用手写全部规则，也能获得能力。", "样本不均衡时，模型会继承偏差。"] },
            { label: "根据频率判断", values: ["常见模式更容易学稳。", "少见但重要的情况容易被忽略。"] },
            { label: "输出概率分布", values: ["允许灵活生成和泛化。", "概率高不代表事实一定真。"] },
            { label: "面向总体规律", values: ["能在大范围任务上工作。", "对个别极端样本可能不可靠。"] },
          ],
        },
      ],
    },
    {
      id: "practical-implications",
      title: "对产品和学习有什么实际意义",
      summary: "理解这一点后，你会更自然地接受评测、约束和检索增强。",
      blocks: [
        {
          type: "list",
          items: [
            "当任务追求精确事实时，不能只靠参数记忆，往往要接 RAG 或外部工具。",
            "当任务需要稳定输出时，要调采样参数、控制提示词、增加验证环节。",
            "当结果要上线给用户看时，必须建立评测集，而不是只凭几次主观试用。",
            "当模型表现不稳定时，先从概率系统的视角看问题，通常比抱怨“它为什么不像数据库”更有效。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "概率高是不是就等于正确？",
      answer: ["不是。概率高只说明在训练分布和当前上下文下更常见，不保证与外部真实世界完全一致。"],
    },
    {
      question: "为什么同一问题有时会答得不一样？",
      answer: ["因为候选输出本来就是一个分布，采样策略、提示词措辞和上下文细节都会改变最后选中的路径。"],
    },
    {
      question: "下一步适合接哪一页？",
      answer: ["建议继续读损失函数、导数与梯度。那一页会解释模型如何根据误差把“更可能”学出来。"],
    },
  ],
  related: [
    { title: "损失函数、导数与梯度", slug: ["math", "loss-derivatives-and-gradients"] },
    { title: "为什么同一个问题答案会不同", slug: ["inference", "why-same-question-different-answers"] },
  ],
};
