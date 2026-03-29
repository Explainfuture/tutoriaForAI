import type { DocumentPage } from "@/content/schema";

export const dataCleaningDocument: DocumentPage = {
  slug: ["data", "data-cleaning-and-labeling"],
  moduleId: "data",
  title: "数据清洗与标注，训练数据为什么决定模型上限",
  summary:
    "模型能力不只由结构和参数决定，数据质量同样是上限。脏数据、错标签和分布失衡，会在训练后长期留下痕迹。",
  description:
    "很多人把模型效果不好全归因到模型本身，实际项目里更常见的问题是：数据来源混乱、重复样本太多、标签标准不一致、训练集和真实场景不匹配。",
  readingTime: "10 分钟",
  level: "入门",
  order: 8,
  prerequisites: ["建议先读 Embedding 和 Token 与分词。"],
  outcomes: [
    "理解数据质量为什么会直接影响模型上限。",
    "知道清洗、去重、切分、标注在训练前各自负责什么。",
    "能更理性地判断“该先换模型还是先修数据”。",
  ],
  takeaway: "很多所谓模型问题，本质上先是数据问题。",
  sections: [
    {
      id: "why-data-first",
      title: "为什么数据往往比你想的更重要",
      summary: "模型学到的规律，首先来自它反复看到的样本。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果训练数据里充满重复、噪声和错误标注，模型最后学到的就不是你想要的规律，而是数据里的混乱结构。模型不会替你自动修正整个数据世界。",
            "更关键的是，数据问题往往会被训练过程放大。一个系统性偏差如果在数据里反复出现，最后就会沉淀为模型稳定的错误倾向。",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "工程里的常见现实",
          content: [
            "当一个模型在真实业务里表现差，不要第一反应就是换更大的模型。先问：训练和评测数据是否真的代表了目标场景。",
          ],
        },
      ],
    },
    {
      id: "pipeline",
      title: "数据准备通常有哪些步骤",
      summary: "不是只有“收集数据”这一步。",
      blocks: [
        {
          type: "steps",
          title: "一条典型的数据处理链",
          items: [
            { title: "收集", description: "明确来源、授权范围和覆盖场景。" },
            { title: "清洗", description: "去掉乱码、脏样本、无效字段和明显错误内容。" },
            { title: "去重与去泄漏", description: "避免同类样本过多，避免训练集和测试集互相污染。" },
            { title: "标注", description: "给出统一、稳定、可复核的标签标准。" },
            { title: "切分", description: "把训练、验证、测试分开，避免评估被高估。" },
          ],
        },
      ],
    },
    {
      id: "label-quality",
      title: "为什么标注标准比“人多”更重要",
      summary: "标签不一致时，模型学到的是标注者分歧。",
      blocks: [
        {
          type: "comparison",
          title: "标注系统常见两种状态",
          columns: ["标注质量高", "标注质量低"],
          rows: [
            { label: "规则", values: ["定义明确，边界样例有统一处理方式。", "不同人理解不同，容易各标各的。"] },
            { label: "复核", values: ["有抽检和纠偏机制。", "标完就结束，错误会直接进训练集。"] },
            { label: "结果", values: ["模型学到的是稳定信号。", "模型学到的是混乱噪声。"] },
            { label: "后续迭代", values: ["容易定位问题并回溯修正。", "一旦效果差，很难知道错在模型还是标签。"] },
          ],
        },
      ],
    },
    {
      id: "decision-checklist",
      title: "什么时候该先修数据，而不是先换模型",
      summary: "下面这些情况，通常优先查数据链路。",
      blocks: [
        {
          type: "list",
          items: [
            "离线评测和线上体验都在同一类场景里反复出错。",
            "不同标注者对同一类样本经常给出不同答案。",
            "测试集表现很好，但换到真实场景马上崩掉。",
            "模型在少数关键类别上明显不稳定，怀疑样本分布失衡。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "是不是只要数据多，质量差一点也没关系？",
      answer: ["不行。更多低质量数据有时只会把噪声扩大，尤其在标签标准混乱时效果更差。"],
    },
    {
      question: "训练集、验证集、测试集为什么不能混着用？",
      answer: ["因为一旦混用，你会高估模型效果。看起来像泛化，实际可能只是见过类似样本。"],
    },
    {
      question: "下一页建议接什么？",
      answer: ["建议接神经网络、层与参数，然后进入 Attention 与 Transformer。数据准备完之后，就该看模型怎么吃这些数据了。"],
    },
  ],
  related: [
    { title: "神经网络、层与参数是什么", slug: ["architecture", "neural-network-layers-parameters"] },
    { title: "怎么评测一个 AI 系统", slug: ["evaluation", "evaluating-ai-systems"] },
  ],
};
