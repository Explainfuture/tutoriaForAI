import type { DocumentPage } from "@/content/schema";

export const gptToAgentDocument: DocumentPage = {
  slug: ["applications", "gpt-to-agent-era"],
  moduleId: "applications",
  title: "从 GPT 时代到 Agent 时代，AI 应用能力是怎么一步步长出来的",
  summary:
    "这几年 AI 产品的变化，不只是模型变强，而是整套能力边界在扩张：从会聊天，到会检索，到会调用工具，再到能承接多步任务。",
  description:
    "如果你把这段演进看成一条能力链，会更容易理解为什么行业会从 prompt、到 RAG、到 function calling、再到 memory 和 agent orchestration。",
  readingTime: "12 分钟",
  level: "入门",
  order: 23,
  prerequisites: ["建议先读预训练与后训练、RAG、上下文工程。"],
  outcomes: [
    "建立从 GPT 到 Agent 的技术演进主线。",
    "知道每次能力升级是在补哪块短板。",
    "理解为什么不是所有 AI 产品都需要 Agent。",
  ],
  takeaway:
    "从 GPT 到 Agent，并不是换了一个更炫的新名词，而是 AI 系统在一点点补上知识、行动、状态和闭环执行能力。",
  sections: [
    {
      id: "era-overview",
      title: "先把这几年的能力跃迁看成四个阶段",
      summary: "每一阶段都在解决上一阶段暴露出的核心短板。",
      blocks: [
        {
          type: "steps",
          title: "四个典型阶段",
          items: [
            {
              title: "阶段一：GPT 聊天时代",
              description: "模型靠参数内知识和上下文直接生成回答，核心魅力是自然语言交互本身。",
            },
            {
              title: "阶段二：RAG 与 Copilot 时代",
              description: "为了回答更新、更专业的问题，系统开始检索外部知识，并嵌入具体工作流。",
            },
            {
              title: "阶段三：Tool Use 与工作流时代",
              description: "为了真正做事，模型开始调用搜索、数据库、代码执行、业务 API 等外部工具。",
            },
            {
              title: "阶段四：Agent 时代",
              description: "系统不只会单步调用工具，而是能规划、执行、观察、修正，逐步完成更长链路任务。",
            },
          ],
        },
      ],
    },
    {
      id: "why-each-stage-happened",
      title: "为什么会一步步走到今天",
      summary: "因为上一代产品的限制，总会在真实使用中暴露出来。",
      blocks: [
        {
          type: "comparison",
          title: "每次升级在补什么",
          columns: ["原来的短板", "后来补上的能力"],
          rows: [
            {
              label: "只靠参数知识，信息会过时",
              values: ["聊天很强，但新知识和私有知识答不好。", "RAG 让模型学会临时看资料。"],
            },
            {
              label: "只会说，不会做",
              values: ["能给建议，但不能真正执行动作。", "Tool Use 让模型能调用外部系统。"],
            },
            {
              label: "只能单轮，不会持续协作",
              values: ["多步任务容易丢状态、重复犯错。", "记忆和状态管理让系统能跨轮延续。"],
            },
            {
              label: "单次调用不够完成复杂任务",
              values: ["复杂目标需要拆解、检查和修正。", "Agent 编排让系统形成执行闭环。"],
            },
          ],
        },
      ],
    },
    {
      id: "core-technologies",
      title: "这条演进背后，真正关键的技术有哪些",
      summary: "不是突然出现一个 Agent 模型，而是一批能力逐步拼起来。",
      blocks: [
        {
          type: "cards",
          title: "支撑能力跃迁的关键技术",
          items: [
            {
              title: "指令跟随与后训练",
              description: "让模型从“会续写”变成“更会执行人类任务”。",
            },
            {
              title: "长上下文与上下文工程",
              description: "让模型能在更复杂的信息环境里维持任务理解。",
            },
            {
              title: "RAG",
              description: "让系统在回答前先获取外部知识，而不是只依赖参数记忆。",
            },
            {
              title: "函数调用与结构化输出",
              description: "让模型能稳定地把意图转成机器可执行动作。",
            },
            {
              title: "记忆系统",
              description: "让系统跨轮保存偏好、状态和历史结论。",
            },
            {
              title: "规划、评估与回退机制",
              description: "让系统遇到复杂任务时，不只是盲目往前生成。",
            },
          ],
        },
      ],
    },
    {
      id: "why-it-feels-magical",
      title: "为什么这条演进会让人觉得 AI 越来越“像队友”",
      summary: "因为它开始具备了做事所需的几个关键维度。",
      blocks: [
        {
          type: "connections",
          title: "从能力到体验的映射",
          items: [
            { from: "更强的指令跟随", to: "更像在听懂你", relationship: "回答不再只是泛泛续写。" },
            { from: "RAG 和外部知识", to: "更像会查资料", relationship: "面对新问题时不再只能硬猜。" },
            { from: "Tool Use", to: "更像会操作系统", relationship: "不仅能建议，还能执行。" },
            { from: "记忆与状态", to: "更像有连续合作关系", relationship: "不会每次都从零开始。" },
            { from: "Agent 编排", to: "更像能独立推进任务", relationship: "会拆解、尝试、修正和收尾。" },
          ],
        },
      ],
    },
    {
      id: "not-everything-needs-agent",
      title: "但不是所有产品都该做成 Agent",
      summary: "能力更强，不代表成本更低、风险更小。",
      blocks: [
        {
          type: "list",
          title: "什么时候不必上 Agent",
          items: [
            "任务本身是单步的，直接问答或 RAG 就能解决。",
            "错误代价很高，但又缺少可靠校验和权限边界。",
            "用户更希望自己掌控过程，而不是让系统自动推进。",
            "业务价值主要来自稳定、可预测，而不是完全自动化。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "一个成熟的判断标准",
          content: [
            "先问任务闭环需不需要“规划 + 工具 + 记忆 + 自主推进”，而不是先问能不能贴上 Agent 这个词。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Agent 只是更强的聊天机器人吗？",
      answer: [
        "不是。聊天机器人主要解决交互问题，Agent 更强调多步规划、调用工具、维持状态和完成任务。",
      ],
    },
    {
      question: "GPT 时代最让人震撼的点是什么？",
      answer: [
        "是自然语言本身变成了通用接口。很多原本需要菜单、表单、命令的操作，突然可以用对话来表达。",
      ],
    },
    {
      question: "从学习路径上，这一页后面最适合接什么？",
      answer: [
        "建议接着看 Tool Use 和记忆系统，因为它们正是 GPT 走向 Agent 的关键桥梁。",
      ],
    },
  ],
  related: [
    { title: "Tool Use 是什么，函数调用、工作流和 Agent 为什么会出现", slug: ["applications", "tool-use-and-function-calling"] },
    { title: "Chatbot、Copilot、Agent、RAG 系统的区别，别把所有 AI 产品都叫助手", slug: ["applications", "chatbot-copilot-agent-rag"] },
  ],
};
