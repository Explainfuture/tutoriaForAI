import type { DocumentPage } from "@/content/schema";

export const studyRoadmapDocument: DocumentPage = {
  slug: ["foundations", "how-to-study-this-ai-course"],
  moduleId: "foundations",
  title: "这套 AI 入门课怎么学：从模型到 RAG 再到 Agent 的路线图",
  summary:
    "这不是一套按热词堆起来的文章列表，而是一条从模型原理、到真实系统、再到 Agent 工程能力的学习路径。先搞清它的地图，再进入每一章，你会学得快很多。",
  description:
    "很多初学者不是学不动，而是不知道这些概念之间到底是什么关系。这篇导读会先把全站串起来，告诉你为什么先学这个、后学那个，以及如果你只关心某个方向该怎么跳读。",
  readingTime: "9 分钟",
  level: "入门",
  order: 1,
  prerequisites: ["无。建议把它当成整套内容的起点。"],
  outcomes: [
    "看懂整套课程的主线，而不是把文章当成零散知识点。",
    "知道每个模块分别在解决什么问题。",
    "根据自己的目标，选择完整学习或定向跳读路径。",
  ],
  takeaway:
    "这套课程真正想建立的，不是术语记忆，而是从模型能力到系统落地的连续认知。你知道每一章为什么存在，后面的内容才会连起来。",
  sections: [
    {
      id: "course-purpose",
      title: "这套课到底在教什么",
      summary: "不是只讲大模型原理，也不是只讲产品案例，而是把两者接起来。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "很多 AI 入门内容的问题在于，要么只讲概念科普，让人看完觉得神奇但不会落地；要么直接讲工程热词，让人知道 RAG、Agent、Tool Use，却不知道它们为什么会出现。",
            "这套课的目标，是让一个 0 AI 基础、但有计算机背景的学生，既知道模型为什么能工作，也知道它在真实系统里为什么还需要上下文、检索、记忆、工具和评测。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一句话定位",
          content: [
            "这是从“模型如何长出能力”到“能力如何变成产品系统”的一条完整路线，而不是单纯的大模型名词表。",
          ],
        },
      ],
    },
    {
      id: "module-map",
      title: "10 个模块分别在解决什么问题",
      summary: "先把整张地图看清，再去读每一篇。",
      blocks: [
        {
          type: "steps",
          title: "模块主线",
          items: [
            {
              title: "AI 基础认知",
              description: "先分清 AI、机器学习、深度学习和大模型的关系，建立全局地图。",
            },
            {
              title: "数学基础 + 数据表示",
              description: "用向量、概率、Embedding、Token 这些最关键的概念，理解文本是怎么变成模型可处理对象的。",
            },
            {
              title: "模型结构 + 训练",
              description: "理解神经网络、Transformer、预训练、后训练分别做了什么，模型为什么会长出语言能力。",
            },
            {
              title: "推理 + 上下文",
              description: "理解模型上线后如何逐 token 生成答案，以及为什么上下文设计会直接影响结果。",
            },
            {
              title: "RAG + 记忆",
              description: "理解为什么光靠参数不够，系统还要学会查资料、保存状态和跨轮协作。",
            },
            {
              title: "评测 + 应用工程",
              description: "把能力放回真实产品里，看幻觉、成本、Tool Use、工作流、Agent 和完整技术栈。",
            },
          ],
        },
      ],
    },
    {
      id: "why-this-order",
      title: "为什么学习顺序要这样排",
      summary: "因为后面的系统能力，都是建立在前面这些基础之上的。",
      blocks: [
        {
          type: "connections",
          title: "前后依赖关系",
          items: [
            { from: "Token / Embedding", to: "Transformer 与训练", relationship: "先理解输入表示，才知道模型在学什么。" },
            { from: "训练与后训练", to: "推理与上下文", relationship: "先知道能力怎么来，再知道上线后如何被使用。" },
            { from: "推理与上下文", to: "RAG 与记忆", relationship: "先理解模型为什么会丢知识或忘前文，才理解为什么需要外部补强。" },
            { from: "RAG / 记忆 / Tool Use", to: "Agent", relationship: "Agent 不是凭空出现，而是这些能力拼起来后的系统升级。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "如果你一上来就看 Agent，通常会觉得概念很多但抓不住主线。因为 Agent 只是最后一层外显形态，它下面其实叠着模型、推理、上下文、检索、记忆、工具和工作流。",
          ],
        },
      ],
    },
    {
      id: "three-reading-paths",
      title: "三种推荐读法",
      summary: "根据你的目标，不一定非得完全线性阅读。",
      blocks: [
        {
          type: "cards",
          title: "推荐路径",
          items: [
            {
              title: "完整学习路径",
              description: "适合第一次系统入门。按课程顺序读，从基础认知一路读到 Agent，理解最完整。",
            },
            {
              title: "RAG / Agent 定向路径",
              description: "先读这篇导读，再读“大模型为什么看起来像会思考”“上下文工程”“RAG”“记忆”“GPT 到 Agent”“Tool Use”。",
            },
            {
              title: "工程落地路径",
              description: "如果你更关心做产品，可重点读“训练 vs 微调 vs Prompt vs RAG vs 记忆”“今天主流 AI 产品是怎么组成的”“什么时候微调，什么时候做 RAG”“工作流 vs Agent”“AI 产品技术栈”。",
            },
          ],
        },
      ],
    },
    {
      id: "study-advice",
      title: "怎么读，收获会更大",
      summary: "别把它当成连续刷题，而要不断把概念接回系统。",
      blocks: [
        {
          type: "list",
          items: [
            "每读完一篇，都问自己：这个能力是在改参数、改输入、补知识、补状态，还是补行动。",
            "看到新名词时，不急着背定义，先判断它在整条链路里的位置。",
            "遇到容易混淆的概念，不只看单篇，要回到比较型文章里一起看。",
            "学到 RAG、记忆、Tool Use 和 Agent 时，始终记住：它们都是在补模型原生能力的边界。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "最重要的阅读习惯",
          content: [
            "如果你能一直回答“这个技术到底是在补哪块短板”，这套课你就真的学进去了。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "我完全没有 AI 基础，真的能直接读吗？",
      answer: [
        "可以。这套内容默认读者有基础计算机背景，但不要求你提前懂机器学习。建议先读这篇导读，再从第一章按顺序开始。",
      ],
    },
    {
      question: "如果我只关心 RAG 和 Agent，要不要跳过前面？",
      answer: [
        "可以定向跳读，但至少建议先补“大模型为什么看起来像会思考”“推理与上下文”“RAG”这几篇，否则后面的工程判断会比较飘。",
      ],
    },
    {
      question: "这篇导读读完之后最应该接哪一篇？",
      answer: [
        "如果你想完整学，就接“AI、机器学习、深度学习、大模型的关系”；如果你想先感受魅力，就接“大模型为什么看起来像会思考”。",
      ],
    },
  ],
  related: [
    { title: "AI、机器学习、深度学习、大模型的关系", slug: ["foundations", "ai-ml-dl-llm"] },
    { title: "从 GPT 时代到 Agent 时代，AI 应用能力是怎么一步步长出来的", slug: ["applications", "gpt-to-agent-era"] },
  ],
};

