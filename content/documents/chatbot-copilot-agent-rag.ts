import type { DocumentPage } from "@/content/schema";

export const applicationsDocument: DocumentPage = {
  slug: ["applications", "chatbot-copilot-agent-rag"],
  moduleId: "applications",
  title: "Chatbot、Copilot、Agent、RAG 系统的区别，别把所有 AI 产品都叫助手",
  summary:
    "这些名词都在描述 AI 应用，但它们关注的不是同一层：有的是交互形态，有的是工作流能力，有的是知识增强架构。",
  description:
    "当你把产品形态、系统能力和底层架构分开看，很多“AI 产品到底差在哪”的问题会清楚很多。",
  readingTime: "9 分钟",
  level: "入门",
  order: 11,
  prerequisites: ["建议先读 RAG 和模型评估。"],
  outcomes: [
    "知道 Chatbot、Copilot、Agent、RAG 不是同一层概念。",
    "能区分对话界面、协作助手、自动执行和知识增强系统。",
    "可以更准确地描述一个 AI 产品的技术边界。",
  ],
  takeaway: "Chatbot 是交互外形，Copilot 是协作定位，Agent 是执行能力，RAG 是常见知识增强架构。",
  sections: [
    {
      id: "four-shapes",
      title: "四个词分别在讲什么",
      summary: "先把它们放在一张产品地图上。",
      blocks: [
        {
          type: "visual",
          visual: "product-landscape",
          caption: "这四个词不是并列替换词，而是不同维度的产品与系统描述。",
        },
        {
          type: "cards",
          title: "最短定义",
          items: [
            { title: "Chatbot", description: "以对话为主界面的 AI 产品形态。" },
            { title: "Copilot", description: "在具体工作流旁边辅助用户完成任务的 AI。" },
            { title: "Agent", description: "能规划、调用工具并执行多步任务的系统。" },
            { title: "RAG 系统", description: "通过外部知识检索增强回答能力的系统架构。" },
          ],
        },
      ],
    },
    {
      id: "how-they-relate",
      title: "它们之间怎么组合",
      summary: "现实产品经常不是四选一，而是多层组合。",
      blocks: [
        {
          type: "connections",
          title: "常见组合方式",
          items: [
            { from: "Chatbot", to: "RAG", relationship: "对话产品接企业知识库，回答更有依据。" },
            { from: "Copilot", to: "Agent", relationship: "先辅助，再在明确授权下自动执行多步操作。" },
            { from: "Agent", to: "RAG", relationship: "Agent 在执行任务时先检索资料，再决定下一步动作。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "一个产品完全可以既是 Chatbot，又带 RAG；也可以是 Copilot 形式，同时内部包含 Agent 能力。关键不是贴哪个词，而是它到底提供什么交互、拥有什么执行边界。",
          ],
        },
      ],
    },
    {
      id: "how-to-judge",
      title: "怎么判断你的产品更接近哪一种",
      summary: "看用户关系、工具权限和知识来源。",
      blocks: [
        {
          type: "list",
          title: "三个判断问题",
          items: [
            "它主要是在聊天，还是在某个工作流旁边提供辅助？",
            "它只能回答，还是能调用外部工具并自主完成多步任务？",
            "它的知识主要来自参数，还是来自外部文档检索？",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "命名不要偷懒",
          content: [
            "如果一个系统只是普通问答界面，就别急着叫 Agent。把名词说准，才能把技术预期、评估标准和工程投入说准。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "所有 Agent 都必须会自己调用工具吗？",
      answer: ["通常是的。如果完全不能规划和执行外部动作，它更像增强版 Chatbot，而不是严格意义上的 Agent。"],
    },
    {
      question: "Copilot 和 Chatbot 的区别只在 UI 吗？",
      answer: ["不只在 UI。Copilot 更强调嵌入具体任务流，在正确时机给出建议或动作。"],
    },
    {
      question: "RAG 系统一定是聊天形态吗？",
      answer: ["不一定。RAG 可以服务于问答、搜索、客服、报表解释等多种产品形态。"],
    },
  ],
  related: [
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "模型怎么评估，为什么会幻觉、偏见，而且训练这么贵", slug: ["evaluation", "model-evaluation-hallucination-cost"] },
  ],
};
