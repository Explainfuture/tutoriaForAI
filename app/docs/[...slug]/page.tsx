import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DocPagination } from "@/components/docs/doc-pagination";
import { DocumentRenderer } from "@/components/docs/document-renderer";
import { DocsSidebar } from "@/components/docs/sidebar";
import { DocsToc } from "@/components/docs/toc";
import { getAdjacentDocuments, getDocumentBySlug, getDocumentPath, getModuleById, readyDocuments } from "@/lib/docs";

type DocPageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function generateStaticParams() {
  return readyDocuments.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const document = getDocumentBySlug(slug);

  if (!document) {
    return {};
  }

  return {
    title: `${document.title} | AI 从训练到应用`,
    description: document.summary,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const document = getDocumentBySlug(slug);

  if (!document) {
    notFound();
  }

  const currentModule = getModuleById(document.moduleId);
  const tocItems = [
    ...document.sections.map((section) => ({ id: section.id, title: section.title })),
    ...(document.sources?.length ? [{ id: "sources", title: "研究来源" }] : []),
  ];
  const { previous, next, index, total } = getAdjacentDocuments(slug);

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6 lg:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px]">
        <DocsSidebar currentSlug={slug} />

        <article className="min-w-0 space-y-8 pt-4">
          <header className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted)]">
              <Link href="/docs" className="hover:text-[color:var(--text)]">
                教程
              </Link>
              <span>›</span>
              <span>{currentModule?.title ?? "课程章节"}</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="signal-badge">Chapter {index} / {total}</span>
              <span className="signal-badge">{document.level}</span>
              <span className="signal-badge">{document.readingTime}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[color:var(--text)] md:text-5xl">
              {document.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
              {document.description}
            </p>
          </header>

          <section className="max-w-4xl rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-6 py-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)]">你将会学到</h2>
            <ul className="mt-4 space-y-3 text-base leading-8 text-[color:var(--muted)]">
              {document.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <details className="rounded-2xl border border-[color:var(--border)] px-4 py-4 xl:hidden [&_summary::-webkit-details-marker]:hidden">
            <summary className="cursor-pointer list-none text-sm font-semibold text-[color:var(--text)]">
              本页目录
            </summary>
            <ul className="mt-3 space-y-1">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-[color:var(--muted)] hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <DocumentRenderer document={document} />

          <section className="max-w-4xl rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] px-6 py-6">
            <div className="text-sm font-semibold text-[color:var(--text)]">一句话总结</div>
            <p className="mt-3 text-lg leading-8 text-[color:var(--text)]">{document.takeaway}</p>
          </section>

          <section className="max-w-4xl rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-[color:var(--text)]">阅读进度</div>
                <div className="mt-2 text-base text-[color:var(--muted)]">
                  当前位于第 {index} 章，共 {total} 章
                </div>
              </div>
              {next ? (
                <Link href={getDocumentPath(next.slug)} className="nav-pill">
                  继续下一章
                </Link>
              ) : null}
            </div>
          </section>

          <DocPagination previous={previous} next={next} />
        </article>

        <DocsToc items={tocItems} />
      </div>
    </main>
  );
}
