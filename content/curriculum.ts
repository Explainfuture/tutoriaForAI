import type { CurriculumModule } from "@/content/schema";

export const curriculumModules: CurriculumModule[] = [
  {
    id: "foundations",
    index: "01",
    title: "AI 基础认知",
    description: "先看清整套课程地图，再理解大模型为什么会表现出“像会思考”的能力。",
    chapters: [
      {
        title: "这套 AI 入门课怎么学：从模型到 RAG 再到 Agent 的路线图",
        description: "先建立学习路径和整站地图。",
        status: "ready",
        slug: ["foundations", "how-to-study-this-ai-course"],
      },
      {
        title: "AI、机器学习、深度学习、大模型的关系",
        description: "用一张层级图建立全局认知。",
        status: "ready",
        slug: ["foundations", "ai-ml-dl-llm"],
      },
      {
        title: "大模型为什么看起来像会思考",
        description: "从统计预测角度解释“智能感”。",
        status: "ready",
        slug: ["foundations", "why-llms-feel-like-thinking"],
      },
      {
        title: "为什么“预测下一个 Token”会长出理解、知识与推理能力",
        description: "补上从训练目标到能力感之间的关键桥梁。",
        status: "ready",
        slug: ["foundations", "why-next-token-prediction-leads-to-capabilities"],
      },
    ],
  },
  {
    id: "math",
    index: "02",
    title: "必要数学基础",
    description: "只保留理解训练与推理真正需要的数学直觉，不绕进证明细节。",
    chapters: [
      {
        title: "向量与矩阵是什么，为什么 AI 离不开它们",
        description: "理解表示、变换和批量计算。",
        status: "ready",
        slug: ["math", "vectors-and-matrices"],
      },
      {
        title: "概率、统计与不确定性",
        description: "理解模型为什么只能给出更可能的答案。",
        status: "ready",
        slug: ["math", "probability-statistics-uncertainty"],
      },
      {
        title: "损失函数、导数与梯度",
        description: "理解模型如何知道自己错在哪里。",
        status: "ready",
        slug: ["math", "loss-derivatives-and-gradients"],
      },
    ],
  },
  {
    id: "data",
    index: "03",
    title: "数据与表示",
    description: "解释数据如何被整理、切分、编码并送入模型。",
    chapters: [
      {
        title: "Embedding 是什么",
        description: "理解文本为什么要先变成向量。",
        status: "ready",
        slug: ["data", "embedding"],
      },
      {
        title: "Token 与分词是什么",
        description: "模型真正看到的不是字面文本。",
        status: "ready",
        slug: ["data", "tokens-and-tokenization"],
      },
      {
        title: "数据清洗与标注",
        description: "训练数据为什么决定模型上限。",
        status: "ready",
        slug: ["data", "data-cleaning-and-labeling"],
      },
    ],
  },
  {
    id: "architecture",
    index: "04",
    title: "模型结构",
    description: "从神经网络、参数到 Transformer 建起结构认知。",
    chapters: [
      {
        title: "神经网络、层与参数是什么",
        description: "理解模型并不是魔法黑箱。",
        status: "ready",
        slug: ["architecture", "neural-network-layers-parameters"],
      },
      {
        title: "Attention 与 Transformer",
        description: "解释为什么 Transformer 适合语言任务。",
        status: "ready",
        slug: ["architecture", "attention-and-transformer"],
      },
    ],
  },
  {
    id: "training",
    index: "05",
    title: "训练全过程",
    description: "把前向传播、损失、反向传播和参数更新串起来。",
    chapters: [
      {
        title: "训练到底在训练什么",
        description: "理解参数如何逐步被调整。",
        status: "ready",
        slug: ["training", "what-training-optimizes"],
      },
      {
        title: "梯度下降与优化",
        description: "模型为什么会越来越像会做题的人。",
        status: "ready",
        slug: ["training", "gradient-descent-and-optimization"],
      },
    ],
  },
  {
    id: "post-training",
    index: "06",
    title: "预训练与后训练",
    description: "解释预训练、SFT、对齐、RLHF 和 DPO 的职责分工。",
    chapters: [
      {
        title: "预训练与后训练是什么",
        description: "理解“会说话”和“说得像人话”不是同一步。",
        status: "ready",
        slug: ["training", "pretraining-and-post-training"],
      },
      {
        title: "SFT、RLHF、DPO 的关系",
        description: "解释主流后训练方法的取舍。",
        status: "ready",
        slug: ["training", "sft-rlhf-dpo"],
      },
    ],
  },
  {
    id: "inference",
    index: "07",
    title: "推理与使用阶段",
    description: "解释模型上线后如何根据提示词生成答案，以及上下文如何真正影响结果。",
    chapters: [
      {
        title: "推理、上下文窗口与采样参数",
        description: "理解 temperature、top-k、top-p。",
        status: "ready",
        slug: ["inference", "inference-context-and-sampling"],
      },
      {
        title: "上下文工程是什么，为什么 Prompt 不再只是写一句提示词",
        description: "理解系统提示、历史、检索结果和输出格式如何一起组成上下文。",
        status: "ready",
        slug: ["inference", "context-engineering"],
      },
      {
        title: "为什么同一个问题答案会不同",
        description: "理解随机性、采样和提示词敏感性。",
        status: "ready",
        slug: ["inference", "why-same-question-different-answers"],
      },
    ],
  },
  {
    id: "rag",
    index: "08",
    title: "RAG 与知识增强",
    description: "先补足 Embedding、检索和排序这些前置能力，再讲 RAG、切块、记忆和知识增强系统。",
    chapters: [
      {
        title: "学 RAG 前，为什么要先懂 Embedding、向量相似度和检索",
        description: "先把 RAG 依赖的表示与检索基础串起来。",
        status: "ready",
        slug: ["rag", "why-rag-requires-embedding-and-retrieval"],
      },
      {
        title: "RAG 是什么",
        description: "从问题背景到完整流程一次讲透。",
        status: "ready",
        slug: ["rag", "what-is-rag"],
      },
      {
        title: "向量数据库与重排",
        description: "理解检索系统的工程细节。",
        status: "ready",
        slug: ["rag", "vector-database-and-reranking"],
      },
      {
        title: "文档为什么要切块：Chunk 是怎么影响检索效果的",
        description: "理解 chunking 对召回和生成的直接影响。",
        status: "ready",
        slug: ["rag", "why-chunking-matters-in-rag"],
      },
      {
        title: "什么时候该微调，什么时候该做 RAG",
        description: "把知识问题和能力问题分开处理。",
        status: "ready",
        slug: ["rag", "when-to-finetune-vs-rag"],
      },
      {
        title: "AI 里的记忆是什么，上下文、RAG、用户画像和长期记忆有什么区别",
        description: "理解短期记忆、长期记忆和知识检索不是一回事。",
        status: "ready",
        slug: ["rag", "memory-in-ai-systems"],
      },
    ],
  },
  {
    id: "evaluation",
    index: "09",
    title: "模型评估与现实问题",
    description: "既拆解风险来源，也讲如何把评测真正接到产品迭代里。",
    chapters: [
      {
        title: "为什么模型会幻觉、偏见，而且训练和推理都很贵",
        description: "把能力放回真实世界的风险与成本约束里看。",
        status: "ready",
        slug: ["evaluation", "model-evaluation-hallucination-cost"],
      },
      {
        title: "怎么评测一个 AI 系统",
        description: "把离线评测、人工评测和线上反馈串成闭环。",
        status: "ready",
        slug: ["evaluation", "evaluating-ai-systems"],
      },
    ],
  },
  {
    id: "applications",
    index: "10",
    title: "应用与工程视角",
    description: "把模型、检索、工具、前端和业务流程串成完整产品图，也用当下主流产品形态把课程内容接回现实。",
    chapters: [
      {
        title: "训练、微调、Prompt、RAG、记忆，分别改的到底是什么",
        description: "先把几种最容易混淆的增强方式边界讲清。",
        status: "ready",
        slug: ["applications", "what-training-finetuning-prompt-rag-memory-change"],
      },
      {
        title: "今天主流 AI 产品是怎么组成的：从豆包、ChatGPT 类产品看系统分层",
        description: "把这两年最常见的产品能力拆回背后的系统结构。",
        status: "ready",
        slug: ["applications", "modern-ai-product-systems"],
      },
      {
        title: "从 GPT 时代到 Agent 时代，AI 应用能力是怎么一步步长出来的",
        description: "理解为什么行业会从聊天走到检索、工具调用和智能体。",
        status: "ready",
        slug: ["applications", "gpt-to-agent-era"],
      },
      {
        title: "Chatbot、Copilot、Agent、RAG 系统的区别",
        description: "从产品形态看 AI 应用落地。",
        status: "ready",
        slug: ["applications", "chatbot-copilot-agent-rag"],
      },
      {
        title: "Tool Use 与函数调用是什么：模型为什么需要外部工具",
        description: "理解模型为什么需要工具接口，才能真正接入外部世界。",
        status: "ready",
        slug: ["applications", "tool-use-and-function-calling"],
      },
      {
        title: "工作流和 Agent 有什么区别：AI 为什么从“会答”走向“会做”",
        description: "分清固定流程和自主规划系统的边界。",
        status: "ready",
        slug: ["applications", "workflow-vs-agent"],
      },
      {
        title: "一个 AI 产品的完整技术栈",
        description: "从模型到底层工程和前端交互。",
        status: "ready",
        slug: ["applications", "ai-product-tech-stack"],
      },
    ],
  },
];

