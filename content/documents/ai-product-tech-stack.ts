import type { DocumentPage } from "@/content/schema";

export const productTechStackDocument: DocumentPage = {
  slug: ["applications", "ai-product-tech-stack"],
  moduleId: "applications",
  title: "一个 AI 产品的完整技术栈，从模型到底层工程和前端交互",
  summary:
    "真正可用的 AI 产品，不只是接一个模型 API。它通常至少包含模型层、编排层、知识与工具层、评测安全层，以及用户真正能感知的应用层。",
  description:
    "很多项目一开始只看到聊天框和一个模型接口，做着做着才发现还要处理检索、提示词、工具权限、缓存、监控、评测和前端交互体验。把整条技术栈看清，才能判断项目到底缺哪一层。",
  readingTime: "12 分钟",
  level: "入门",
  order: 22,
  prerequisites: ["建议先读 Chatbot、Copilot、Agent、RAG 系统的区别，以及怎么评测一个 AI 系统。"],
  outcomes: [
    "建立 AI 产品完整技术栈的分层视角。",
    "知道一个对外可用系统通常要补哪些配套能力。",
    "能更准确地判断一个 AI 项目卡在模型、工程还是交互层。",
  ],
  takeaway: "AI 产品不是“模型 + 页面”这么简单，而是一条从能力到底层治理再到用户体验的完整系统链路。",
  sections: [
    {
      id: "stack-layers",
      title: "先把完整技术栈分层",
      summary: "只有先分层，后面的问题才能定位到位。",
      blocks: [
        {
          type: "cards",
          title: "一个典型 AI 产品的五层结构",
          items: [
            { title: "模型层", description: "基础模型、Embedding 模型、重排模型等核心能力。" },
            { title: "编排层", description: "提示词模板、上下文管理、Agent 流程、路由策略。" },
            { title: "知识与工具层", description: "RAG、数据库、搜索、业务 API、函数调用。" },
            { title: "治理层", description: "评测、安全、缓存、监控、权限、审计。" },
            { title: "应用层", description: "前端界面、交互流程、反馈机制和业务逻辑。" },
          ],
        },
      ],
    },
    {
      id: "request-lifecycle",
      title: "一次用户请求通常会穿过哪些环节",
      summary: "从聊天框到最终答案，中间往往经过很多层。",
      blocks: [
        {
          type: "steps",
          title: "典型请求链路",
          items: [
            { title: "接收用户输入", description: "前端把问题、上下文和用户态信息送入系统。" },
            { title: "任务编排", description: "系统判断是直接回答、先检索，还是调用工具。" },
            { title: "知识与工具补充", description: "按需要接 RAG、数据库或业务系统返回额外信息。" },
            { title: "生成与约束", description: "模型输出结果，再经过安全、格式和规则校验。" },
            { title: "反馈与监控", description: "记录日志、用户反馈和失败案例，为后续优化提供依据。" },
          ],
        },
      ],
    },
    {
      id: "where-projects-get-stuck",
      title: "AI 项目最常卡在哪几层",
      summary: "很多团队以为卡在模型，实际上经常卡在别处。",
      blocks: [
        {
          type: "comparison",
          title: "典型卡点",
          columns: ["表面现象", "更可能的根因"],
          rows: [
            { label: "答案不稳定", values: ["看起来像模型太弱。", "也可能是提示词约束、检索质量或上下文管理有问题。"] },
            { label: "知识答不准", values: ["看起来要换更大模型。", "也可能是 RAG 切片、召回和重排没做好。"] },
            { label: "上线风险高", values: ["看起来模型不安全。", "也可能是权限、审计、评测和回滚机制缺失。"] },
            { label: "用户不爱用", values: ["看起来是模型体验一般。", "也可能是前端交互、时机设计和业务流程嵌入不足。"] },
          ],
        },
      ],
    },
    {
      id: "builder-mindset",
      title: "做 AI 产品时更有效的思维方式",
      summary: "把它当系统工程，而不是单点能力展示。",
      blocks: [
        {
          type: "list",
          items: [
            "先定义用户任务闭环，再决定模型该扮演什么角色。",
            "先分清哪些问题该交给参数，哪些问题该交给检索、工具和规则。",
            "把评测和监控当基础设施，而不是发布前的附属流程。",
            "把前端交互当能力放大器。好的 AI 体验很大程度上来自流程设计，而不是只来自模型本身。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "是不是所有 AI 产品最后都会做成 Agent？",
      answer: ["不一定。很多高价值产品只需要稳定的 Copilot 或 RAG 能力，不必强行追求全自动多步执行。"],
    },
    {
      question: "前端在 AI 产品里重要吗？",
      answer: ["非常重要。用户如何输入、何时触发、怎样查看依据、怎样纠错，都会直接影响 AI 能力是否真正被感知到。"],
    },
    {
      question: "读完整套内容后应该怎么开始做项目？",
      answer: ["先选一个具体任务场景，明确评测标准，再决定是直接调用模型、接 RAG，还是需要工具调用与工作流编排。"],
    },
  ],
  related: [
    { title: "Chatbot、Copilot、Agent、RAG 系统的区别，别把所有 AI 产品都叫助手", slug: ["applications", "chatbot-copilot-agent-rag"] },
    { title: "怎么评测一个 AI 系统，把离线评测、人工评测和线上反馈串起来", slug: ["evaluation", "evaluating-ai-systems"] },
  ],
};
