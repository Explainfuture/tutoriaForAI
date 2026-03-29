import type { DocumentPage } from "@/content/schema";

export const pretrainingDocument: DocumentPage = {
  slug: ["training", "pretraining-and-post-training"],
  moduleId: "post-training",
  title: "预训练与后训练是什么，会说话和会按要求说话不是同一步",
  summary:
    "预训练负责学语言分布、世界模式和通用表示，后训练负责把这些底座能力塑造成更可用、更听指令、更符合偏好的系统行为。两者分工不同，不能混成一件事。",
  description:
    "很多人把大模型理解成一次训练做完全部工作，但真实系统通常至少经历两段目标不同的训练：先用海量数据学会建模世界，再用更小但更精细的数据把行为调成适合产品交互的样子。",
  readingTime: "12 分钟",
  level: "进阶入门",
  order: 7,
  prerequisites: ["建议先读训练到底在训练什么。"],
  outcomes: [
    "知道预训练和后训练分别在解决什么问题。",
    "理解“会续写”不等于“会按要求完成任务”。",
    "能区分 SFT、偏好优化、安全对齐在后训练中的位置。",
    "理解为什么产品体验往往受后训练影响很大。",
  ],
  takeaway:
    "预训练决定能力底座，后训练决定行为形状；真正好用的大模型，通常是这两段都做得比较成熟。",
  sections: [
    {
      id: "two-stages",
      title: "两段训练在分什么工",
      summary: "先学世界的统计结构，再学如何在交互场景里表现出来。",
      blocks: [
        {
          type: "visual",
          visual: "pretrain-posttrain",
          caption: "预训练像大量阅读建立底座，后训练像围绕任务、偏好和安全边界继续塑形。",
        },
        {
          type: "comparison",
          title: "预训练 vs 后训练",
          columns: ["预训练", "后训练"],
          rows: [
            { label: "核心目标", values: ["学语言模式、事实分布和表示结构。", "学指令遵循、偏好、拒答和输出风格。"] },
            { label: "数据特征", values: ["海量原始文本、代码、多模态语料。", "更小但更精细的指令、偏好和安全数据。"] },
            { label: "优化对象", values: ["下一个 token 预测损失。", "任务完成度、人类偏好、一致性和风险控制。"] },
            { label: "用户感知", values: ["决定模型懂不懂、会不会。", "决定模型好不好用、稳不稳、像不像产品。"] },
          ],
        },
      ],
    },
    {
      id: "what-pretraining-builds",
      title: "预训练到底给了模型什么",
      summary: "它给的不是一套规则表，而是一种压缩过的世界建模能力。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "预训练阶段，模型在巨大语料上重复做下一个 token 预测。表面看像续写，实质上是在逼迫模型学会语言结构、概念关系、常见因果、代码模式，甚至一些多步推理所需的中间表示。",
            "这也是为什么大模型的很多能力并不是手工写进去的，而是在大规模数据、参数和计算共同作用下出现的。模型不会把每条知识都精确存成数据库记录，但会在参数里形成可泛化的统计表示。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "一句更准确的话",
          content: [
            "预训练让模型变成一个强大的条件概率建模器，它学到的是“在什么上下文里什么更可能出现”，而不是“背下了哪一题的标准答案”。",
          ],
        },
      ],
    },
    {
      id: "why-post-training-exists",
      title: "为什么只有预训练还不够",
      summary: "因为“最像互联网文本”不等于“最适合用户任务”。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "一个只做过预训练的模型，通常已经具备不弱的语言和知识能力，但它未必知道什么时候该简短、什么时候该分步骤、什么时候该说明不确定、什么时候该拒绝危险请求。",
            "从产品角度看，用户需要的不是一个只会续写的大型文本发生器，而是一个会遵循任务目标、输出稳定格式、知道边界在哪里的交互系统。后训练就是在补这层行为控制。",
          ],
        },
        {
          type: "list",
          title: "后训练常见目标",
          items: [
            "把自由续写能力转成明确的指令遵循能力。",
            "让回答更符合人类偏好，比如更清楚、更有帮助、更少废话。",
            "建立安全边界，让模型在高风险请求上更稳地拒答或降级。",
            "提升结构化输出和工具配合能力，让模型更像可接入产品的组件。",
          ],
        },
      ],
    },
    {
      id: "post-training-stack",
      title: "后训练内部通常不是一步，而是一串阶段",
      summary: "不同阶段分别在教格式、教偏好、教边界。",
      blocks: [
        {
          type: "steps",
          title: "一条常见后训练链路",
          items: [
            {
              title: "SFT",
              description: "先用高质量示范答案教模型“这类问题应该怎么答”，建立基本指令跟随和格式能力。",
            },
            {
              title: "偏好建模或偏好优化",
              description: "再用成对偏好数据告诉模型哪些回答更被人类喜欢，常见方法包括 RLHF 和 DPO。",
            },
            {
              title: "安全对齐",
              description: "对危险、违规、幻觉高发场景做额外约束，让模型在边界条件下更稳。",
            },
            {
              title: "专项能力塑形",
              description: "围绕工具调用、代码、数学、长上下文、多轮对话等能力做进一步微调或数据增强。",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "别把后训练理解成“只是礼貌一点”",
          content: [
            "后训练不只是语气修饰。它会直接改变回答结构、任务完成路径、拒答策略和工具使用习惯，因此会显著影响产品体验。",
          ],
        },
      ],
    },
    {
      id: "tradeoffs",
      title: "后训练也有取舍，调得更听话不一定等于更强",
      summary: "行为更稳、边界更清，并不自动代表原始能力一定更高。",
      blocks: [
        {
          type: "comparison",
          title: "常见取舍",
          columns: ["带来的好处", "可能的代价"],
          rows: [
            { label: "更强指令遵循", values: ["输出更像产品要的格式和风格。", "有时会牺牲开放探索性，回答更保守。"] },
            { label: "更严格安全边界", values: ["高风险场景更稳。", "边缘场景里可能误拒正常请求。"] },
            { label: "更贴近偏好", values: ["用户主观体验更好。", "可能学会“看起来像好回答”但事实不一定更强。"] },
            { label: "专项任务塑形", values: ["工具调用、代码或客服场景更强。", "若分布过窄，可能让通用性受影响。"] },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "预训练后模型是不是已经很强了？",
      answer: ["通常是的，但这种“强”更多体现在语言建模和知识覆盖，不直接等于稳定好用、可控和安全。"],
    },
    {
      question: "后训练会不会把预训练学到的东西覆盖掉？",
      answer: ["它会塑造行为风格和输出习惯，但底层世界知识和表示能力仍主要来自预训练。更准确地说，是在已有底座上重新分配行为偏好。"],
    },
    {
      question: "RLHF、DPO、SFT 的关系是什么？",
      answer: ["SFT 常常先建立基础指令能力；RLHF 和 DPO 则更多用来根据偏好信号继续调整回答质量与行为倾向。它们是后训练链路里的不同方法，不是互相完全替代的概念。"],
    },
  ],
  related: [
    { title: "训练到底在训练什么", slug: ["training", "what-training-optimizes"] },
    { title: "SFT、RLHF、DPO 是怎么把模型变得更像助手的", slug: ["post-training", "sft-rlhf-dpo"] },
  ],
  sources: [
    {
      title: "Language Models are Few-Shot Learners",
      href: "https://arxiv.org/abs/2005.14165",
      kind: "paper",
      note: "GPT-3 论文，能帮助理解大规模预训练如何带来通用能力。",
    },
    {
      title: "Training language models to follow instructions with human feedback",
      href: "https://arxiv.org/abs/2203.02155",
      kind: "paper",
      note: "InstructGPT 论文，系统说明了后训练中的 SFT 和 RLHF 思路。",
    },
    {
      title: "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
      href: "https://arxiv.org/abs/2305.18290",
      kind: "paper",
      note: "DPO 论文，展示如何直接用偏好数据优化模型行为。",
    },
  ],
};
