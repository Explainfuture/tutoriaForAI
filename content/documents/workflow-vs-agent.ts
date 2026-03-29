import type { DocumentPage } from "@/content/schema";

export const workflowVsAgentDocument: DocumentPage = {
  slug: ["applications", "workflow-vs-agent"],
  moduleId: "applications",
  title: "工作流和 Agent 有什么区别：AI 为什么从“会答”走向“会做”",
  summary:
    "函数调用出来以后，很多系统先变成了工作流；再往后，一部分系统才开始往 Agent 演进。它们不是同义词，而是不同层级的自动化形态。",
  description:
    "如果不把工作流和 Agent 的边界讲清，很多产品会一边能力其实很固定，一边又急着贴 Agent 标签。真正重要的是：系统到底是在按预设流程执行，还是已经能自主规划与修正。",
  readingTime: "10 分钟",
  level: "入门",
  order: 30,
  prerequisites: ["建议先读 GPT 到 Agent 时代，以及 Tool Use 与函数调用。"],
  outcomes: [
    "分清工作流和 Agent 的核心边界。",
    "理解为什么 AI 系统会从“会答”继续走向“会做”。",
    "知道真实项目里什么时候更适合做工作流，什么时候才适合上 Agent。",
  ],
  takeaway:
    "工作流强调预设路径上的稳定执行，Agent 强调在目标驱动下自主决定下一步。二者最大的差别不在会不会调工具，而在决策权和不确定性处理能力。",
  sections: [
    {
      id: "why-systems-evolved",
      title: "为什么 AI 系统会从“会答”走向“会做”",
      summary: "因为很多高价值任务根本不是一句话就能完成。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "聊天机器人最早的魅力，在于自然语言交互本身。但很快大家就会发现：很多真实任务不是回答一个问题，而是完成一串动作，比如查资料、整理结果、调用系统、生成报告、再根据反馈修改。",
            "一旦任务开始变成长链路，系统就不能只会“答”，而要会“做”。这时，工作流和 Agent 就成为自然出现的下一层形态。",
          ],
        },
      ],
    },
    {
      id: "workflow-vs-agent-core",
      title: "工作流和 Agent 的核心区别到底在哪",
      summary: "关键不只是有没有工具，而是谁在决定下一步。",
      blocks: [
        {
          type: "comparison",
          title: "两者对照",
          columns: ["工作流", "Agent"],
          rows: [
            {
              label: "流程控制",
              values: ["主要由系统预先写好步骤。", "由系统给目标，模型自行决定部分或全部下一步。"],
            },
            {
              label: "不确定性处理",
              values: ["更适合稳定、重复、边界清晰的任务。", "更适合路径不固定、需要试错和调整的任务。"],
            },
            {
              label: "调试难度",
              values: ["相对容易，出错路径可预测。", "更难，错误可能来自规划、工具选择、记忆或终止判断。"],
            },
            {
              label: "典型体验",
              values: ["像一条带 AI 节点的自动化流水线。", "像一个能自己推进任务的数字执行者。"],
            },
          ],
        },
      ],
    },
    {
      id: "why-workflow-comes-first",
      title: "为什么很多团队更应该先做工作流",
      summary: "因为大部分业务要的不是最大自主性，而是稳定结果。",
      blocks: [
        {
          type: "cards",
          title: "工作流更适合的场景",
          items: [
            {
              title: "步骤固定",
              description: "例如先检索、再总结、再填模板、再发通知，这类路径非常适合工作流。",
            },
            {
              title: "错误代价高",
              description: "流程可控比自主性更重要时，工作流更稳。",
            },
            {
              title: "需要可审计",
              description: "固定流程更容易做日志、回放、权限边界和人工复核。",
            },
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "一个很现实的判断",
          content: [
            "如果你已经知道任务大致应该怎么走，工作流通常比 Agent 更划算。只有当路径本身就是未知的，Agent 价值才会显著上升。",
          ],
        },
      ],
    },
    {
      id: "what-agent-adds",
      title: "那 Agent 真正多出来的是什么",
      summary: "不是更酷的名字，而是更多自主决策能力。",
      blocks: [
        {
          type: "list",
          title: "Agent 额外需要的能力",
          items: [
            "根据目标拆分任务，而不是只执行固定步骤。",
            "在工具调用后根据结果修改下一步计划。",
            "保存中间状态与历史经验，避免重复犯错。",
            "在多条路径中做取舍，并知道什么时候结束。",
          ],
        },
        {
          type: "paragraph",
          content: [
            "这也是为什么 Agent 很少只是“加一个函数调用”那么简单。它往往还要叠加记忆、规划、评估、终止判断和权限控制，才能真正稳定地工作。",
          ],
        },
      ],
    },
    {
      id: "how-to-choose",
      title: "做产品时到底该选哪一种",
      summary: "别被名词带着跑，先看任务结构。",
      blocks: [
        {
          type: "list",
          items: [
            "任务路径固定、稳定性优先：优先工作流。",
            "任务路径不固定、需要探索和多步修正：再考虑 Agent。",
            "高风险动作很多：默认先用工作流加人工确认。",
            "价值验证还没跑通：先做最小工作流，不要一开始就搭大 Agent 系统。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "有函数调用是不是就算 Agent？",
      answer: [
        "不是。函数调用只是基础能力。只有当系统开始围绕目标自主决定、执行、观察和调整时，才更接近 Agent。",
      ],
    },
    {
      question: "工作流是不是比 Agent 落后？",
      answer: [
        "不是。工作流往往更稳定、更可控，在很多业务场景里反而是更成熟的答案。",
      ],
    },
    {
      question: "这篇后面适合接什么？",
      answer: [
        "建议继续读“一个 AI 产品的完整技术栈”，把工作流、Agent、评测、安全和前端交互放进完整系统里一起看。",
      ],
    },
  ],
  related: [
    { title: "Tool Use 与函数调用是什么：模型为什么需要外部工具", slug: ["applications", "tool-use-and-function-calling"] },
    { title: "一个 AI 产品的完整技术栈，从模型到底层工程和前端交互", slug: ["applications", "ai-product-tech-stack"] },
  ],
};
