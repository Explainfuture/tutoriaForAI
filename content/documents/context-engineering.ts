import type { DocumentPage } from "@/content/schema";

export const contextEngineeringDocument: DocumentPage = {
  slug: ["inference", "context-engineering"],
  moduleId: "inference",
  title: "上下文工程是什么，为什么 Prompt 不再只是写一句提示词",
  summary:
    "早期大家讨论的是 prompt 怎么写，现在更核心的问题是：模型这一轮到底看到了什么信息，以及这些信息被怎样组织。",
  description:
    "当模型能力越来越强，单句提示词已经不够解释真实系统。系统消息、历史对话、检索内容、工具结果、输出格式约束，都会一起决定最后答案。",
  readingTime: "10 分钟",
  level: "入门",
  order: 16,
  prerequisites: ["建议先读推理、上下文窗口与采样参数。"],
  outcomes: [
    "理解 prompt engineering 和 context engineering 的区别。",
    "知道一个真实 AI 系统的上下文通常由哪些部分组成。",
    "掌握几种能稳定提升回答质量的上下文组织方法。",
  ],
  takeaway:
    "模型回答得好不好，往往不只取决于你问了什么，更取决于你把哪些信息、按什么顺序、以什么格式放进了它的上下文。",
  sections: [
    {
      id: "prompt-to-context",
      title: "为什么现在更强调上下文工程",
      summary: "因为现代 AI 产品早已不是“用户输入一句话，模型回一句话”这么简单。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "在 GPT 刚火起来的时候，很多人把重点放在 prompt engineering，也就是怎么把一句提示词写得更像咒语。但产品一复杂，你会立刻发现，模型看到的根本不只是那一句用户输入。",
            "真实系统里，模型还会同时看到系统规则、历史对话、用户画像、检索结果、工具返回值，甚至还会收到结构化输出要求。此时真正要设计的对象，已经变成了整份上下文。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一句定义",
          content: [
            "上下文工程就是围绕“给模型提供什么信息、如何组织这些信息、怎样控制它只关注重要部分”所做的系统设计。",
          ],
        },
      ],
    },
    {
      id: "context-parts",
      title: "一份上下文通常由哪些部分组成",
      summary: "把输入拆开看，很多问题会清楚很多。",
      blocks: [
        {
          type: "cards",
          title: "上下文的常见组成",
          items: [
            {
              title: "系统消息",
              description: "告诉模型角色、边界、风格和任务目标，是最顶层的行为约束。",
            },
            {
              title: "用户当前问题",
              description: "这一轮最直接的任务描述，通常决定模型眼前要解决什么。",
            },
            {
              title: "历史对话",
              description: "帮助模型理解前文，但也容易把无关噪声一起带进来。",
            },
            {
              title: "检索内容",
              description: "来自文档库、知识库或网页的外部信息，用来弥补模型参数知识的不足。",
            },
            {
              title: "工具结果",
              description: "计算、搜索、数据库查询等外部动作返回的事实结果，通常比模型自己猜更可靠。",
            },
            {
              title: "输出约束",
              description: "例如 JSON schema、回答模板、字数限制、必须引用依据等格式要求。",
            },
          ],
        },
      ],
    },
    {
      id: "practical-techniques",
      title: "最常用、也最实用的上下文组织技巧",
      summary: "好方法往往不是更花哨，而是让模型更容易抓住重点。",
      blocks: [
        {
          type: "steps",
          title: "四个高频技巧",
          items: [
            {
              title: "先给角色和目标，再给材料",
              description: "先说明模型是谁、要完成什么，再放入资料，能明显减少答非所问。",
            },
            {
              title: "把不同来源的信息分区",
              description: "用标题、分隔符、字段名把系统规则、用户问题、检索结果拆开，减少信息混淆。",
            },
            {
              title: "少给杂乱全文，多给筛选后的关键片段",
              description: "窗口不是越塞越满越好。真正重要的是把高相关内容压进来，把噪声排出去。",
            },
            {
              title: "让输出结构先固定下来",
              description: "对复杂任务先定义输出字段、步骤或评价标准，模型更容易稳定执行。",
            },
          ],
        },
        {
          type: "code",
          title: "一个更像工程输入的上下文结构",
          language: "text",
          code:
            "[System]\\n你是面向计算机专业新生的 AI 导师，回答要准确、循序渐进。\\n\\n[Task]\\n解释什么是向量数据库，并说明它在 RAG 中的作用。\\n\\n[Retrieved Knowledge]\\n1. 向量数据库保存 Embedding。\\n2. 检索阶段先召回，再可能重排。\\n3. 它不等于传统关系型数据库。\\n\\n[Output Format]\\n- 用 3 段说明\\n- 每段不超过 80 字\\n- 最后补一个现实类比",
        },
      ],
    },
    {
      id: "compression-memory",
      title: "为什么摘要、压缩和记忆会变成上下文工程的一部分",
      summary: "窗口有限，历史一长，就必须学会取舍。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "上下文窗口再大也不是无限的。多轮对话、长文档问答、工具调用链一复杂，原始信息很快就会塞满窗口。于是系统开始需要做两件事：一是压缩，二是选择。",
            "压缩指的是把历史过程总结成更短但不丢关键约束的摘要；选择指的是从大量候选信息里，只挑最相关、最可信、最能帮助当前任务的部分放进上下文。",
          ],
        },
        {
          type: "list",
          title: "典型做法",
          items: [
            "对长对话做阶段性 summary，把偏好、目标和中间结论提炼出来。",
            "把用户长期稳定偏好写成 profile，不必每轮都重复整段历史。",
            "检索时先粗召回，再压缩或重排，避免把大段无关内容直接塞给模型。",
            "工具调用后只保留结论和关键观察，不把整个原始日志全部回灌。",
          ],
        },
      ],
    },
    {
      id: "common-mistakes",
      title: "新手最常见的几个误区",
      summary: "很多“模型不行”，其实是上下文设计不行。",
      blocks: [
        {
          type: "comparison",
          title: "常见误区对照",
          columns: ["误区", "更合理的做法"],
          rows: [
            {
              label: "把所有资料一股脑塞进去",
              values: ["以为信息越多越好。", "优先保证相关性和结构清晰，宁少勿乱。"],
            },
            {
              label: "所有要求写在一句超长提示词里",
              values: ["规则、任务、资料混成一团。", "拆成系统规则、任务描述、材料输入、输出格式四层更稳。"],
            },
            {
              label: "每轮都带完整历史",
              values: ["窗口被无关旧内容挤爆。", "该摘要就摘要，该遗忘就遗忘。"],
            },
            {
              label: "只盯 prompt 文案，不看系统链路",
              values: ["把问题理解成“文案优化”。", "从检索、记忆、工具返回和格式校验一起看。"],
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "工程视角的核心判断",
          content: [
            "如果你能回答“这一轮模型到底看到了哪些信息，为什么是这些，不是那些”，你才算真正开始做上下文工程。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "上下文工程是不是只是 prompt engineering 的新说法？",
      answer: [
        "不是。prompt engineering 更像写提示词技巧，而上下文工程关注的是整份输入的来源、结构、裁剪和调度。",
      ],
    },
    {
      question: "上下文越长越好吗？",
      answer: [
        "不一定。长上下文能装更多信息，但也会带来噪声、成本和注意力稀释问题。高质量选择通常比盲目堆长更重要。",
      ],
    },
    {
      question: "这和 RAG、记忆有什么关系？",
      answer: [
        "RAG 负责在外部找信息，记忆负责跨轮或跨会话保留关键状态，而上下文工程负责决定哪些信息真的进入这一轮模型输入。",
      ],
    },
  ],
  related: [
    { title: "推理、上下文窗口与采样参数，模型上线后是怎么给出答案的", slug: ["inference", "inference-context-and-sampling"] },
    { title: "AI 里的记忆是什么，上下文、RAG、用户画像和长期记忆有什么区别", slug: ["rag", "memory-in-ai-systems"] },
  ],
};
