import type { DocumentPage } from "@/content/schema";

export const neuralNetworkDocument: DocumentPage = {
  slug: ["architecture", "neural-network-layers-parameters"],
  moduleId: "architecture",
  title: "神经网络、层与参数是什么，模型并不是一个黑箱球体",
  summary:
    "神经网络可以先看成一条连续的数值变换流水线。输入经过一层层映射变成更适合任务的表示，参数决定每一层怎样变，而训练就是不断把这些参数调到更合适的位置。",
  description:
    "如果你不先理解层、参数和表示，后面看到训练、微调、参数量、Transformer 时就很容易只是在记术语。真正有用的理解方式，是把模型看成一套可学习的变换结构。",
  readingTime: "12 分钟",
  level: "入门",
  order: 5,
  prerequisites: ["建议先读向量与矩阵、Token 与分词。"],
  outcomes: [
    "知道神经网络本质上是在做连续的数值变换。",
    "理解层是处理阶段，参数是可学习的数值。",
    "理解表示学习为什么比手工规则更适合复杂任务。",
    "知道参数量变大既可能带来能力，也会带来成本和训练难度。",
  ],
  takeaway:
    "层负责一步步变换输入，参数决定怎么变；神经网络之所以强，不是因为神秘，而是因为它能从数据里学出越来越有用的表示。",
  sections: [
    {
      id: "network-intuition",
      title: "先把神经网络看成一条加工线",
      summary: "别先把它神秘化，先把它看成可堆叠的变换结构。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "最简单的理解方式是：输入进来，经过第一层、第二层、第三层，每一层都对前一层输出再做一次加工，最终得到模型的预测。这里的加工本质上是矩阵乘法、加权求和和非线性变换。",
            "所以模型不是凭空“想出答案”，而是在一长串数值变换后，把输入映射成更适合当前任务的内部表示，再从这个表示里读出结果。",
          ],
        },
        {
          type: "visual",
          visual: "neural-network-stack",
          caption: "把模型看成多层表示变换，比把它当成一个神秘黑箱更容易理解。",
        },
      ],
    },
    {
      id: "layers-and-params",
      title: "层和参数分别是什么",
      summary: "层是加工阶段，参数是每个阶段的可学习旋钮。",
      blocks: [
        {
          type: "cards",
          title: "四个核心词",
          items: [
            { title: "层", description: "输入经过的一个处理阶段，负责把表示变得更适合后续任务。" },
            { title: "参数", description: "层内部要学习的数值，例如权重和偏置，决定输出偏向什么。" },
            { title: "激活", description: "给模型加入非线性，否则多层堆起来也只相当于一个大线性变换。" },
            { title: "表示", description: "模型内部对输入形成的向量化表达，它比原始文本更适合计算和比较。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "如果把模型比作一套调音系统，层像不同的处理模块，参数像每个模块上的旋钮。训练不是每次重建系统，而是在海量样本上不断调这些旋钮，让整套系统更常给出正确结果。",
          ],
        },
      ],
    },
    {
      id: "representation-learning",
      title: "神经网络真正厉害的地方在表示学习",
      summary: "它不是简单匹配输入和输出，而是在中间构造越来越有用的抽象表示。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "在传统规则系统里，人要先手工定义哪些特征重要。但在神经网络里，模型会在训练过程中自己学出中间表示。前层可能学局部模式，中间层学组合关系，后层再把这些关系整合成面向任务的判断。",
            "放到语言模型里，这意味着模型不会只记某个词，而是会把词义、语法角色、上下文关系都压进向量表示里。后面 Attention、Transformer 能发挥作用，也建立在这种表示学习之上。",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "为什么这件事重要",
          content: [
            "很多人以为参数量大只是“存得更多”，其实更关键的是：更大的模型通常能学到更丰富、更层级化的表示，所以在新任务上更容易泛化。",
          ],
        },
      ],
    },
    {
      id: "parameter-count",
      title: "为什么大家总在谈参数量",
      summary: "因为它大致反映了模型容量，但不是唯一指标。",
      blocks: [
        {
          type: "comparison",
          title: "参数量变大通常意味着什么",
          columns: ["可能的收益", "对应代价"],
          rows: [
            { label: "表示能力", values: ["可以容纳更复杂的模式和关系。", "训练更难稳定，对数据和优化更敏感。"] },
            { label: "通用性", values: ["更容易跨任务迁移并出现综合能力。", "需要更多高质量数据和算力支撑。"] },
            { label: "推理表现", values: ["复杂任务上上限通常更高。", "显存、时延和部署成本会明显上升。"] },
            { label: "工程难度", values: ["能承载更多功能。", "分布式训练、量化和服务化都更复杂。"] },
          ],
        },
      ],
    },
    {
      id: "not-just-parameters",
      title: "但模型强不强，不只看参数量",
      summary: "参数只是容量，真正表现还受数据、结构和训练策略共同影响。",
      blocks: [
        {
          type: "list",
          items: [
            "数据质量差，再多参数也可能学到噪声和偏见。",
            "结构设计不同，同样参数量的模型未必同样高效。",
            "训练策略不好，模型可能收敛慢、过拟合或不稳定。",
            "上线体验还会受到上下文工程、检索、工具调用和采样参数影响。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "参数是不是就等于知识点数量？",
      answer: ["不是。参数是连续数值，它们共同编码了表示和偏好，不能简单理解成“一条参数对应一条知识”。"],
    },
    {
      question: "层越多一定越好吗？",
      answer: ["不一定。更深的网络通常表达力更强，但也更难训练、更吃算力，需要合适的归一化、残差和优化策略支撑。"],
    },
    {
      question: "为什么神经网络能比手工规则更强？",
      answer: ["因为真实世界模式太复杂，手工规则难以穷举。神经网络能直接从数据中学习中间表示和决策边界，这在高维复杂任务上更有优势。"],
    },
  ],
  related: [
    { title: "训练到底在训练什么", slug: ["training", "what-training-optimizes"] },
    { title: "Attention 与 Transformer", slug: ["architecture", "attention-and-transformer"] },
  ],
  sources: [
    {
      title: "Deep Learning",
      href: "https://www.deeplearningbook.org/",
      kind: "official",
      note: "神经网络、表示学习、优化和泛化的经典系统性资料。",
    },
  ],
};
