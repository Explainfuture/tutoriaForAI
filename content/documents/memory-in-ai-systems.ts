import type { DocumentPage } from "@/content/schema";

export const memorySystemsDocument: DocumentPage = {
  slug: ["rag", "memory-in-ai-systems"],
  moduleId: "rag",
  title: "AI 里的记忆是什么：从上下文、RAG 到 Agent 长期记忆的架构图",
  summary:
    "当系统开始承接长期任务时，记忆就不再是“把聊天记录存起来”这么简单。它更像一套完整架构：要分清记什么、何时写入、怎样召回、何时更新和遗忘。",
  description:
    "很多人会把上下文、RAG 和记忆混在一起。研究和工程实践越来越清楚地表明，它们都在补信息，但职责并不相同。把记忆讲成一套 forms、functions、dynamics 的架构，会比只背名词更有用。",
  readingTime: "13 分钟",
  level: "入门",
  order: 25,
  prerequisites: ["建议先读 RAG 是什么、向量数据库与重排、工作流和 Agent 有什么区别。"],
  outcomes: [
    "分清上下文、RAG、用户画像和长期记忆各自解决什么问题。",
    "理解记忆系统的三层架构：形式、功能、动态。",
    "知道 Agent 为什么比普通聊天产品更依赖外部记忆。",
    "拿到一个可落地的记忆系统最小设计框架。",
  ],
  takeaway:
    "记忆不是把所有历史永久保存，而是让系统在正确时机，取回真正有价值、可长期复用的状态信息。",
  sections: [
    {
      id: "why-memory-became-core",
      title: "为什么记忆在 Agent 时代突然从可选项变成核心能力",
      summary: "因为用户期待的已经不是一次性回答，而是连续协作。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "早期聊天型产品最惊艳的地方，是自然语言交互本身。你问，它答；关掉窗口，下次基本重新开始。这种模式足够展示模型能力，但不适合承接跨天、跨任务、跨工具的长期协作。",
            "一旦系统开始向 Copilot 和 Agent 方向走，它就必须记住更多东西：用户长期偏好、任务当前状态、过去试过哪些路径、哪些结论已经确认。没有记忆，系统每次都像第一天上班。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一个简单判断法",
          content: [
            "如果产品的价值来自连续合作，而不是单轮问答，记忆就不再是增强项，而是主干架构的一部分。",
          ],
        },
      ],
    },
    {
      id: "memory-vs-nearby-concepts",
      title: "先把最容易混淆的几类机制分开",
      summary: "它们都在补信息，但补的不是同一类信息。",
      blocks: [
        {
          type: "comparison",
          title: "四类高频机制",
          columns: ["它解决什么问题", "典型例子"],
          rows: [
            {
              label: "上下文窗口",
              values: ["这一轮模型眼前能看到什么。", "本轮问题、系统提示、最近几轮对话、临时约束。"],
            },
            {
              label: "RAG",
              values: ["按需去外部找知识。", "查询公司知识库、搜索最新政策、拉取产品文档。"],
            },
            {
              label: "用户画像",
              values: ["保存比较稳定的偏好和背景。", "偏好中文解释、喜欢代码示例、职业背景是学生或工程师。"],
            },
            {
              label: "长期记忆",
              values: ["保存可跨任务复用的状态、经历和结论。", "项目当前做到哪一步、之前失败过的方案、已经确认的选择。"],
            },
          ],
        },
        {
          type: "paragraph",
          content: [
            "可以把它们理解成四种不同的信息通道。上下文解决“这一轮看见什么”，RAG 解决“去哪里查知识”，用户画像解决“这个人一般是什么样”，长期记忆解决“过去发生过什么且未来还会有用”。",
          ],
        },
      ],
    },
    {
      id: "forms-of-memory",
      title: "第一层架构：记忆的形式是什么",
      summary: "研究里常见的区分方式，是先看记忆以什么形式存在。",
      blocks: [
        {
          type: "cards",
          title: "三种最常见的记忆形式",
          items: [
            {
              title: "参数内记忆",
              description: "知识被压进模型参数里，优点是调用时自然；缺点是更新慢、不透明，也不适合保存用户私有状态。",
            },
            {
              title: "上下文内工作记忆",
              description: "信息临时被塞进当前上下文，优点是简单直接；缺点是窗口有限，而且跨轮很难稳定延续。",
            },
            {
              title: "外部持久记忆",
              description: "状态被单独存储在库里，需要时再检索回来，适合长期任务、个性化协作和 Agent 系统。",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "为什么这层区分重要",
          content: [
            "如果不先分清记忆存在于参数、上下文还是外部存储，你后面就很难判断该用微调、长上下文还是独立记忆系统。",
          ],
        },
        {
          type: "paragraph",
          content: [
            "像 Memorizing Transformers 这类工作，本质上就在探索：能不能让模型在推理时拥有一个外部、可访问、可扩展的记忆区，而不是只依赖固定上下文和固定参数。",
          ],
        },
      ],
    },
    {
      id: "functions-of-memory",
      title: "第二层架构：记忆到底拿来做什么",
      summary: "只讨论“存哪里”还不够，还要看系统希望记忆解决哪一类任务问题。",
      blocks: [
        {
          type: "cards",
          title: "四类高价值功能",
          items: [
            {
              title: "连续协作",
              description: "让系统接住长期任务，不必每一轮都重新理解背景和目标。",
            },
            {
              title: "个性化",
              description: "保存用户偏好、风格、约束和惯例，让输出越来越像在和同一个人协作。",
            },
            {
              title: "经验复用",
              description: "把过去成功或失败的路径沉淀下来，减少重复试错。",
            },
            {
              title: "上下文减压",
              description: "不把所有历史都塞进窗口，而是只在需要时召回关键状态。",
            },
          ],
        },
        {
          type: "paragraph",
          content: [
            "这也是为什么记忆和 RAG 不能简单画等号。RAG 更像知识访问系统，而记忆更偏向状态管理和经验管理。两者可能共享检索技术，但服务的目标不一样。",
          ],
        },
      ],
    },
    {
      id: "dynamics-of-memory",
      title: "第三层架构：记忆要如何流动和演化",
      summary: "真正难的不是“能不能存”，而是“什么时候写、什么时候取、什么时候改、什么时候忘”。",
      blocks: [
        {
          type: "steps",
          title: "一个健康记忆系统的四步动态",
          items: [
            {
              title: "写入",
              description: "不是每轮对话都写库，只写长期有效的偏好、里程碑、结论、错误模式和关键状态。",
            },
            {
              title: "检索",
              description: "当前任务需要时再召回，否则只会把陈旧信息和噪声塞进上下文。",
            },
            {
              title: "更新",
              description: "新的事实会覆盖旧的事实，新的偏好会修正旧的偏好，记忆必须可演化。",
            },
            {
              title: "遗忘",
              description: "过期信息、错误结论和低价值噪声要被删除或降权，否则系统会被旧状态长期污染。",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "一个常见风险",
          content: [
            "错误的长期记忆比一次性错误回答更危险，因为它会在很多轮任务里持续污染后续决策。",
          ],
        },
      ],
    },
    {
      id: "minimal-architecture",
      title: "面向初学者，一个可落地的记忆系统最小架构长什么样",
      summary: "重点不是复杂，而是分层清楚。",
      blocks: [
        {
          type: "connections",
          title: "最小记忆系统链路",
          items: [
            {
              from: "用户对话与任务事件",
              to: "记忆筛选器",
              relationship: "先判断这条信息值不值得长期保存，而不是原样全量入库。",
            },
            {
              from: "记忆筛选器",
              to: "结构化记忆库",
              relationship: "把偏好、状态、结论、经验写成带时间、来源、主题的片段。",
            },
            {
              from: "当前任务",
              to: "记忆检索器",
              relationship: "按需召回与当前目标最相关的长期状态。",
            },
            {
              from: "记忆检索器",
              to: "上下文工程",
              relationship: "把真正相关的记忆片段注入 prompt，而不是把全历史塞进去。",
            },
            {
              from: "输出与结果反馈",
              to: "更新/遗忘机制",
              relationship: "根据新事实和用户反馈修正旧记忆，避免长期漂移。",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "初学者最值得记住的工程原则",
          content: [
            "好记忆系统的关键词不是“存得多”，而是“写得准、取得到、会更新、能遗忘”。",
          ],
        },
      ],
    },
    {
      id: "research-to-product",
      title: "这些论文对产品架构真正意味着什么",
      summary: "它们共同说明：记忆已经不是附属能力，而是长任务系统的基础设施。",
      blocks: [
        {
          type: "list",
          title: "三篇论文共同指向的产品判断",
          items: [
            "如果你希望系统处理更长链路任务，就不能只靠固定上下文窗口硬撑。",
            "如果你希望系统跨轮变得更像“同一个协作者”，就需要独立于 prompt 的状态层。",
            "如果你希望系统越用越聪明，就要让经验可写入、可检索、可更新，而不是只留在瞬时对话里。",
            "如果你希望课程能跟上当下 AI 产品形态，就必须把记忆讲成系统架构，而不是把它当成 RAG 的附属概念。",
          ],
        },
      ],
    },
    {
      id: "governance-and-risk",
      title: "记忆越强，治理要求越高",
      summary: "长期状态一旦出错，伤害会比单轮回答错误更持久。",
      blocks: [
        {
          type: "list",
          title: "必须明确的治理原则",
          items: [
            "记录前先判断这条信息是否值得长期保存。",
            "给记忆设置时间、来源、主题和过期策略。",
            "让用户知道系统记了什么，并能查看、修改和删除。",
            "敏感信息默认慎存，尤其是账号、财务、医疗和隐私数据。",
            "把错误长期记忆看成比一次性幻觉更高等级的风险。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "RAG 算记忆吗？",
      answer: [
        "不完全算。RAG 更像按需访问外部知识源；记忆更强调和某个用户、任务或系统经历相关的可持续状态。两者可能共享检索技术，但职责不同。",
      ],
    },
    {
      question: "是不是把所有聊天记录都存起来就有记忆了？",
      answer: [
        "不是。原始记录只是素材，真正的记忆系统需要筛选、提炼、召回、更新和遗忘机制。",
      ],
    },
    {
      question: "什么时候不需要做长期记忆？",
      answer: [
        "如果产品只是一次性问答或纯内容生成工具，长期记忆未必必要。只有当任务存在连续性、个性化或长期协作需求时，记忆价值才会明显上升。",
      ],
    },
  ],
  related: [
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "工作流和 Agent 有什么区别：AI 为什么从“会答”走向“会做”", slug: ["applications", "workflow-vs-agent"] },
    { title: "今天主流 AI 产品是怎么组成的：从豆包、ChatGPT 类产品看系统分层", slug: ["applications", "modern-ai-product-systems"] },
  ],
  sources: [
    {
      title: "Memorizing Transformers",
      href: "https://arxiv.org/abs/2203.08913",
      kind: "paper",
      note: "提出在 Transformer 推理过程中接入外部 kNN 记忆，核心启发是：长距离信息不一定都塞进固定上下文，也可以通过可访问记忆来补。",
    },
    {
      title: "MemLong: Memory-Augmented Retrieval for Long Text Generation",
      href: "https://arxiv.org/abs/2408.16967",
      kind: "paper",
      note: "把长期记忆和检索结合起来处理更长文本生成，直接说明“长上下文不够时，需要单独的记忆架构层”。",
    },
    {
      title: "Memory in the Age of AI Agents: A Systematic Survey",
      href: "https://arxiv.org/abs/2512.13564",
      kind: "survey",
      note: "把 Agent memory 拆成 forms、functions、dynamics 三层，非常适合作为教学站点里的记忆总框架。",
    },
  ],
};
