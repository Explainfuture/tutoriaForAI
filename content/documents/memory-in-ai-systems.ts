import type { DocumentPage } from "@/content/schema";

export const memorySystemsDocument: DocumentPage = {
  slug: ["rag", "memory-in-ai-systems"],
  moduleId: "rag",
  title: "AI 里的记忆是什么，上下文、RAG、用户画像和长期记忆有什么区别",
  summary:
    "当大家开始期待 AI 不只会聊天，还能持续理解你、记住偏好、承接长期任务时，记忆就从“可选项”变成了关键能力。",
  description:
    "很多人会把上下文、RAG 和记忆混在一起。它们确实都在给模型补信息，但解决的不是同一个问题：有的是这一轮能看到什么，有的是去外部找资料，有的是跨轮保存状态。",
  readingTime: "11 分钟",
  level: "入门",
  order: 20,
  prerequisites: ["建议先读 RAG 是什么、向量数据库与重排。"],
  outcomes: [
    "分清上下文、RAG、用户画像和长期记忆各自的职责。",
    "理解为什么 Agent 时代会更依赖记忆系统。",
    "掌握设计记忆时最重要的几个工程原则。",
  ],
  takeaway:
    "记忆不是把所有历史永久保存，而是让系统在合适的时候，拿回真正有价值、可长期复用的状态信息。",
  sections: [
    {
      id: "why-memory-matters",
      title: "为什么聊天时代之后，记忆突然变重要了",
      summary: "因为用户期待的已经不是一次性回答，而是连续协作。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "早期的 GPT 产品更像一次性问答机。你问，它答；关掉窗口，下次基本重新开始。这样的体验虽然惊艳，但很快就暴露出问题：它不记得你的长期目标，也接不住跨天、跨任务的连续协作。",
            "一旦产品开始向 Copilot 和 Agent 方向走，记忆就变得关键。因为系统不只要回答，还要保持状态、延续偏好、理解上下文演进，并在未来某个时刻重新利用过去的信息。",
          ],
        },
      ],
    },
    {
      id: "four-kinds-of-memory",
      title: "最容易混淆的四类能力",
      summary: "它们都在“补信息”，但本质不同。",
      blocks: [
        {
          type: "comparison",
          title: "四类常见信息机制",
          columns: ["它解决什么问题", "典型例子"],
          rows: [
            {
              label: "上下文窗口",
              values: ["这一轮模型眼前能看到什么。", "本轮问题、系统提示、最近几轮对话。"],
            },
            {
              label: "RAG",
              values: ["临时去外部找资料补知识。", "查询公司知识库、检索产品文档。"],
            },
            {
              label: "用户画像",
              values: ["保存相对稳定的用户偏好和背景。", "用户是计算机专业、喜欢代码示例、偏好中文解释。"],
            },
            {
              label: "长期记忆",
              values: ["保存可跨任务复用的经历、结论或状态。", "你上周做到第几章、项目当前待办、反复出现的错误。"],
            },
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一个简单判断法",
          content: [
            "如果信息是“这一轮必须看见的”，它更像上下文；如果信息需要“按需查回”，它更像检索或记忆。",
          ],
        },
      ],
    },
    {
      id: "memory-design",
      title: "一个好记忆系统通常怎么设计",
      summary: "重点不是存得多，而是存得准、取得到、拿回来后真有用。",
      blocks: [
        {
          type: "steps",
          title: "记忆系统的基本流程",
          items: [
            {
              title: "先判断什么值得记",
              description: "不是每轮聊天都该落库，优先保存长期有效的偏好、目标、里程碑和反复出现的约束。",
            },
            {
              title: "把记忆写成结构化片段",
              description: "比起原始长文本，带时间、来源、主题和置信度的结构化记忆更容易被后续利用。",
            },
            {
              title: "在合适时机检索回来",
              description: "只有当当前任务真的相关时再召回，否则会把陈旧信息和噪声带进上下文。",
            },
            {
              title: "定期更新、合并和遗忘",
              description: "记忆不是只增不减。过期偏好、被新事实覆盖的旧结论，都应该被修正或删除。",
            },
          ],
        },
      ],
    },
    {
      id: "agent-memory",
      title: "为什么 Agent 比 Chatbot 更需要记忆",
      summary: "因为 Agent 面对的是长期任务，而不是单条回复。",
      blocks: [
        {
          type: "cards",
          title: "Agent 常见需要记住的东西",
          items: [
            {
              title: "任务状态",
              description: "当前进行到哪一步、还剩哪些待办、哪些步骤失败过。",
            },
            {
              title: "用户偏好",
              description: "例如输出格式、通知频率、语言风格、权限习惯等长期偏好。",
            },
            {
              title: "环境事实",
              description: "例如项目目录、常用工具、账号边界、业务系统规则等可复用背景。",
            },
            {
              title: "经验反馈",
              description: "哪些方案曾经成功，哪些路径经常失败，用于后续规划和纠错。",
            },
          ],
        },
        {
          type: "paragraph",
          content: [
            "如果没有记忆，Agent 很容易每次都像第一天上班：重新理解背景、重新试错、重新犯同样的错误。记忆系统的意义，就是让它的后续动作能带上历史沉淀。",
          ],
        },
      ],
    },
    {
      id: "safety-privacy",
      title: "做记忆系统时最容易忽视的两件事：过期和隐私",
      summary: "记忆越强，治理要求越高。",
      blocks: [
        {
          type: "list",
          title: "必须明确的原则",
          items: [
            "记录前要先判断这条信息是否真的值得长期保存。",
            "给记忆设置更新时间、来源和过期策略，避免旧信息误导系统。",
            "让用户知道系统记了什么，并提供查看、修改和删除入口。",
            "敏感信息默认慎存，尤其是账号、财务、隐私、医疗等高风险内容。",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "一个常见风险",
          content: [
            "错误的长期记忆比一次性错误回答更危险，因为它会在很多轮任务里持续污染决策。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "RAG 算记忆吗？",
      answer: [
        "严格说不完全算。RAG 更像按需访问外部知识源；记忆更强调和某个用户、任务或系统经历相关的可持续状态。",
      ],
    },
    {
      question: "是不是把所有聊天记录都存起来就有记忆了？",
      answer: [
        "不是。原始记录只是素材，真正的记忆系统需要筛选、提炼、召回和更新机制。",
      ],
    },
    {
      question: "什么时候不需要做长期记忆？",
      answer: [
        "如果产品只是一次性问答或纯内容生成工具，长期记忆未必必要。只有当任务存在连续性、个性化或长期协作需求时，记忆价值才明显。",
      ],
    },
  ],
  related: [
    { title: "RAG 是什么，从“模型会遗忘知识”到“把外部资料接进生成流程”", slug: ["rag", "what-is-rag"] },
    { title: "Tool Use 是什么，函数调用、工作流和 Agent 为什么会出现", slug: ["applications", "tool-use-and-function-calling"] },
  ],
};
