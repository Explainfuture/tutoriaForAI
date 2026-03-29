# AI 从训练到应用

一个面向 AI 零基础用户的文档型学习网站，目标不是堆热词，而是把 AI 的训练全过程、核心概念关系和常见工程形态讲成一条连续学习路径。

## 技术栈

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- 类型化内容数据驱动渲染

## 已完成内容

- 首页落地页
- `/docs` 文档概览页
- 文档三栏布局
- 左侧课程导航
- 右侧目录高亮
- 明暗主题切换
- 已完成 11 篇主线文章
  - AI、机器学习、深度学习、大模型的关系
  - 向量与矩阵是什么，为什么 AI 离不开它们
  - Embedding 是什么
  - Token 与分词是什么
  - 神经网络、层与参数是什么
  - 训练到底在训练什么
  - 预训练与后训练是什么
  - 推理、上下文窗口与采样参数
  - RAG 是什么
  - 模型怎么评估，为什么会幻觉、偏见，而且训练这么贵
  - Chatbot、Copilot、Agent、RAG 系统的区别

## 运行方式

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:3000`。

## 目录结构

```text
app/
  page.tsx                  首页
  docs/page.tsx             文档概览
  docs/[...slug]/page.tsx   文档详情页
  layout.tsx                根布局
  globals.css               全局样式和主题变量
components/
  site-header.tsx
  theme-toggle.tsx
  docs/
    sidebar.tsx
    toc.tsx
    document-renderer.tsx
    doc-pagination.tsx
content/
  curriculum.ts             课程路线与侧边导航数据
  schema.ts                 内容类型定义
  documents/
    *.ts                    具体文档内容
lib/
  docs.ts                   内容查询、顺序与前后页逻辑
```

## 内容组织方式

每篇文档统一遵循以下结构：

- 它是什么
- 为什么需要它
- 它怎么工作
- 它怎么用 / 在哪里用
- 它和相邻概念的区别
- 一个最小示例
- 初学者常见误区
- 一句话总结

这样做的目的，是保证后续新增章节时，读者的认知节奏和阅读预期始终一致。

## 当前仍可继续补齐的章节

1. 大模型为什么看起来像会思考
2. 概率、统计与不确定性
3. 损失函数、导数与梯度
4. Attention 与 Transformer
5. 梯度下降与优化
6. SFT、RLHF、DPO 的关系
7. 为什么同一个问题答案会不同
8. 向量数据库与重排
9. 一个 AI 产品的完整技术栈

## 后续扩展建议

1. 接入 MDX 或 Contentlayer，把当前类型化内容迁移到更适合多人编辑的内容工作流。
2. 为搜索框接入静态全文检索，例如 `MiniSearch` 或 `FlexSearch`。
3. 增加 `app/sitemap.ts`、`app/robots.ts` 和每篇文档的更完整 metadata，补齐 SEO。
4. 继续补完 Transformer、优化方法、重排、工程分层等剩余章节。
5. 给文档增加引用来源、术语索引和学习进度持久化。
