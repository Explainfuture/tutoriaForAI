import Link from "next/link";

import { DocsSidebar } from "@/components/docs/sidebar";
import { DocsToc } from "@/components/docs/toc";
import { curriculumModules } from "@/content/curriculum";
import { getDocumentPath, readyDocuments } from "@/lib/docs";

const starterDocuments = readyDocuments.slice(0, 6);
const totalChapters = curriculumModules.reduce(
  (sum, module) => sum + module.chapters.length,
  0,
);
const tocItems = [
  { id: "overview", title: "概览" },
  { id: "outcomes", title: "你将学到" },
  { id: "start", title: "推荐起步" },
  { id: "curriculum", title: "完整课程结构" },
];

export default function HomePage() {
  const firstLesson = readyDocuments[0];

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px]">
        <DocsSidebar />

        <article className="min-w-0 space-y-10 pt-4">
          <section id="overview" className="max-w-4xl scroll-mt-24">
            <div className="text-sm font-semibold text-[color:var(--accent-strong)]">学习 AI</div>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-[color:var(--text)] md:text-6xl">
              快速入门
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              这套文档按学习路径组织内容，不按热词堆文章。你会先用向量、Embedding 和检索基础打底，再进入 RAG、评测和真实产品系统，也能看懂今天主流 AI 产品为什么越来越像完整系统，而不只是聊天框。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={getDocumentPath(firstLesson.slug)} className="nav-pill bg-[color:var(--accent)] text-white border-transparent">
                从第一章开始
              </Link>
              <Link href="/docs" className="nav-pill">
                查看全部教程
              </Link>
            </div>
          </section>

          <section id="outcomes" className="max-w-4xl scroll-mt-24 rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-6 py-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">你将学到</h2>
            <ul className="mt-4 space-y-3 text-base leading-8 text-[color:var(--muted)]">
              <li>AI、机器学习、深度学习和大模型之间到底是什么关系。</li>
              <li>向量、Token、Embedding、Transformer、训练和推理如何前后连接。</li>
              <li>为什么学 RAG 之前要先理解表示、检索、召回和重排这些基础。</li>
              <li>为什么今天的豆包、ChatGPT 类产品会同时出现推理、工具、语音和工作流。</li>
            </ul>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {[
                ["10", "模块主线"],
                [String(totalChapters), "完整章节"],
                ["0→1", "从概念到工程"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[18px] border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4">
                  <div className="text-3xl font-semibold text-[color:var(--text)]">{value}</div>
                  <div className="mt-2 text-sm text-[color:var(--muted)]">{label}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="start" className="max-w-4xl scroll-mt-24">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">推荐起步顺序</h2>
            <div className="mt-5 space-y-2">
              {starterDocuments.map((document, index) => (
                <Link
                  key={document.slug.join("/")}
                  href={getDocumentPath(document.slug)}
                  className="flex items-start gap-4 rounded-2xl px-4 py-4 transition hover:bg-[color:var(--surface-muted)]"
                >
                  <span className="pilot-dot mt-0.5 h-8 w-8 text-xs">{index + 1}</span>
                  <div className="min-w-0">
                    <div className="text-lg font-semibold text-[color:var(--text)]">{document.title}</div>
                    <p className="mt-1 text-sm leading-7 text-[color:var(--muted)]">{document.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section id="curriculum" className="scroll-mt-24">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">完整课程结构</h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {curriculumModules.map((module) => (
                <div key={module.id} className="rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-5">
                  <div className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
                    Module {module.index}
                  </div>
                  <div className="mt-2 text-xl font-semibold text-[color:var(--text)]">{module.title}</div>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{module.description}</p>
                  <div className="mt-4 space-y-2">
                    {module.chapters.map((chapter) => (
                      <Link
                        key={chapter.title}
                        href={getDocumentPath(chapter.slug!)}
                        className="block rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-4 py-3 text-sm leading-6 text-[color:var(--text)] transition hover:border-[color:var(--border-strong)] hover:bg-[color:var(--surface)]"
                      >
                        {chapter.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>

        <DocsToc items={tocItems} />
      </div>
    </main>
  );
}
