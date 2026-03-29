import Link from "next/link";

import type { DocumentPage } from "@/content/schema";
import { getDocumentPath } from "@/lib/docs";

type DocPaginationProps = {
  previous: DocumentPage | null;
  next: DocumentPage | null;
};

export function DocPagination({ previous, next }: DocPaginationProps) {
  return (
    <div className="grid gap-4 border-t border-[color:var(--border)] pt-8 md:grid-cols-2">
      {previous ? (
        <Link href={getDocumentPath(previous.slug)} className="surface-card p-5 transition hover:-translate-y-0.5">
          <div className="eyebrow">上一节</div>
          <div className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            {previous.title}
          </div>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            {previous.summary}
          </p>
        </Link>
      ) : (
        <div className="surface-card p-5 opacity-65">
          <div className="eyebrow">上一节</div>
          <div className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            已到起点
          </div>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            从这里开始，后续章节会逐步从概念走向训练与系统设计。
          </p>
        </div>
      )}

      {next ? (
        <Link href={getDocumentPath(next.slug)} className="surface-card p-5 text-right transition hover:-translate-y-0.5">
          <div className="eyebrow">下一节</div>
          <div className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            {next.title}
          </div>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            {next.summary}
          </p>
        </Link>
      ) : (
        <div className="surface-card p-5 opacity-65">
          <div className="eyebrow">下一节</div>
          <div className="mt-2 text-lg font-semibold text-[color:var(--text)]">
            当前批次已完成
          </div>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            后续可以继续补齐推理、评估与工程应用章节。
          </p>
        </div>
      )}
    </div>
  );
}
