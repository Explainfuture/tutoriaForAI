import type { DocumentPage } from "@/content/schema";

export const toolUseDocument: DocumentPage = {
  slug: ["applications", "tool-use-and-function-calling"],
  moduleId: "applications",
  title: "Tool Use 与函数调用是什么：模型为什么需要外部工具",
  summary:
    "模型只会生成文本时，很多任务看起来聪明，但实际上做不完。Tool Use 的意义，就是让模型把“表达意图”进一步变成“触发真实动作”。",
  description:
    "函数调用、结构化输出和工具接口，让语言模型第一次真正接入外部世界。它们不是 Agent 本身，但却是 Agent 能出现的重要前提。",
  readingTime: "10 分钟",
  level: "入门",
  order: 29,
  prerequisites: ["建议先读从 GPT 时代到 Agent 时代，以及上下文工程。"],
  outcomes: [
    "理解 Tool Use 和函数调用到底在补什么能力。",
    "知道为什么很多任务不能只靠文本生成完成。",
    "掌握设计工具调用接口时最关键的几个工程原则。",
  ],
  takeaway:
    "Tool Use 的本质，不是让模型随便碰系统，而是把外部能力包装成清晰、可校验、可控的接口，让模型能在需要时安全地发起动作。",
  sections: [
    {
      id: "why-model-needs-tools",
      title: "为什么模型需要外部工具",
      summary: "因为很多真实任务不是“知道答案”，而是“拿到事实、触发动作、再看结果”。",
      blocks: [
        {
          type: "paragraph",
          content: [
            "如果你问模型“这周公司数据库里新增了多少用户”，它也许能给你一个看起来合理的回答方式，但只要它连不上数据库，它就不可能真的知道答案。",
            "类似地，查库存、查天气、运行代码、发邮件、调用业务接口，这些都不是单靠文本生成就能完成的。模型再会说，也替代不了真实世界里的数据源和执行系统。",
          ],
        },
        {
          type: "callout",
          tone: "definition",
          title: "Tool Use 的本质",
          content: [
            "把外部系统的能力描述成模型可调用的接口，让模型负责决定“要不要调、调哪个、传什么参数”，而让系统负责真正执行。",
          ],
        },
      ],
    },
    {
      id: "structured-output-to-function-calling",
      title: "为什么结构化输出和函数调用会一起出现",
      summary: "因为系统不能只看自然语言，它需要机器可执行的意图。",
      blocks: [
        {
          type: "steps",
          title: "一条自然的演进链",
          items: [
            {
              title: "先做结构化输出",
              description: "让模型别只回自然语言，而是回 JSON、字段、枚举值等稳定格式。",
            },
            {
              title: "再做函数调用",
              description: "让模型根据任务选择工具，并按 schema 填参数。",
            },
            {
              title: "系统执行并返回结果",
              description: "工具真正运行后，把结果再送回模型，供它总结或继续决策。",
            },
          ],
        },
      ],
    },
    {
      id: "minimal-example",
      title: "一个最小的函数调用例子",
      summary: "先把“模型负责决定，系统负责执行”看清楚。",
      blocks: [
        {
          type: "code",
          title: "简化示意",
          language: "json",
          code:
            "{\n  \"tool\": \"search_course_notes\",\n  \"arguments\": {\n    \"topic\": \"RAG\",\n    \"level\": \"beginner\"\n  }\n}",
        },
        {
          type: "paragraph",
          content: [
            "这里模型并没有真的去搜索，它只是输出了一个结构化调用意图。真正连接搜索系统、拿回结果、处理错误，都是外部编排层在做。",
          ],
        },
      ],
    },
    {
      id: "design-principles",
      title: "要把 Tool Use 做稳，关键在接口设计",
      summary: "不是“能调起来”就够了，还要能调得准、调得住。",
      blocks: [
        {
          type: "cards",
          title: "四个高频原则",
          items: [
            {
              title: "工具描述要清晰",
              description: "函数名、参数含义、适用场景都要明确，否则模型很容易选错。",
            },
            {
              title: "参数必须可校验",
              description: "用 schema、枚举、必填约束和类型检查，把模型输出收进安全边界内。",
            },
            {
              title: "返回结果要可总结",
              description: "工具输出最好能被整理成关键观察，而不是整段噪声日志。",
            },
            {
              title: "失败路径要设计好",
              description: "权限不足、超时、参数错误、工具异常都必须有明确处理方式。",
            },
          ],
        },
      ],
    },
    {
      id: "common-mistakes",
      title: "初学者最常见的几个误区",
      summary: "很多“函数调用不稳定”，本质上不是模型不行，而是接口设计不行。",
      blocks: [
        {
          type: "list",
          items: [
            "给模型太多边界模糊的工具，导致它不知道什么时候该调哪个。",
            "参数定义过于自由，导致模型容易填出不可执行或高风险的值。",
            "工具返回信息太杂，原样塞回上下文后污染后续生成。",
            "没有人工确认和权限边界，就让模型直接执行高风险动作。",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "一个现实提醒",
          content: [
            "Tool Use 的能力越强，系统治理就越重要。因为此时出错的后果，不再只是说错一句话，而可能是做错一件事。",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "函数调用是不是就是 Agent？",
      answer: [
        "不是。函数调用只是工具接入层。Agent 还会进一步涉及规划、状态管理、多步执行和终止判断。",
      ],
    },
    {
      question: "为什么不直接让模型输出自然语言，再由程序去猜它想做什么？",
      answer: [
        "因为自然语言太不稳定。结构化输出和函数调用能让系统更可靠地理解模型意图。",
      ],
    },
    {
      question: "这篇后面最适合接什么？",
      answer: [
        "建议接着读“工作流和 Agent 有什么区别”，因为函数调用只是第一步，后面的问题会变成：这些动作该怎么被组织起来。",
      ],
    },
  ],
  related: [
    { title: "工作流和 Agent 有什么区别：AI 为什么从“会答”走向“会做”", slug: ["applications", "workflow-vs-agent"] },
    { title: "从 GPT 时代到 Agent 时代，AI 应用能力是怎么一步步长出来的", slug: ["applications", "gpt-to-agent-era"] },
  ],
};
