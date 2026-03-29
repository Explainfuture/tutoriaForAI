import Link from "next/link";

import { curriculumModules } from "@/content/curriculum";
import { getDocumentPath } from "@/lib/docs";

type DocsSidebarProps = {
  currentSlug?: string[];
};

export function DocsSidebar({ currentSlug }: DocsSidebarProps) {
  const currentPath = currentSlug?.join("/") ?? "";

  return (
    <aside className="sticky top-[73px] hidden h-[calc(100vh-73px)] overflow-y-auto border-r border-[color:var(--border)] pr-5 lg:block">
      <div className="space-y-6 py-5">
        <div>
          <div className="px-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
            起步
          </div>
          <div className="mt-2 space-y-1">
            <Link
              href="/"
              className={`block rounded-2xl px-3 py-2.5 text-sm transition ${
                pathnameMatches(currentPath, "")
                  ? "bg-[color:var(--accent-soft)] font-medium text-[color:var(--accent-strong)]"
                  : "text-[color:var(--text)] hover:bg-[color:var(--surface-muted)]"
              }`}
            >
              快速入门
            </Link>
            <Link
              href="/docs"
              className={`block rounded-2xl px-3 py-2.5 text-sm transition ${
                pathnameMatches(currentPath, "__overview__")
                  ? "bg-[color:var(--accent-soft)] font-medium text-[color:var(--accent-strong)]"
                  : "text-[color:var(--text)] hover:bg-[color:var(--surface-muted)]"
              }`}
            >
              教程总览
            </Link>
          </div>
        </div>

        {curriculumModules.map((module) => {
          const readyChapters = module.chapters.filter(
            (chapter) => chapter.status === "ready" && chapter.slug,
          );

          const isCurrentModule = readyChapters.some(
            (chapter) => chapter.slug?.join("/") === currentPath,
          );

          return (
            <details
              key={module.id}
              open={isCurrentModule ? true : undefined}
              className="group border-t border-[color:var(--border)] pt-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-[color:var(--text)] transition hover:bg-[color:var(--surface-muted)]">
                <span>{module.title}</span>
                <span className="text-xs text-[color:var(--muted)] transition-transform group-open:rotate-90">›</span>
              </summary>

              <div className="mt-2 ml-3 border-l border-[color:var(--border)] pl-3">
                {readyChapters.map((chapter) => {
                  const chapterPath = chapter.slug?.join("/") ?? "";
                  const isActive = chapterPath === currentPath;

                  return (
                    <Link
                      key={`${module.id}-${chapter.title}`}
                      href={getDocumentPath(chapter.slug!)}
                      className={`block rounded-xl px-3 py-2 text-sm leading-6 transition ${
                        isActive
                          ? "bg-[color:var(--accent-soft)] font-medium text-[color:var(--accent-strong)]"
                          : "text-[color:var(--muted)] hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
                      }`}
                    >
                      {chapter.title}
                    </Link>
                  );
                })}
              </div>
            </details>
          );
        })}
      </div>
    </aside>
  );
}

function pathnameMatches(currentPath: string, value: string) {
  if (value === "") {
    return currentPath === "";
  }

  return currentPath === value;
}
