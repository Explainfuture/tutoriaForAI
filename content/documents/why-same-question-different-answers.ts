import type { DocumentPage } from "@/content/schema";

export const answerVariationDocument: DocumentPage = {
  slug: ["inference", "why-same-question-different-answers"],
  moduleId: "inference",
  title: "为什么同一个问题答案会不同，波动到底来自哪里",
  summary:
    "同一个问题不总有同一个答案，通常不是单一原因，而是采样随机性、提示词措辞、上下文差异、工具调用结果和系统约束共同作用的结果。",
  description:
    "很多用户第一次接触大模型时，最困惑的就是“为什么刚刚答得很好，这次又不一样”。这页要解决的不是一个术语问题，而是一个使用与工程稳定性问题。",
  readingTime: "10 分钟",
  level: "入门",
  order: 16,
  prerequisites: ["建议先读推理、上下文窗口与采样参数。"],
  outcomes: [
    "知道回答波动常见来自哪些环节。",
    "理解随机性、上下文和提示词如何共同影响生成路径。",
    "学会几个最基本的稳定输出方法。",
  ],
  takeaway: "答案波动不是异常，而是生成系统的常态；关键在于识别波动来源并用工程手段把它收窄。",
  sections: [
    {
      id: "variation-sources",
      title: "同题不同答通常来自哪几类因素",
      summary: "先不要把所有锅都甩给 temperature。",
      blocks: [
        {
          type: "cards",
          title: "最常见的五个来源",
          items: [
            { title: "采样随机性", description: "只要不是完全贪心解码，不同运行就可能走不同路径。" },
            { title: "提示词措辞", description: "问题表达稍有变化，模型对任务边界的理解就可能改变。" },
            { title: "上下文差异", description: "前面对话、系统提示和外部知识注入都会改写当前条件。" },
            { title: "工具与检索结果", description: "如果接了搜索、RAG 或函数调用，不同返回值会直接改变回答。" },
            { title: "模型版本与配置", description: "模型、参数或服务端策略一变，输出分布也会变。" },
          ],
        },
      ],
    },
    {
      id: "how-variance-happens",
      title: "波动是怎么一步步发生的",
      summary: "本质上是生成路径在多个分叉点上被改写。",
      blocks: [
        {
          type: "steps",
          title: "一个典型的变化链路",
          items: [
            { title: "输入略有不同", description: "哪怕只换了一个关键词，模型就可能激活不同模式。" },
            { title: "候选分布变化", description: "不同词的出现会让下一个 token 的概率排序发生改变。" },
            { title: "早期 token 分叉", description: "回答前几步一旦不同，后面整段内容就会朝不同方向展开。" },
            { title: "结果看起来像换了一个答案", description: "但其实很多差异是从很早的局部选择开始积累的。" },
          ],
        },
      ],
    },
    {
      id: "stabilization",
      title: "如果你想让回答更稳定，可以做什么",
      summary: "稳定不是玄学，通常是约束更清楚。",
      blocks: [
        {
          type: "list",
          items: [
            "把任务目标写得更明确，减少模糊空间。",
            "在需要一致输出时，降低 temperature，必要时限制采样策略。",
            "把系统提示词、工具调用条件和外部知识输入固定下来。",
            "让模型按固定结构输出，例如先给结论、再给依据、最后给风险。",
            "关键链路增加校验器或二次判定，不把第一次生成直接当最终答案。",
          ],
        },
      ],
    },
    {
      id: "engineering-perspective",
      title: "从工程视角怎么理解这件事",
      summary: "目标通常不是消灭波动，而是让波动可控。",
      blocks: [
        {
          type: "comparison",
          title: "两种常见目标",
          columns: ["更适合高稳定场景", "更适合创意场景"],
          rows: [
            { label: "输出风格", values: ["结构固定、措辞收敛。", "允许更多表达变化。"] },
            { label: "参数设置", values: ["更保守的采样。", "更开放的采样。"] },
            { label: "验证方式", values: ["通常需要规则校验或评测。", "更多依赖主观体验与人工筛选。"] },
            { label: "典型任务", values: ["客服、审批、信息抽取。", "写作、头脑风暴、营销创意。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "把 temperature 调成 0 就一定稳定吗？",
      answer: ["会更稳定，但仍可能受到上下文、服务端实现、工具返回结果和模型版本变化影响。"],
    },
    {
      question: "同一个模型在不同平台输出差异大正常吗？",
      answer: ["正常。平台可能用了不同系统提示、参数、模型版本或后处理策略。"],
    },
    {
      question: "这一页后推荐接什么？",
      answer: ["建议接 RAG 是什么，再看向量数据库与重排。因为一旦接入外部知识，答案波动的来源会进一步增加。"],
    },
  ],
  related: [
    { title: "RAG 是什么", slug: ["rag", "what-is-rag"] },
    { title: "向量数据库与重排", slug: ["rag", "vector-database-and-reranking"] },
  ],
};
