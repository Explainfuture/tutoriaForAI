import type { DocumentPage } from "@/content/schema";

export const neuralNetworkDocument: DocumentPage = {
  slug: ["architecture", "neural-network-layers-parameters"],
  moduleId: "architecture",
  title: "神经网络、层与参数是什么，模型并不是一个黑箱球体",
  summary:
    "神经网络可以先看成一个连续加工流水线。输入经过一层层变换，参数决定每一层怎么变，训练的目标就是把这些参数调到更合适的位置。",
  description:
    "如果你不先理解层和参数，后面看到训练、微调、参数量、Transformer 都会像在记名词。",
  readingTime: "9 分钟",
  level: "入门",
  order: 5,
  prerequisites: ["建议先读向量与矩阵、Token 与分词。"],
  outcomes: [
    "知道神经网络本质上是在做连续的数值变换。",
    "理解层是处理阶段，参数是可学习的数值。",
    "知道参数量大意味着表达能力强，但成本更高。",
  ],
  takeaway: "层负责把输入一步步变换，参数决定怎么变；训练就是不断调整参数。",
  sections: [
    {
      id: "network-intuition",
      title: "把神经网络先看成一条加工线",
      summary: "别先把它神秘化，先把它看成多层变换结构。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "最简单的理解方式是：输入进来，经过第一层、第二层、第三层，每一层都把前一层的结果再加工一次。最终输出变成模型的预测。",
            "这里的“加工”本质上是矩阵运算、加权求和和非线性变换。它看起来复杂，但逻辑上是连续变换，不是凭空涌现答案。",
          ],
        },
        {
          type: "visual",
          visual: "neural-network-stack",
          caption: "把模型看成多层处理结构，比把它当成不可理解的黑盒更有效。",
        },
      ],
    },
    {
      id: "layers-and-params",
      title: "层和参数分别是什么",
      summary: "层是阶段，参数是每个阶段可学习的旋钮。",
      blocks: [
        {
          type: "cards",
          title: "两个核心词",
          items: [
            { title: "层", description: "输入数据经过的一个处理阶段，负责特征变换。" },
            { title: "参数", description: "层内部要学习的数值，决定输出会偏向什么结果。" },
            { title: "激活", description: "给线性计算加非线性能力，否则表达力太弱。" },
            { title: "输出", description: "模型当前对下一个词或目标标签的预测。" },
          ],
        },
        {
          type: "paragraph",
          content: [
            "如果把模型比作一套音响系统，层像不同的音频处理模块，参数像每个旋钮当前的设定值。训练不是换掉整个系统，而是不断微调这些旋钮。",
          ],
        },
      ],
    },
    {
      id: "parameter-count",
      title: "为什么大家总说参数量",
      summary: "因为它近似反映了模型容量和成本。",
      blocks: [
        {
          type: "comparison",
          title: "参数量变大通常意味着什么",
          columns: ["好处", "代价"],
          rows: [
            { label: "表示能力", values: ["可以拟合更复杂的模式。", "更容易过拟合或更难稳定训练。"] },
            { label: "通用性", values: ["更容易涌现广泛能力。", "需要更多高质量数据支撑。"] },
            { label: "推理表现", values: ["复杂任务上可能更强。", "显存、时延和成本更高。"] },
            { label: "工程难度", values: ["可以承载更丰富能力。", "部署和优化会更复杂。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "参数是不是越多越好？",
      answer: ["不是。参数量只是容量的一部分，数据质量、训练方法、架构和推理策略都会影响实际效果。"],
    },
    {
      question: "层越多就一定越强吗？",
      answer: ["也不是。更深的结构能表达更复杂模式，但优化难度也更高。"],
    },
    {
      question: "学完这一页后接什么最顺？",
      answer: ["建议继续读“训练到底在训练什么”，把参数如何被更新串起来。"],
    },
  ],
  related: [
    { title: "训练到底在训练什么", slug: ["training", "what-training-optimizes"] },
    { title: "向量与矩阵是什么", slug: ["math", "vectors-and-matrices"] },
  ],
};
