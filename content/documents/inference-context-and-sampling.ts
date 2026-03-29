import type { DocumentPage } from "@/content/schema";

export const inferenceDocument: DocumentPage = {
  slug: ["inference", "inference-context-and-sampling"],
  moduleId: "inference",
  title: "推理、上下文窗口与采样参数，模型上线后是怎么给出答案的",
  summary:
    "训练结束后，模型进入推理阶段。此时它不会再改参数，而是根据当前上下文和采样策略，一步步生成下一个 token。",
  description:
    "很多人以为模型回答问题像一次性吐出整段文字，实际它是按 token 逐步解码，temperature、top-p 等参数会直接影响输出风格。",
  readingTime: "8 分钟",
  level: "入门",
  order: 8,
  prerequisites: ["建议先读 Token 与分词、预训练与后训练。"],
  outcomes: [
    "知道推理阶段不再训练参数。",
    "理解上下文窗口限制模型能看到多少历史。",
    "能区分 temperature、top-k、top-p 对输出随机性的影响。",
  ],
  takeaway: "推理是按当前上下文逐 token 生成答案，采样参数决定它更保守还是更发散。",
  sections: [
    {
      id: "how-inference-works",
      title: "推理阶段到底在发生什么",
      summary: "模型是在重复做“看上下文，猜下一个 token”。",
      blocks: [
        {
          type: "visual",
          visual: "inference-sampling",
          caption: "推理时模型根据当前上下文给出候选 token 概率，再按采样策略选出下一个。",
        },
        {
          type: "paragraph",
          content: [
            "当你输入一个问题后，模型先读取当前上下文，然后计算下一个 token 的概率分布。选出一个 token 后，把它接到上下文后面，再继续预测下一个。",
            "这个过程会重复很多次，直到遇到停止条件，比如输出结束标记、达到最大长度，或者被系统主动截断。",
          ],
        },
      ],
    },
    {
      id: "context-window",
      title: "上下文窗口限制了什么",
      summary: "它决定模型这一轮推理能看见多少输入和历史输出。",
      blocks: [
        {
          type: "list",
          title: "窗口不足时会出现的现象",
          items: [
            "更早的对话内容被截掉，模型开始“忘记前文”。",
            "长文档问答中，重要段落可能根本没被看到。",
            "系统提示词、用户输入和模型输出会一起占用窗口。",
            "窗口越大，通常显存和时延压力也越高。",
          ],
        },
      ],
    },
    {
      id: "sampling-knobs",
      title: "采样参数在调什么",
      summary: "它们不是增加知识，而是在控制输出分布的取样方式。",
      blocks: [
        {
          type: "comparison",
          title: "常见采样参数直觉",
          columns: ["参数更低或更严", "参数更高或更松"],
          rows: [
            { label: "temperature", values: ["更保守，更常选高概率 token。", "更发散，更容易出现多样表达。"] },
            { label: "top-k", values: ["只在更少候选里挑，稳定性更强。", "候选更多，表达更开放。"] },
            { label: "top-p", values: ["只保留累计高概率区域。", "尾部候选进入范围，随机性更强。"] },
            { label: "产品体验", values: ["更一致、更像模板。", "更有创造性，但也更不稳定。"] },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "一个常见误判",
          content: [
            "如果事实性回答经常飘，不一定只怪采样参数。模型知识不足、上下文缺失、提示词设计差，也都会造成问题。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "推理阶段会继续学习吗？",
      answer: ["通常不会。标准推理只是在已有参数上做前向计算和采样，不会改动模型权重。"],
    },
    {
      question: "temperature 设成 0 就一定最好吗？",
      answer: ["不一定。它更稳定，但也可能让回答变得僵硬、重复，某些创意任务反而更差。"],
    },
    {
      question: "这一页后面读什么最合适？",
      answer: ["建议继续读 RAG，是把推理阶段和外部知识连接起来的关键一层。"],
    },
  ],
  related: [
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "Token 与分词是什么", slug: ["data", "tokens-and-tokenization"] },
  ],
};
