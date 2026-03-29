# AI 从训练到应用

一个面向 AI 零基础用户的文档型学习网站，目标不是堆热词，而是把 AI 的训练全过程、核心概念关系和常见工程形态讲成一条连续学习路径。

## 技术栈

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- 类型化内容数据驱动渲染

## 当前内容架构

- 首页落地页
- `/docs` 文档概览页
- 文档三栏布局
- 左侧课程导航
- 右侧目录高亮
- 明暗主题切换
- 类型化课程模块与章节顺序
- 研究来源卡片能力：文档可挂载论文 / 官方资料来源并在页面内展示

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
  schema.ts                 内容类型定义（含 sources）
  documents/
    *.ts                    具体文档内容
lib/
  docs.ts                   内容查询、顺序与前后页逻辑
docs/
  *.pdf                     论文与原始研究资料
```

## 内容组织方式

每篇文档统一尽量遵循以下结构：

- 它是什么
- 为什么需要它
- 它怎么工作
- 它怎么用 / 在哪里用
- 它和相邻概念的区别
- 一个最小示例
- 初学者常见误区
- 一句话总结
- 研究来源（在需要时）

这样做的目的，是保证后续新增章节时，读者的认知节奏和阅读预期始终一致，也让论文里的结构可以被直接吸收到站点中。

## 最近补强的架构点

1. RAG 模块增加了前置桥梁文，先讲表示与检索，再进入 RAG。
2. 应用模块增加了“主流 AI 产品系统分层”，把课程内容接回当下产品形态。
3. 文档系统增加了 `sources` 渲染能力，支持把论文和官方资料直接挂到页面底部。
4. 记忆章节按论文里的 `forms / functions / dynamics` 框架重构，不再只停留在概念比较层。

## 运行方式

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:3000`。

## 后续扩展建议

1. 接入 MDX 或 Contentlayer，把当前类型化内容迁移到更适合多人编辑的内容工作流。
2. 为搜索框接入静态全文检索，例如 `MiniSearch` 或 `FlexSearch`。
3. 增加 `app/sitemap.ts`、`app/robots.ts` 和每篇文档的更完整 metadata，补齐 SEO。
4. 继续给关键章节补来源体系，例如 Transformer、对齐、评测和 Agent orchestration。
5. 给文档增加术语索引、学习进度持久化和来源筛选视图。
