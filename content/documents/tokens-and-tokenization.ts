import type { DocumentPage } from "@/content/schema";

export const tokensDocument: DocumentPage = {
  slug: ["data", "tokens-and-tokenization"],
  moduleId: "data",
  title: "Token 与分词是什么，模型真正看到的不是整段文字",
  summary:
    "人类看到的是一句完整的话，模型看到的通常是一串 token。理解 token，才能理解上下文窗口、成本计算和生成过程。",
  description:
    "初学者常把“一个汉字”或“一个单词”直接等同于模型输入单位，但真实情况取决于 tokenizer 的切分规则。",
  readingTime: "8 分钟",
  level: "入门",
  order: 4,
  prerequisites: ["建议先读 Embedding，知道文本最终要变成向量。"],
  outcomes: [
    "知道 token 不等于字数，也不等于单词数。",
    "理解分词器先切分，再映射成 token id。",
    "能把上下文窗口和 token 成本联系起来。",
  ],
  takeaway: "模型并不直接读自然语言句子，它先把文本切成 token，再把 token 变成向量。",
  sections: [
    {
      id: "what-token-is",
      title: "Token 到底是什么",
      summary: "它是模型处理文本时的离散单位。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "你输入一句“北京是中国的首都”，模型不会把这句话当成一个整体塞进去。它会先经过 tokenizer，被切成更小的片段，然后每个片段再映射成整数编号。",
            "这个编号本身没有语义，但它是模型后续查表、取 embedding、做注意力计算的起点。",
          ],
        },
        {
          type: "visual",
          visual: "tokenization-flow",
          caption: "文本先被切成 token，再变成 token id，最后进入 embedding 层。",
        },
        {
          type: "cards",
          title: "一句话里真正发生的三步",
          items: [
            { title: "切分", description: "把原始文本拆成更适合机器处理的片段。" },
            { title: "编号", description: "把每个片段映射成词表里的 id。" },
            { title: "向量化", description: "用 embedding 表把 id 变成可计算的向量。" },
          ],
        },
      ],
    },
    {
      id: "why-it-varies",
      title: "为什么 token 数和你的直觉经常不一样",
      summary: "因为 tokenizer 优先考虑统计效率，不优先考虑人类阅读习惯。",
      blocks: [
        {
          type: "list",
          title: "常见现象",
          items: [
            "一个英文单词可能是 1 个 token，也可能被拆成多个片段。",
            "一个中文词语可能按字切，也可能按更长片段切。",
            "空格、标点、换行有时也会占 token。",
            "相同文本在不同模型上，token 数可能不同。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一个实用结论",
          content: [
            "不要用“字数”估算模型输入成本，应该用 token 数估算。上下文窗口、计费和截断行为都更接近 token。",
          ],
        },
      ],
    },
    {
      id: "why-it-matters",
      title: "为什么理解 token 很重要",
      summary: "因为很多你以为是“模型能力问题”的事，实际上是 token 预算问题。",
      blocks: [
        {
          type: "comparison",
          title: "用户视角 vs 模型视角",
          columns: ["用户看到", "模型实际关心"],
          rows: [
            { label: "输入长度", values: ["看起来只是几段话。", "实际要看 token 总数是否超窗。"] },
            { label: "成本", values: ["感觉字不多。", "按 token 计费，输入输出都算。"] },
            { label: "截断", values: ["好像没输很多。", "可能前文已经占满 token 预算。"] },
            { label: "生成速度", values: ["为什么越来越慢。", "因为输出 token 越多，解码步骤越多。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "中文是不是一定一个字一个 token？",
      answer: ["不是。不同 tokenizer 的策略不同，中文可能按字切，也可能把常见词组合成更长片段。"],
    },
    {
      question: "token 越少越好吗？",
      answer: ["不绝对。更紧凑的切分通常更省窗口，但也要看是否影响模型学习和泛化。"],
    },
    {
      question: "这一页后面应该接什么？",
      answer: ["建议继续读神经网络、层与参数，这样输入是怎么被模型处理的链路就完整了。"],
    },
  ],
  related: [
    { title: "Embedding 是什么", slug: ["data", "embedding"] },
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
  ],
};
