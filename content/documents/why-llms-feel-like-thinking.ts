import type { DocumentPage } from "@/content/schema";

export const llmThinkingDocument: DocumentPage = {
  slug: ["foundations", "why-llms-feel-like-thinking"],
  moduleId: "foundations",
  title: "大模型为什么看起来像会思考，它到底在模拟什么",
  summary:
    "大模型给人的“会思考感”主要来自语言外壳、多步展开、上下文利用和自我修正表象，但底层仍然是在做条件概率预测。",
  description:
    "这一页的目标不是贬低模型能力，而是把“像在思考”和“真的像人一样思考”区分开。分清这一点，后面看训练、推理和 Agent 才不会总把表现当成机制。",
  readingTime: "11 分钟",
  level: "入门",
  order: 2,
  prerequisites: ["建议先读 AI、机器学习、深度学习和大模型的关系。"],
  outcomes: [
    "理解模型的“思考感”来自哪些外显现象。",
    "知道底层机制仍然是基于上下文的下一 token 预测。",
    "能更冷静地判断模型是真的有能力，还是只是表现得像有能力。",
  ],
  takeaway: "大模型的强大是真实的，但它看起来像在思考，不等于它内部拥有和人类相同的思维过程。",
  sections: [
    {
      id: "illusion-sources",
      title: "“会思考感”是怎么来的",
      summary: "先看它为什么会让人产生强烈拟人化感受。",
      blocks: [
        {
          type: "cards",
          title: "最常见的四个来源",
          items: [
            { title: "语言外壳", description: "模型输出的是自然语言，而自然语言天然会把推理过程包装成像人在表达观点。" },
            { title: "多步展开", description: "当模型把答案拆成步骤时，人会自然联想到“它在推理”。" },
            { title: "上下文整合", description: "它能利用前文约束后文，因此看起来像在持续记住和权衡信息。" },
            { title: "自我修正", description: "当它根据追问改口或补充时，人会觉得它在反思。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "这些现象都不是假的，它们确实构成了今天大模型的能力边界。但它们描述的是行为表现，不直接等于内部机制。",
            "就像一个计算器能快速给出结果，不代表它拥有数学直觉；大模型能输出看起来像推理链的文字，也不自动意味着它内部有与人类一致的思维体验。",
          ],
        },
      ],
    },
    {
      id: "what-really-happens",
      title: "底层真实发生了什么",
      summary: "把神秘感拆回一个可解释的生成流程。",
      blocks: [
        {
          type: "steps",
          title: "从提问到回答的最短链路",
          items: [
            { title: "读取上下文", description: "模型拿到系统提示词、用户问题、历史对话和外部注入的信息。" },
            { title: "估计候选 token 概率", description: "它不是先形成完整结论，而是先判断下一个 token 什么更可能。" },
            { title: "逐步续写", description: "每生成一个 token，新的上下文又会反过来影响下一步生成。" },
            { title: "形成连贯段落", description: "因为训练数据里有大量解释、论证、总结文本，输出就会呈现推理感。" },
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "关键区分",
          content: [
            "模型会生成“像推理”的文本，这件事是真的；但“像推理”是输出层的形态，不是对内部认知体验的直接证明。",
          ],
        },
      ],
    },
    {
      id: "real-capabilities",
      title: "哪些能力是真的，哪些判断要克制",
      summary: "不要因为反拟人化而反过来低估模型。",
      blocks: [
        {
          type: "comparison",
          title: "应该承认的能力 vs 不该轻易下的结论",
          columns: ["可以确认", "需要谨慎"],
          rows: [
            { label: "模式归纳", values: ["模型确实能从大量样本中学到稳定模式。", "这不等于它拥有人类意义上的理解体验。"] },
            { label: "多步输出", values: ["模型可以生成结构化步骤、理由和方案。", "这不自动证明每一步都对应真实内部推演。"] },
            { label: "泛化", values: ["对相似任务它常能迁移已有模式。", "但泛化强不等于在所有边界条件下都可靠。"] },
            { label: "交互性", values: ["追问后它能调整回答。", "这更像上下文更新后的再次生成，而不是稳定人格。"] },
          ],
        },
      ],
    },
    {
      id: "common-mistakes",
      title: "初学者常见误判",
      summary: "很多产品和学习误区，都是从这里开始的。",
      blocks: [
        {
          type: "list",
          items: [
            "误判 1：能说出理由，就等于它一定真的按那个理由完成了内部计算。",
            "误判 2：回答流畅，就说明事实一定可靠。流畅和真实性不是一回事。",
            "误判 3：连续多轮对话像一个人格，就把它当作稳定主体。它更像上下文条件下的生成器。",
            "误判 4：因为它不是人类式思考，就低估它在归纳、改写、总结和模式匹配上的实际价值。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "如果它不是像人那样思考，为什么还能解题？",
      answer: ["因为很多任务本质上可以通过高质量模式匹配、分布归纳和上下文续写来完成，不必要求内部机制和人脑一致。"],
    },
    {
      question: "思维链是不是证明模型真的在推理？",
      answer: ["它更多证明模型能生成有用的推理样式文本。某些场景这确实能帮助结果更好，但仍要把输出形式和内部机制分开。"],
    },
    {
      question: "这一页后该接什么？",
      answer: ["建议接着读概率、统计与不确定性。因为一旦接受模型是在做概率预测，很多后续概念会顺很多。"],
    },
  ],
  related: [
    { title: "概率、统计与不确定性", slug: ["math", "probability-statistics-uncertainty"] },
    { title: "推理、上下文窗口与采样参数", slug: ["inference", "inference-context-and-sampling"] },
  ],
};
