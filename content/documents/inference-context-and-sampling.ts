import type { DocumentPage } from "@/content/schema";

export const inferenceDocument: DocumentPage = {
  slug: ["inference", "inference-context-and-sampling"],
  moduleId: "inference",
  title: "推理、上下文窗口与采样参数，模型上线后是怎么给出答案的",
  summary:
    "训练结束后，模型进入推理阶段。此时参数不再更新，系统要做的是把当前上下文组织好，再按解码和采样策略一步步生成下一个 token。",
  description:
    "很多人把模型回答想成“一次性吐出整段话”，但真实过程更像反复做局部决策：读取上下文、算出候选 token 概率、按策略选一个，再把它接回上下文继续往下走。",
  readingTime: "12 分钟",
  level: "入门",
  order: 8,
  prerequisites: ["建议先读 Token 与分词、预训练与后训练。"],
  outcomes: [
    "知道推理阶段不会再修改模型参数。",
    "理解上下文窗口限制的是模型这一轮能看见的信息总量。",
    "能区分 greedy、temperature、top-k、top-p 对输出风格的影响。",
    "理解 KV cache、停止条件和最大输出长度为什么会影响延迟与成本。",
  ],
  takeaway:
    "推理不是魔法，而是模型在固定参数下基于当前上下文逐 token 解码；上下文质量和采样策略，直接决定输出质量。",
  sections: [
    {
      id: "how-inference-works",
      title: "推理阶段到底在发生什么",
      summary: "模型在重复做“看上下文，选下一个 token”。",
      blocks: [
        {
          type: "visual",
          visual: "inference-sampling",
          caption: "推理时模型会先给出候选 token 概率，再按采样策略选择下一个。",
        },
        {
          type: "steps",
          title: "一次生成循环",
          items: [
            { title: "读取上下文", description: "把系统消息、用户输入、历史对话和检索结果一起送入模型。" },
            { title: "计算概率分布", description: "模型对下一个 token 给出一个概率排序，而不是直接产出整句答案。" },
            { title: "按策略选 token", description: "可以直接取最高概率，也可以按 temperature、top-p 等策略采样。" },
            { title: "把新 token 接回上下文", description: "刚生成的 token 会成为下一步的输入一部分。" },
            { title: "直到停止", description: "遇到结束标记、达到最大长度，或被系统提前截断时结束。" },
          ],
        },
      ],
    },
    {
      id: "context-window",
      title: "上下文窗口真正限制了什么",
      summary: "它限制的不是“记忆力”这个抽象词，而是这一轮计算能容纳多少 token。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "上下文窗口里装的不只是用户当前问题，还包括系统提示词、历史对话、检索内容、工具返回值，甚至模型刚刚生成出来的内容。它们共同争抢同一份 token 预算。",
            "所以长上下文系统的核心难点不只是窗口够不够大，而是如何把真正有价值的信息塞进去，把噪声、重复和低相关内容清出去。",
          ],
        },
        {
          type: "list",
          title: "窗口不够时常见现象",
          items: [
            "更早的对话内容被截掉，模型开始忘记前面说过什么。",
            "长文档问答里关键段落没被放进来，导致回答看似流畅但依据不全。",
            "系统提示、用户问题和模型输出相互挤占空间，生成越长越容易把前文顶出去。",
            "窗口越大，通常显存、时延和费用压力也会更高。",
          ],
        },
      ],
    },
    {
      id: "kv-cache-and-latency",
      title: "为什么推理速度和成本会越生成越敏感",
      summary: "因为长输出不是“多打一段字”这么简单，缓存和注意力都会参与成本变化。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "在 Transformer 推理里，系统通常会缓存已经算过的 Key 和 Value，也就是常说的 KV cache。这样模型生成第 101 个 token 时，不必把前 100 个 token 的内部表示完全重算一遍。",
            "但缓存并不意味着长输出没有代价。上下文越长，缓存占用越大，显存压力越高，系统吞吐会下降。对真实产品来说，窗口长度、并发量和输出长度是互相牵制的工程变量。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "一个产品视角的判断",
          content: [
            "如果系统经常慢，不一定是模型参数太大，也可能是你塞了过长上下文、输出上限过高，或者多轮对话里没有做摘要与裁剪。",
          ],
        },
      ],
    },
    {
      id: "sampling-knobs",
      title: "采样参数到底在调什么",
      summary: "它们不会给模型增加知识，只是在控制如何从概率分布里做选择。",
      blocks: [
        {
          type: "comparison",
          title: "常见采样策略的直觉",
          columns: ["更保守", "更发散"],
          rows: [
            { label: "greedy / temperature 更低", values: ["更常选最高概率 token，输出更稳。", "多样性下降，容易模板化或重复。"] },
            { label: "temperature 更高", values: ["保留更多低概率候选的机会。", "表达更活，但事实性和稳定性更容易波动。"] },
            { label: "top-k 更小", values: ["只在少量高概率候选中选，结果更一致。", "可能错过一些合理但不够靠前的表达。"] },
            { label: "top-p 更大", values: ["候选覆盖更广，语言更丰富。", "尾部噪声更容易被采样出来。"] },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "一个常见误判",
          content: [
            "如果事实性问答经常飘，不一定只怪 temperature。知识不足、检索缺失、上下文混乱、指令不清，都会造成同样的问题。",
          ],
        },
      ],
    },
    {
      id: "stopping-and-control",
      title: "上线系统还要控制哪些推理行为",
      summary: "除了采样，还有很多控制项会直接影响产品表现。",
      blocks: [
        {
          type: "cards",
          title: "常见控制项",
          items: [
            { title: "max tokens", description: "限制最大输出长度，避免回答无限延长，也控制成本。" },
            { title: "stop sequences", description: "在特定标记处强制停下，常用于结构化输出和多角色协议。" },
            { title: "response format", description: "要求 JSON、表格或固定字段，减少自由生成带来的不稳定。" },
            { title: "tool calling", description: "让模型在该调用外部工具时先停下来，而不是继续瞎猜。" },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "推理时模型还会继续学习吗？",
      answer: ["通常不会。常规推理只是在固定参数下做前向计算；除非系统显式执行在线学习或记忆写入，否则模型权重不会在回答时被更新。"],
    },
    {
      question: "把 temperature 调成 0 就一定最准吗？",
      answer: ["不一定。它通常会更稳定，但如果上下文本身就错、缺或冲突，再保守的解码也只是在稳定地产生错误。"],
    },
    {
      question: "长上下文是不是等于模型拥有了长期记忆？",
      answer: ["不是。长上下文只是当前这一轮能看更多 token；真正的长期记忆还涉及检索、压缩、写入、更新和遗忘机制。"],
    },
  ],
  related: [
    { title: "上下文工程是什么", slug: ["inference", "context-engineering"] },
    { title: "为什么同一个问题每次答案不一样", slug: ["inference", "why-same-question-different-answers"] },
  ],
  sources: [
    {
      title: "The Curious Case of Neural Text Degeneration",
      href: "https://arxiv.org/abs/1904.09751",
      kind: "paper",
      note: "Nucleus Sampling 经典论文，帮助理解为什么解码策略会显著影响文本质量。",
    },
    {
      title: "Transformers Caching",
      href: "https://huggingface.co/docs/transformers/main/cache_explanation",
      kind: "official",
      note: "对 KV cache 和推理开销有直观解释，适合理解长输出与延迟的关系。",
    },
  ],
};
