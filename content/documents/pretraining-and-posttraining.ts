import type { DocumentPage } from "@/content/schema";

export const pretrainingDocument: DocumentPage = {
  slug: ["training", "pretraining-and-post-training"],
  moduleId: "post-training",
  title: "预训练与后训练是什么，会说话和会按要求说话不是同一步",
  summary:
    "预训练让模型学会语言和世界模式，后训练让模型更符合任务要求、人类偏好和安全边界。两者分工不同，但缺一块都会影响产品体验。",
  description:
    "很多人把模型能力看成一次训练完成，其实大模型通常要经过至少两段不同目标的训练过程。",
  readingTime: "9 分钟",
  level: "进阶入门",
  order: 7,
  prerequisites: ["建议先读训练到底在训练什么。"],
  outcomes: [
    "知道预训练和后训练的目标不一样。",
    "理解“会续写”不等于“会按要求回答”。",
    "能区分通用能力和对齐能力来自哪里。",
  ],
  takeaway: "预训练负责打基础，后训练负责把基础能力调成更可用、更可控的模型行为。",
  sections: [
    {
      id: "two-stages",
      title: "两段训练在分什么工",
      summary: "先学语言和世界模式，再学任务和偏好。",
      blocks: [
        {
          type: "visual",
          visual: "pretrain-posttrain",
          caption: "预训练像大量阅读，后训练像老师按任务要求继续纠偏和打磨。",
        },
        {
          type: "comparison",
          title: "预训练 vs 后训练",
          columns: ["预训练", "后训练"],
          rows: [
            { label: "目标", values: ["学通用语言模式和知识分布。", "学任务格式、偏好和边界。"] },
            { label: "数据", values: ["大规模原始文本。", "更精细的指令、偏好和反馈数据。"] },
            { label: "结果", values: ["模型会续写、会建模上下文。", "模型更会回答、拒答、遵循指令。"] },
            { label: "用户感知", values: ["能力底座。", "交互体验和可控性。"] },
          ],
        },
      ],
    },
    {
      id: "why-post-training-exists",
      title: "为什么只有预训练还不够",
      summary: "因为“最可能的下一个 token”不等于“最适合用户的回答”。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "一个只做过预训练的模型，可能有很强的续写能力，但它不一定知道什么时候该简洁回答、什么时候该分步骤解释、什么时候该拒绝危险请求。",
            "后训练就是把通用预测能力转成更符合人类交互场景的行为模式。SFT、RLHF、DPO 都属于这一层的常见方法。",
          ],
        },
        {
          type: "list",
          title: "后训练常见目标",
          items: [
            "更听指令",
            "更稳定输出结构化答案",
            "更符合安全和合规边界",
            "更接近人类偏好",
          ],
        },
      ],
    },
    {
      id: "product-implication",
      title: "对产品体验意味着什么",
      summary: "用户直接感受到的“像不像人话”，很大程度来自后训练。",
      blocks: [
        {
          type: "callout",
          tone: "tip",
          title: "一个实用判断",
          content: [
            "如果一个模型知识面很广但很难用，问题可能不只在底座能力，还可能在后训练不足；如果一个模型很会配合但事实性差，问题也可能在预训练数据和知识覆盖。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "预训练后模型是不是已经很强了？",
      answer: ["通常是的，但“强”更多体现在语言建模能力，不一定直接等于好用、稳妥、可控。"],
    },
    {
      question: "后训练会不会覆盖掉预训练学到的东西？",
      answer: ["会影响行为风格，但底层能力仍主要来自预训练。后训练更像在已有底座上做定向塑形。"],
    },
    {
      question: "下一步建议读什么？",
      answer: ["建议接着读推理、上下文窗口与采样参数，理解模型上线后怎么生成具体回答。"],
    },
  ],
  related: [
    { title: "训练到底在训练什么", slug: ["training", "what-training-optimizes"] },
    { title: "推理、上下文窗口与采样参数", slug: ["inference", "inference-context-and-sampling"] },
  ],
};
