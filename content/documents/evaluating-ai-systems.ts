import type { DocumentPage } from "@/content/schema";

export const evaluatingAiSystemsDocument: DocumentPage = {
  slug: ["evaluation", "evaluating-ai-systems"],
  moduleId: "evaluation",
  title: "怎么评测一个 AI 系统，把离线评测、人工评测和线上反馈串起来",
  summary:
    "评测不是最后补一张表，而是要把离线测试、人工审查和真实使用反馈接成闭环。否则你只能知道模型“看起来不错”，却不知道它在关键场景里稳不稳。",
  description:
    "当系统开始接用户、接知识库、接工具后，评测对象已经不再只是模型本身，而是整条 AI 产品链路。一个真正可用的 AI 系统，必须有持续评测能力。",
  readingTime: "11 分钟",
  level: "入门",
  order: 20,
  prerequisites: ["建议先读模型怎么评估，为什么会幻觉、偏见，而且训练这么贵。"],
  outcomes: [
    "理解离线评测、人工评测、线上反馈各自负责什么。",
    "知道 AI 系统评测为什么不能只看一个分数。",
    "能搭出最基础的评测闭环思路。",
  ],
  takeaway: "评测不是一次性验收，而是贯穿数据、模型、检索、提示词和产品上线后的持续闭环。",
  sections: [
    {
      id: "why-system-eval",
      title: "为什么评测对象已经变成“系统”而不是单个模型",
      summary: "因为真实产品里，用户看到的是整条链路的综合结果。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果你的产品接了 RAG、工具调用、规则后处理和前端交互，那么一次回答的好坏，已经不只取决于模型本身。检索错文档、工具返回异常、系统提示词约束不清，都会直接影响最终体验。",
            "所以 AI 产品评测不能只问“这个模型好不好”，而要问“这条面向用户的完整链路在关键场景里稳不稳”。",
          ],
        },
      ],
    },
    {
      id: "three-layers",
      title: "三层评测各自负责什么",
      summary: "三层一起看，才不会盲区太大。",
      blocks: [
        {
          type: "comparison",
          title: "常见三层评测",
          columns: ["主要作用", "局限"],
          rows: [
            { label: "离线评测", values: ["用固定样本批量检查准确率、召回、格式稳定性等。", "覆盖面有限，容易与真实用户场景脱节。"] },
            { label: "人工评测", values: ["补充主观质量判断，比如帮助性、清晰度、安全性。", "成本高，尺度不一致时容易漂。"] },
            { label: "线上反馈", values: ["看到真实环境中的成功率、失败类型和用户满意度。", "问题发现更真实，但代价是你已经上线。"] },
          ],
        },
      ],
    },
    {
      id: "closed-loop",
      title: "一个基础的评测闭环应该怎么搭",
      summary: "先从最小闭环开始，不必等系统完美。",
      blocks: [
        {
          type: "steps",
          title: "最小可行流程",
          items: [
            { title: "定义关键场景", description: "先挑出最重要、最容易出事故的任务类型。" },
            { title: "沉淀样本集", description: "把真实问题、失败案例和边界案例整理成可重复测试的数据集。" },
            { title: "建立指标", description: "按任务定义正确率、引用质量、拒答是否合规、格式是否稳定等。" },
            { title: "固定版本回归", description: "每次改模型、提示词或检索策略后都重新跑一遍。" },
            { title: "把线上问题回流", description: "把真实失败案例补回评测集，形成持续迭代。" },
          ],
        },
      ],
    },
    {
      id: "mistakes",
      title: "最常见的评测误区",
      summary: "这些误区会让团队误以为系统已经可用。",
      blocks: [
        {
          type: "list",
          items: [
            "只看平均分，不看关键高风险场景。",
            "只评模型，不评检索、工具和后处理环节。",
            "只在上线前评一次，后续版本变化后没有回归。",
            "只看主观体验，不沉淀可重复样本和量化指标。",
            "把用户差评当孤例，不回流进评测体系。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "AI 系统评测一定要很复杂吗？",
      answer: ["不一定。关键是先有最小闭环：关键场景、基础样本集、版本回归和线上问题回流。"],
    },
    {
      question: "是不是模型换得更强，评测就可以少做一点？",
      answer: ["不能。模型更强通常只会让能力上限更高，不会自动替你消除系统链路中的检索、约束和产品问题。"],
    },
    {
      question: "这一页之后该接什么？",
      answer: ["建议进入应用与工程视角，先读 Chatbot、Copilot、Agent、RAG 系统的区别，再看一个 AI 产品的完整技术栈。"],
    },
  ],
  related: [
    { title: "Chatbot、Copilot、Agent、RAG 系统的区别，别把所有 AI 产品都叫助手", slug: ["applications", "chatbot-copilot-agent-rag"] },
    { title: "一个 AI 产品的完整技术栈", slug: ["applications", "ai-product-tech-stack"] },
  ],
};
