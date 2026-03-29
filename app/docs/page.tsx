import Link from "next/link";

import { DocsSidebar } from "@/components/docs/sidebar";
import { curriculumModules } from "@/content/curriculum";
import { getDocumentPath, readyDocuments } from "@/lib/docs";

const totalChapters = curriculumModules.reduce(
  (sum, module) => sum + module.chapters.length,
  0,
);

export default function DocsOverviewPage() {
  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px]">
        <DocsSidebar currentSlug={["__overview__"]} />

        <div className="min-w-0 space-y-10 pt-4">
          <section className="max-w-3xl">
            <div className="text-sm font-semibold text-[color:var(--accent-strong)]">教程</div>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-[color:var(--text)] md:text-6xl">
              教程总览
            </h1>
            <p className="mt-5 text-lg leading-8 text-[color:var(--muted)]">
              全部内容已经按顺序排好。推荐从基础认知开始，依次进入数学与表示、模型结构、训练过程、推理，再先补 RAG 的表示与检索前置，最后进入评测和当下主流 AI 产品的工程视角。
            </p>
          </section>

          <section className="max-w-4xl rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-6 py-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">课程规模</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                [String(totalChapters), "完整章节"],
                [String(curriculumModules.length), "课程模块"],
                ["顺读", "推荐按顺序学习"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[18px] border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4">
                  <div className="text-3xl font-semibold text-[color:var(--text)]">{value}</div>
                  <div className="mt-2 text-sm text-[color:var(--muted)]">{label}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="max-w-4xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">推荐阅读顺序</h2>
            <div className="mt-6 space-y-2">
              {readyDocuments.map((document, index) => (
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
        </div>

        <aside className="hidden xl:block pt-10">
          <div className="text-sm font-semibold text-[color:var(--text)]">目录</div>
          <ul className="mt-4 space-y-1.5 border-l border-[color:var(--border)] pl-4 text-sm text-[color:var(--muted)]">
            <li className="rounded-xl bg-[color:var(--accent-soft)] px-3 py-2 text-[color:var(--accent-strong)]">教程总览</li>
            <li className="px-3 py-2">课程规模</li>
            <li className="px-3 py-2">推荐阅读顺序</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
