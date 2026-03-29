import type { DocumentPage } from "@/content/schema";

export const evaluatingAiSystemsDocument: DocumentPage = {
  slug: ["evaluation", "evaluating-ai-systems"],
  moduleId: "evaluation",
  title: "怎么评测一个 AI 系统，把离线评测、人工评测和线上反馈串起来",
  summary:
    "评测不是最后补一张表，而是要把离线测试、人工审查和真实使用反馈接成闭环。否则你只能知道模型“看起来不错”，却不知道它在关键场景里稳不稳。",
  description:
    "当系统开始接用户、接知识库、接工具后，评测对象已经不再只是模型本身，而是整条 AI 产品链路。一个真正可用的 AI 系统，必须有持续评测和回归能力。",
  readingTime: "13 分钟",
  level: "入门",
  order: 20,
  prerequisites: ["建议先读模型怎么评估，为什么会幻觉、偏见，而且训练这么贵。"],
  outcomes: [
    "理解离线评测、人工评测、线上反馈各自负责什么。",
    "知道 AI 系统评测为什么不能只看一个平均分。",
    "能区分模型指标、检索指标、产品指标分别在衡量什么。",
    "能搭出最基础的评测闭环思路。",
  ],
  takeaway:
    "评测不是一次性验收，而是贯穿数据、模型、检索、提示词和产品上线后的持续闭环。系统越复杂，越不能只盯着单一分数。",
  sections: [
    {
      id: "why-system-eval",
      title: "为什么评测对象已经变成“系统”而不是单个模型",
      summary: "因为用户体验来自整条链路的综合结果。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果你的产品接了 RAG、工具调用、规则后处理和前端交互，那么一次回答的好坏，已经不只取决于模型本身。检索错文档、工具超时、系统提示词冲突，都会直接影响最终体验。",
            "所以 AI 产品评测不能只问“这个模型强不强”，而要问“这条面向用户的完整链路在关键场景里稳不稳”。这是从模型评测走向系统评测的核心转变。",
          ],
        },
      ],
    },
    {
      id: "metric-families",
      title: "先分清：你到底在评什么",
      summary: "不同层级的问题，需要不同层级的指标。",
      blocks: [
        {
          type: "comparison",
          title: "三类常见指标",
          columns: ["主要看什么", "典型例子"],
          rows: [
            { label: "模型能力指标", values: ["模型本身在任务上的完成度和质量。", "正确率、事实性、推理成功率、格式稳定性。"] },
            { label: "链路组件指标", values: ["RAG、工具、路由、记忆等子模块是否工作正常。", "Recall@k、工具成功率、缓存命中率、引用正确率。"] },
            { label: "产品结果指标", values: ["最终用户是否真的受益、是否愿意继续使用。", "任务完成率、人工兜底率、满意度、留存、投诉率。"] },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "为什么这一步必须先做",
          content: [
            "很多团队评测混乱，是因为把“模型回答是否流畅”“检索是否准确”“业务目标是否达成”混成了一个分数。问题不拆层，就很难定位责任。",
          ],
        },
      ],
    },
    {
      id: "three-layers",
      title: "离线评测、人工评测、线上反馈各自负责什么",
      summary: "三层一起看，盲区才不会太大。",
      blocks: [
        {
          type: "comparison",
          title: "三层评测的作用与局限",
          columns: ["主要作用", "局限"],
          rows: [
            { label: "离线评测", values: ["用固定样本批量比较版本差异，适合做回归和自动化。", "覆盖面有限，容易与真实用户场景脱节。"] },
            { label: "人工评测", values: ["补充帮助性、清晰度、安全性等主观质量判断。", "成本高，评审标准不一致时容易漂。"] },
            { label: "线上反馈", values: ["看到真实环境中的失败模式和业务效果。", "发现的问题最真实，但代价是你已经上线。"] },
          ],
        },
      ],
    },
    {
      id: "closed-loop",
      title: "一个基础的评测闭环应该怎么搭",
      summary: "先从最小闭环开始，不必等系统完美。",
      blocks: [
        {
          type: "steps",
          title: "最小可行流程",
          items: [
            { title: "定义关键场景", description: "先挑出最重要、最容易出事故的任务类型。" },
            { title: "沉淀样本集", description: "把真实问题、失败案例和边界案例整理成可重复测试的数据集。" },
            { title: "给每层定义指标", description: "模型、检索、工具、产品结果要分别设指标，不要混在一起。" },
            { title: "固定版本回归", description: "每次改模型、提示词或检索策略后都重新跑一遍。" },
            { title: "把线上问题回流", description: "把真实失败案例补回评测集，形成持续迭代。" },
          ],
        },
      ],
    },
    {
      id: "llm-as-judge",
      title: "现在很常见的“模型当评委”能不能用",
      summary: "能用，但只能作为评测系统的一部分，不能无条件相信。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "用更强的模型给候选答案打分、判结构、查是否引用依据，这在工程上非常常见，因为它便宜、快、容易扩展。但它有明显局限：评委模型也会偏、会受提示词影响，还可能更偏好某种固定文风。",
            "更稳妥的做法是把“模型评委”放在离线大规模筛查和回归检查里，再用人工审查覆盖高风险样本。对真正重要的指标，最好还有可验证规则或业务结果做交叉校验。",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "别让评委和选手共用同一种幻觉",
          content: [
            "如果生成模型和评委模型高度同质、偏好接近，就可能出现“看起来评分很高，实际对用户没帮助”的情况。评测系统本身也需要被验证。",
          ],
        },
      ],
    },
    {
      id: "mistakes",
      title: "最常见的评测误区",
      summary: "这些误区会让团队误以为系统已经可用。",
      blocks: [
        {
          type: "list",
          items: [
            "只看平均分，不看关键高风险场景和尾部失败样本。",
            "只评模型，不评检索、工具、记忆和后处理环节。",
            "只在上线前评一次，之后改了提示词或知识库却没有回归。",
            "只看主观体验，不沉淀可重复样本和量化指标。",
            "把用户差评当孤例，不回流进评测体系。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "AI 系统评测一定要很复杂吗？",
      answer: ["不一定。关键是先有最小闭环：关键场景、基础样本集、版本回归和线上问题回流。系统复杂度可以后面再增加。"],
    },
    {
      question: "是不是模型换得更强，评测就可以少做一点？",
      answer: ["不能。模型更强只会提高能力上限，不会自动替你消除检索错文档、工具异常、上下文混乱这些系统问题。"],
    },
    {
      question: "离线分数很高，为什么用户还是不满意？",
      answer: ["常见原因是评测集不代表真实场景、指标定义偏离业务目标，或者系统链路中的非模型部分在真实环境里暴露了问题。"],
    },
  ],
  related: [
    { title: "模型怎么评估，为什么会幻觉、偏见，而且训练这么贵", slug: ["evaluation", "model-evaluation-hallucination-cost"] },
    { title: "一个 AI 产品的完整技术栈", slug: ["applications", "ai-product-tech-stack"] },
  ],
  sources: [
    {
      title: "Holistic Evaluation of Language Models",
      href: "https://arxiv.org/abs/2211.09110",
      kind: "paper",
      note: "HELM 论文，强调语言模型评测需要多维度、场景化和可比较。",
    },
    {
      title: "RAGAs: Automated Evaluation of Retrieval Augmented Generation",
      href: "https://arxiv.org/abs/2309.15217",
      kind: "paper",
      note: "RAG 系统评测常被引用的工作，适合理解检索链路为什么需要单独指标。",
    },
    {
      title: "OpenAI Evals",
      href: "https://github.com/openai/evals",
      kind: "official",
      note: "一个代表性的评测框架仓库，适合理解实际工程里如何组织回归测试。",
    },
  ],
};
