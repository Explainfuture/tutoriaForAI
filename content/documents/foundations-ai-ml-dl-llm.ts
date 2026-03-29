import type { DocumentPage } from "@/content/schema";

export const foundationsDocument: DocumentPage = {
  slug: ["foundations", "ai-ml-dl-llm"],
  moduleId: "foundations",
  title: "AI、机器学习、深度学习、大模型之间到底是什么关系",
  summary: "先把四个词放回同一张地图：AI 是总目标，机器学习是方法，深度学习是模型路线，大模型是深度学习规模化后的代表产物。",
  description: "很多初学者一上来就把这几个词混成同义词。真正高效的入门方式，是先建立层级感，再去学后面的 Token、训练和 RAG。",
  readingTime: "10 分钟",
  level: "入门",
  order: 1,
  prerequisites: ["不需要前置知识，只要知道这些词经常一起出现。"],
  outcomes: [
    "知道这四个概念是包含关系，不是并列关系。",
    "能区分“产品形态”和“底层模型”不是一回事。",
    "后续阅读时更容易定位一个问题属于哪一层。",
  ],
  takeaway: "AI 是目标，机器学习是方法，深度学习是路线，大模型是规模化后的深度学习模型。",
  sections: [
    {
      id: "what-it-is",
      title: "它是什么",
      summary: "先把四个概念放回同一张层级图。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "AI 是最大的一层，表示让机器完成看起来需要智能的任务。机器学习是 AI 的一种主流做法，它强调从数据里学规律，而不是把全部规则手写进去。",
            "深度学习是机器学习中的一条重要路线，核心是用多层神经网络自动学习表示。大模型则通常指参数规模、数据规模、算力规模都很大的深度学习模型。",
          ],
        },
        {
          type: "visual",
          visual: "ai-landscape",
          caption: "把四个概念画成包含关系，比把它们当同义词更容易形成稳定认知。",
        },
        {
          type: "cards",
          title: "四个词的最短定义",
          items: [
            { title: "AI", description: "总目标：让机器完成智能任务。" },
            { title: "机器学习", description: "让系统从数据中学规律。" },
            { title: "深度学习", description: "用多层神经网络学习复杂表示。" },
            { title: "大模型", description: "规模化后的深度学习模型。" },
          ],
        },
      ],
    },
    {
      id: "why-it-matters",
      title: "为什么要先分清这四层",
      summary: "因为不同问题发生在不同层。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果你问“为什么模型会幻觉”，那通常已经是在讨论某类模型的训练和推理机制，而不是在讨论 AI 这个总目标。反过来，如果你问“为什么不用手写规则”，那更接近机器学习层。",
            "一开始就分层，后面遇到 Transformer、RAG、对齐、Agent 时就不会总是跳层解释。",
          ],
        },
        {
          type: "list",
          title: "四层视角分别在回答什么",
          items: [
            "AI：机器能不能做智能任务？",
            "机器学习：机器怎么从数据里得到能力？",
            "深度学习：面对复杂数据时用什么模型路线？",
            "大模型：为什么规模化后会出现更强通用能力？",
          ],
        },
      ],
    },
    {
      id: "common-confusions",
      title: "最容易混淆的地方",
      summary: "很多错误都是因为把层级混成了一个词。",
      blocks: [
        {
          type: "comparison",
          title: "常见混淆对比",
          columns: ["左边概念", "右边概念"],
          rows: [
            { label: "AI vs 机器学习", values: ["AI 是总目标。", "机器学习是实现 AI 的一种方法。"] },
            { label: "机器学习 vs 深度学习", values: ["机器学习范围更大。", "深度学习是其中一部分。"] },
            { label: "深度学习 vs 大模型", values: ["深度学习是方法路线。", "大模型强调规模化结果。"] },
            { label: "大模型 vs 聊天机器人", values: ["大模型是底层能力。", "聊天机器人是产品形态。"] },
          ],
        },
      ],
    },
    {
      id: "misconceptions",
      title: "初学者常见误区",
      summary: "这些误区会直接影响后续学习。",
      blocks: [
        {
          type: "list",
          items: [
            "误区 1：大模型 = AI。实际大模型只是 AI 世界里当前最热的一类模型。",
            "误区 2：机器学习 = 深度学习。实际深度学习只是机器学习的一部分。",
            "误区 3：有了大模型就不需要数据。实际大模型更依赖数据和算力。",
            "误区 4：AI 产品形态等于模型形态。产品和模型必须分开看。",
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "没有深度学习，AI 就不存在吗？", answer: ["不是。AI 的历史比深度学习长得多，规则系统、搜索和规划都属于 AI。"] },
    { question: "大模型一定比传统机器学习更好吗？", answer: ["不一定。任务简单、结构化数据明确时，传统机器学习常常更便宜、更稳定。"] },
    { question: "读完这一页后先学什么？", answer: ["建议先读向量与矩阵，再读 Embedding。这样后面的表示层会顺很多。"] },
  ],
  related: [
    { title: "向量与矩阵是什么", slug: ["math", "vectors-and-matrices"] },
    { title: "Embedding 是什么", slug: ["data", "embedding"] },
  ],
};
