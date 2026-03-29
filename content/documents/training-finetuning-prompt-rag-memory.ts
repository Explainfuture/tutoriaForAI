import type { DocumentPage } from "@/content/schema";

export const capabilityBoundaryDocument: DocumentPage = {
  slug: ["applications", "what-training-finetuning-prompt-rag-memory-change"],
  moduleId: "applications",
  title: "训练、微调、Prompt、RAG、记忆，分别改的到底是什么",
  summary:
    "很多初学者学到后面会产生一个很典型的混乱：这些词都在“让 AI 变强”，但它们到底分别是在改模型、改输入、补知识，还是补状态？这篇文章专门把边界讲清。",
  description:
    "一旦把训练、微调、Prompt、RAG 和记忆的作用层分清，很多工程判断会立刻变简单。你会知道某个问题到底该改参数、改上下文，还是改系统结构。",
  readingTime: "10 分钟",
  level: "入门",
  order: 27,
  prerequisites: ["建议先读训练、后训练、上下文工程、RAG 和记忆。"],
  outcomes: [
    "分清训练、微调、Prompt、RAG 和记忆分别作用在哪一层。",
    "知道什么问题该改参数，什么问题该改输入或系统。",
    "建立更清晰的 AI 工程分层视角。",
  ],
  takeaway:
    "这些技术都在提升系统表现，但动手的位置完全不同：训练和微调主要改参数，Prompt 改当前输入，RAG 补外部知识，记忆补跨轮状态。位置不一样，能解决的问题也不一样。",
  sections: [
    {
      id: "one-map-first",
      title: "先把它们放到一张图里",
      summary: "不把位置摆清楚，后面很容易把几个词混成一团。",
      blocks: [
        {
          type: "comparison",
          title: "五类能力分别在改什么",
          columns: ["它主要改哪里", "更擅长解决什么问题"],
          rows: [
            {
              label: "训练",
              values: ["改模型参数本身。", "让模型学会通用语言和基础能力。"],
            },
            {
              label: "微调",
              values: ["也改参数，但目标更具体。", "让模型更贴近某类任务、风格或行为。"],
            },
            {
              label: "Prompt / 上下文工程",
              values: ["改这一轮输入。", "让模型在当前任务里更好地理解要求。"],
            },
            {
              label: "RAG",
              values: ["补外部知识到当前上下文。", "处理新知识、私有知识、可追溯知识。"],
            },
            {
              label: "记忆",
              values: ["补跨轮或跨会话状态。", "处理长期偏好、历史目标和持续协作。"],
            },
          ],
        },
      ],
    },
    {
      id: "training-vs-finetuning",
      title: "训练和微调：都改参数，但不是一回事",
      summary: "它们都动权重，但作用范围和成本差很多。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "训练是从大规模数据里让模型长出基础能力，通常成本极高，目标也更通用。微调则是在已有模型之上继续调整参数，让它更适合某类具体任务、语气、格式或领域。",
            "所以二者的共同点是都在改参数，不同点是：训练更像“造一颗脑子”，微调更像“把这颗脑子往某个方向继续塑形”。",
          ],
        },
      ],
    },
    {
      id: "prompt-rag-memory",
      title: "Prompt、RAG 和记忆：都不一定改参数，但作用也完全不同",
      summary: "它们都发生在使用阶段，却补的是不同短板。",
      blocks: [
        {
          type: "cards",
          title: "三者的职责边界",
          items: [
            {
              title: "Prompt / 上下文工程",
              description: "关注的是这一轮怎么问、给哪些材料、怎样约束输出。重点是当前任务组织。",
            },
            {
              title: "RAG",
              description: "关注的是模型眼前缺什么知识，要去外部查什么资料。重点是补知识证据。",
            },
            {
              title: "记忆",
              description: "关注的是系统要不要记住用户偏好、任务状态和长期信息。重点是补连续状态。",
            },
          ],
        },
      ],
    },
    {
      id: "where-tool-use-fits",
      title: "那 Tool Use 又在补什么",
      summary: "它补的不是知识，而是行动能力。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果说 RAG 是让模型“先查再答”，记忆是让模型“别每次都忘记”，那 Tool Use 则是让模型“别只会说，还能做动作”。比如搜索、查数据库、运行代码、调用业务 API，都属于这一层。",
            "这也是为什么很多 AI 系统最终会同时拥有 Prompt、RAG、记忆和 Tool Use。因为它们分别在补理解、知识、状态和行动。",
          ],
        },
      ],
    },
    {
      id: "engineering-judgment",
      title: "做项目时最重要的判断方式",
      summary: "先问问题属于哪一层，再决定该用什么技术。",
      blocks: [
        {
          type: "list",
          title: "一个实用判断框架",
          items: [
            "如果问题是“模型根本不会”，先考虑训练或微调。",
            "如果问题是“模型会，但这一轮没理解好任务”，先改 Prompt 或上下文工程。",
            "如果问题是“模型缺当前知识或企业资料”，先考虑 RAG。",
            "如果问题是“系统跨轮丢状态、忘偏好”，先做记忆。",
            "如果问题是“系统只能建议，不能真正执行”，先考虑 Tool Use 或工作流。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "很多误判都源于位置判断错误",
          content: [
            "把知识问题错当成能力问题，就会盲目想微调；把状态问题错当成 Prompt 问题，就会越写提示词越长。先分层，后选技术。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "RAG 和记忆看起来都像“存东西再拿回来”，区别到底在哪？",
      answer: [
        "RAG 更偏向查外部知识源，通常面向文档和事实；记忆更偏向保存与用户、任务、系统经历有关的长期状态。",
      ],
    },
    {
      question: "Prompt 做得足够好，是不是就不需要 RAG？",
      answer: [
        "不一定。Prompt 只能更好地组织已有信息，不能凭空补上模型参数里没有的新知识或私有资料。",
      ],
    },
    {
      question: "这篇后面推荐读什么？",
      answer: [
        "建议接着看“什么时候该微调，什么时候该做 RAG”，它会把这里的边界判断继续推进到工程决策层。",
      ],
    },
  ],
  related: [
    { title: "什么时候该微调，什么时候该做 RAG：知识问题和能力问题要分开处理", slug: ["rag", "when-to-finetune-vs-rag"] },
    { title: "Tool Use 与函数调用是什么：模型为什么需要外部工具", slug: ["applications", "tool-use-and-function-calling"] },
  ],
};
