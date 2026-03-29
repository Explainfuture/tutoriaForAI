import Link from "next/link";

import { ConceptVisual } from "@/components/docs/concept-visuals";
import type {
  CalloutTone,
  DocumentBlock,
  DocumentFaq,
  DocumentPage,
  DocumentSource,
  DocumentSourceKind,
} from "@/content/schema";
import { getDocumentPath } from "@/lib/docs";

const toneStyles: Record<CalloutTone, string> = {
  note: "border-[color:var(--border)] bg-[color:var(--surface-muted)]",
  tip: "border-[color:var(--accent)] bg-[color:var(--accent-soft)]",
  warning: "border-[color:var(--secondary)] bg-[color:var(--secondary-soft)]",
  definition: "border-[color:var(--border-strong)] bg-[color:var(--surface)]",
};

const sourceKindLabels: Record<DocumentSourceKind, string> = {
  paper: "Research Paper",
  survey: "Survey",
  official: "Official Doc",
  benchmark: "Benchmark",
};

function BlockTitle({ title }: { title?: string }) {
  if (!title) {
    return null;
  }

  return <h4 className="mb-4 text-base font-semibold text-[color:var(--text)]">{title}</h4>;
}

function renderBlock(block: DocumentBlock, index: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <div key={index} className="space-y-4">
          {block.content.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-[color:var(--text)]">
              {paragraph}
            </p>
          ))}
        </div>
      );

    case "list":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <ul className="space-y-3">
            {block.items.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm leading-7 text-[color:var(--text)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      );

    case "callout":
      return (
        <div
          key={index}
          className={`rounded-[24px] border p-5 ${toneStyles[block.tone]}`}
        >
          <div className="eyebrow">{block.title}</div>
          <div className="mt-3 space-y-3">
            {block.content.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-[color:var(--text)]">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      );

    case "cards":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {block.items.map((item) => (
              <div key={item.title} className="surface-card rounded-[24px] p-5">
                <div className="text-base font-semibold text-[color:var(--text)]">
                  {item.title}
                </div>
                <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "steps":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <div className="space-y-4">
            {block.items.map((item, stepIndex) => (
              <div key={item.title} className="surface-card rounded-[24px] p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--accent)] font-semibold text-white">
                    {stepIndex + 1}
                  </span>
                  <div>
                    <div className="text-base font-semibold text-[color:var(--text)]">
                      {item.title}
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "comparison":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <div className="overflow-hidden rounded-[24px] border border-[color:var(--border)]">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[color:var(--surface-muted)] text-left text-sm text-[color:var(--muted)]">
                  <th className="border-b border-[color:var(--border)] px-4 py-3">对比项</th>
                  <th className="border-b border-[color:var(--border)] px-4 py-3">{block.columns[0]}</th>
                  <th className="border-b border-[color:var(--border)] px-4 py-3">{block.columns[1]}</th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <td className="border-b border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4 text-sm font-medium text-[color:var(--text)]">
                      {row.label}
                    </td>
                    <td className="border-b border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4 text-sm leading-7 text-[color:var(--text)]">
                      {row.values[0]}
                    </td>
                    <td className="border-b border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-4 text-sm leading-7 text-[color:var(--text)]">
                      {row.values[1]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "connections":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <div className="space-y-4">
            {block.items.map((item) => (
              <div key={`${item.from}-${item.to}`} className="surface-card rounded-[24px] p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <span className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-sm font-medium text-[color:var(--text)]">
                    {item.from}
                  </span>
                  <span className="hidden text-[color:var(--secondary-strong)] md:inline">→</span>
                  <span className="rounded-full bg-[color:var(--secondary-soft)] px-3 py-1 text-sm font-medium text-[color:var(--secondary-strong)]">
                    {item.to}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
                  {item.relationship}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case "code":
      return (
        <div key={index}>
          <BlockTitle title={block.title} />
          <div className="overflow-hidden rounded-[24px] border border-[color:var(--border-strong)] bg-[#0f172a]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs uppercase tracking-[0.2em] text-white/60">
              <span>{block.language}</span>
              <span>minimal example</span>
            </div>
            <pre className="overflow-x-auto px-4 py-5 text-sm leading-7 text-white">
              <code>{block.code}</code>
            </pre>
          </div>
        </div>
      );

    case "visual":
      return <ConceptVisual key={index} visual={block.visual} title={block.title} caption={block.caption} />;
  }
}

function FaqList({ faq }: { faq: DocumentFaq[] }) {
  return (
    <div className="space-y-4">
      {faq.map((item) => (
        <details
          key={item.question}
          className="surface-card rounded-[24px] group p-5 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="cursor-pointer list-none text-base font-semibold text-[color:var(--text)]">
            {item.question}
          </summary>
          <div className="mt-4 space-y-3">
            {item.answer.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-[color:var(--muted)]">
                {paragraph}
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

function SourceList({ sources }: { sources: DocumentSource[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {sources.map((source) => (
        <a
          key={source.href}
          href={source.href}
          target="_blank"
          rel="noreferrer"
          className="surface-card rounded-[24px] p-5 transition hover:-translate-y-0.5"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-strong)]">
            {sourceKindLabels[source.kind]}
          </div>
          <div className="mt-3 text-base font-semibold text-[color:var(--text)]">
            {source.title}
          </div>
          <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
            {source.note}
          </p>
          <div className="mt-4 text-sm text-[color:var(--accent-strong)]">
            查看来源 →
          </div>
        </a>
      ))}
    </div>
  );
}

export function DocumentRenderer({ document }: { document: DocumentPage }) {
  return (
    <div className="space-y-10">
      {document.sections.map((section) => (
        <section id={section.id} key={section.id} className="scroll-mt-24 max-w-4xl space-y-7">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[color:var(--text)]">
              {section.title}
            </h2>
            {section.summary ? (
              <p className="mt-3 text-base leading-8 text-[color:var(--muted)]">
                {section.summary}
              </p>
            ) : null}
          </div>
          <div className="space-y-8">{section.blocks.map((block, index) => renderBlock(block, index))}</div>
        </section>
      ))}

      {document.sources?.length ? (
        <section id="sources" className="max-w-4xl rounded-[28px] border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-8 md:px-8">
          <div className="eyebrow">Sources</div>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[color:var(--text)] md:text-3xl">
            研究来源
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-[color:var(--muted)]">
            这一页的关键结构和判断，优先来自论文或官方资料，而不是二手转述。
          </p>
          <div className="mt-8">
            <SourceList sources={document.sources} />
          </div>
        </section>
      ) : null}

      <section className="max-w-4xl rounded-[28px] border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-8 md:px-8">
        <div className="eyebrow">FAQ</div>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[color:var(--text)] md:text-3xl">
          常见问题
        </h2>
        <div className="mt-8">
          <FaqList faq={document.faq} />
        </div>
      </section>

      <section className="max-w-4xl rounded-[28px] border border-[color:var(--border)] bg-[color:var(--surface)] px-6 py-8 md:px-8">
        <div className="eyebrow">Related</div>
        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[color:var(--text)] md:text-3xl">
          继续延伸
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {document.related.map((item) => (
            <Link
              key={item.title}
              href={getDocumentPath(item.slug)}
              className="surface-card rounded-[24px] p-5 transition hover:-translate-y-0.5"
            >
              <div className="text-base font-semibold text-[color:var(--text)]">
                {item.title}
              </div>
              <div className="mt-3 text-sm text-[color:var(--accent-strong)]">
                打开章节 →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}


