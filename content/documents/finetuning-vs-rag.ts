import type { DocumentPage } from "@/content/schema";

export const finetuneVsRagDocument: DocumentPage = {
  slug: ["rag", "when-to-finetune-vs-rag"],
  moduleId: "rag",
  title: "什么时候该微调，什么时候该做 RAG：知识问题和能力问题要分开处理",
  summary:
    "很多项目一遇到回答不准，就会问“是不是该微调”。但真正成熟的判断方式是先分清：你现在面对的到底是知识问题，还是能力问题。",
  description:
    "微调和 RAG 都能改善系统表现，但它们解决的是不同层级的缺陷。分不清这件事，项目很容易走向高成本低收益。",
  readingTime: "10 分钟",
  level: "入门",
  order: 21,
  prerequisites: ["建议先读 RAG 是什么，以及训练、微调、Prompt、RAG、记忆分别改的到底是什么。"],
  outcomes: [
    "分清微调和 RAG 更适合处理什么问题。",
    "知道“知识问题”和“能力问题”为什么不能混着处理。",
    "建立更贴近真实项目的技术选型判断。",
  ],
  takeaway:
    "微调更适合改模型的行为与能力倾向，RAG 更适合补当前知识和证据来源。先判断问题属于哪一类，再决定投入方向。",
  sections: [
    {
      id: "core-difference",
      title: "先把最核心的区别说透",
      summary: "二者都能让结果变好，但改善路径完全不同。",
      blocks: [
        {
          type: "comparison",
          title: "微调 vs RAG",
          columns: ["微调", "RAG"],
          rows: [
            {
              label: "主要改什么",
              values: ["改模型参数或行为倾向。", "给当前任务补外部知识和证据。"],
            },
            {
              label: "更适合解决",
              values: ["格式、风格、任务习惯、领域行为模式。", "最新知识、私有知识、需要引用依据的问题。"],
            },
            {
              label: "更新成本",
              values: ["通常更高，需要训练流程和数据。", "通常更灵活，更新文档或索引即可。"],
            },
            {
              label: "典型风险",
              values: ["投入大但未必对知识问题有效。", "检索链路差时会把错资料带进回答。"],
            },
          ],
        },
      ],
    },
    {
      id: "knowledge-vs-capability",
      title: "为什么一定要区分知识问题和能力问题",
      summary: "因为这两类问题如果用同一种手段处理，通常都会很浪费。",
      blocks: [
        {
          type: "cards",
          title: "两类典型问题",
          items: [
            {
              title: "知识问题",
              description: "模型不知道最新政策、不知道公司内部文档、不知道你的数据库里现在有什么。这类问题首先该想到 RAG。",
            },
            {
              title: "能力问题",
              description: "模型不会按你要求的格式输出、不会遵守固定风格、不会某类任务流程。这类问题更可能要靠微调或更强约束。",
            },
          ],
        },
        {
          type: "paragraph",
          content: [
            "最常见的误判是：明明只是缺知识，却想通过微调把所有资料“灌进模型里”；或者明明是任务习惯不稳定，却希望只靠检索补知识来解决。两边都会做很多无效功。",
          ],
        },
      ],
    },
    {
      id: "project-cases",
      title: "放到真实项目里，该怎么判断",
      summary: "先看问题模式，再看维护方式。",
      blocks: [
        {
          type: "steps",
          title: "一个实用判断流程",
          items: [
            {
              title: "先问：信息会不会频繁变化",
              description: "如果资料经常更新，比如产品文档、内部知识库、制度规则，优先考虑 RAG。",
            },
            {
              title: "再问：你到底想让模型学会什么习惯",
              description: "如果你要的是稳定格式、特定风格、固定任务套路，微调更可能有意义。",
            },
            {
              title: "再问：有没有高质量训练数据",
              description: "没有足够高质量数据时，盲目微调通常效果不稳。",
            },
            {
              title: "最后问：能不能先用更便宜的方法验证",
              description: "很多团队应该先做 Prompt + RAG + 评测，再决定是否值得进一步微调。",
            },
          ],
        },
      ],
    },
    {
      id: "can-they-combine",
      title: "微调和 RAG 能不能一起用",
      summary: "当然可以，而且很多成熟系统就是这样。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "现实里最强的方案常常不是二选一，而是组合：先用微调让模型更贴近某类任务风格，再用 RAG 给它补实时知识和证据。",
            "只是组合并不意味着一开始就该全上。更合理的做法通常是先用 RAG 验证知识链路，再判断是否真的需要微调去补行为层。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "一个常见现实结论",
          content: [
            "对大多数企业知识问答项目，先做 RAG 往往比先做微调更划算；对高度格式化、重复性很强的任务，微调价值会更明显。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "是不是有了微调就不需要 RAG？",
      answer: [
        "不是。微调不擅长持续承载频繁变化的知识。资料越容易更新，RAG 越重要。",
      ],
    },
    {
      question: "是不是所有 RAG 项目最终都要微调？",
      answer: [
        "也不是。很多项目只靠高质量检索、上下文工程和评测就已经足够好，不一定要承担微调成本。",
      ],
    },
    {
      question: "这一页后面最适合接什么？",
      answer: [
        "建议继续读“文档为什么要切块”和“AI 里的记忆是什么”。前者讲 RAG 工程细节，后者讲系统为什么还需要跨轮状态。",
      ],
    },
  ],
  related: [
    { title: "文档为什么要切块：Chunk 是怎么影响检索效果的", slug: ["rag", "why-chunking-matters-in-rag"] },
    { title: "AI 里的记忆是什么，上下文、RAG、用户画像和长期记忆有什么区别", slug: ["rag", "memory-in-ai-systems"] },
  ],
};
