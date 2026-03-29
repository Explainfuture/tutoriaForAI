import type { DocumentPage } from "@/content/schema";

export const postTrainingMethodsDocument: DocumentPage = {
  slug: ["training", "sft-rlhf-dpo"],
  moduleId: "post-training",
  title: "SFT、RLHF、DPO 的关系，后训练到底在塑造什么",
  summary:
    "预训练让模型学会语言和广泛模式，后训练则继续塑造它如何遵循指令、表达偏好和规避不合适输出。SFT、RLHF、DPO 就是在这一步承担不同角色。",
  description:
    "很多人会把这些术语当成新模型，其实它们更像是对底座模型继续施加约束和偏好的方法。理解这部分后，你会更清楚为什么“会说话”和“说得像产品可用的话”不是同一步。",
  readingTime: "12 分钟",
  level: "入门",
  order: 14,
  prerequisites: ["建议先读预训练与后训练是什么。"],
  outcomes: [
    "理解 SFT、RLHF、DPO 分别在解决什么问题。",
    "知道后训练不是让模型凭空获得知识，而是在重塑行为风格和选择倾向。",
    "能用更准确的方式描述“对齐”到底在对齐什么。",
  ],
  takeaway: "后训练的重点不是再塞更多知识，而是让模型更像你希望它在产品里表现出来的样子。",
  sections: [
    {
      id: "why-posttraining",
      title: "为什么有了预训练还不够",
      summary: "因为会续写语言，不等于会按产品要求回答。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "预训练擅长让模型学会语言分布、常见知识和广泛表示能力，但它并不会天然知道“用户提问时应该怎样回答才算好产品体验”。",
            "你希望模型遵循指令、拒绝危险请求、给出更有帮助的表达，这些都更接近行为塑形问题，而不是纯知识学习问题。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "后训练的核心",
          content: [
            "后训练更像在调整模型的回答习惯、偏好排序和行为边界，而不是重新发明底层语言能力。",
          ],
        },
      ],
    },
    {
      id: "method-differences",
      title: "SFT、RLHF、DPO 各自做什么",
      summary: "它们不是替代词，而是不同力度和方式的行为塑形手段。",
      blocks: [
        {
          type: "comparison",
          title: "三种常见后训练方法",
          columns: ["主要做法", "更适合解决什么"],
          rows: [
            { label: "SFT", values: ["用高质量示范答案做监督微调。", "让模型先学会基本的指令跟随和回答格式。"] },
            { label: "RLHF", values: ["先训练奖励模型，再用强化学习优化偏好。", "让模型更偏向人类偏爱的回答风格与行为。"] },
            { label: "DPO", values: ["直接用偏好对数据优化，无需完整 RL 流程。", "在实现更简洁的前提下学习偏好排序。"] },
          ],
        },
      ],
    },
    {
      id: "how-they-connect",
      title: "它们通常怎么串起来",
      summary: "现实流程里更常见的是组合，而不是三选一。",
      blocks: [
        {
          type: "steps",
          title: "一条常见路线",
          items: [
            { title: "先有底座模型", description: "通过预训练获得广泛语言能力。" },
            { title: "做 SFT", description: "先让模型具备基础指令跟随能力和较稳定的回答格式。" },
            { title: "做偏好优化", description: "用 RLHF 或 DPO 继续把回答往人类更偏好的方向推。" },
            { title: "上线后继续评测", description: "看真实用户反馈、安全性和业务指标是否达标。" },
          ],
        },
      ],
    },
    {
      id: "misconceptions",
      title: "几个常见误区",
      summary: "理解后训练时，最容易在这里说错。",
      blocks: [
        {
          type: "list",
          items: [
            "误区 1：做了 RLHF 就等于模型更聪明。很多时候它只是更像人类喜欢的回答方式。",
            "误区 2：SFT、RLHF、DPO 是彼此完全替代的关系。实际它们常常是前后接力。",
            "误区 3：对齐就是让模型变保守。对齐更准确的说法是让模型更符合目标行为边界。",
            "误区 4：后训练能补齐任何能力短板。底座能力不足时，后训练也很难凭空补出来。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "DPO 为什么这几年很常被提到？",
      answer: ["因为它在很多场景里能用比 RLHF 更直接的方式利用偏好数据，工程实现相对更简洁。"],
    },
    {
      question: "后训练会把新知识写进模型吗？",
      answer: ["有时会带来局部知识变化，但核心目的通常不是补知识，而是调整行为和偏好。"],
    },
    {
      question: "下一页推荐接什么？",
      answer: ["建议接推理、上下文窗口与采样参数。训练完之后，下一步自然就是看模型上线后如何真正生成答案。"],
    },
  ],
  related: [
    { title: "推理、上下文窗口与采样参数", slug: ["inference", "inference-context-and-sampling"] },
    { title: "为什么同一个问题答案会不同", slug: ["inference", "why-same-question-different-answers"] },
  ],
};
