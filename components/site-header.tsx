"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/", label: "快速入门", match: ["/"] },
  { href: "/docs", label: "教程", match: ["/docs"] },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--bg)_94%,white_6%)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 lg:px-6">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--border-strong)] bg-[color:var(--surface)] text-sm font-semibold text-[color:var(--accent-strong)]">
            AI
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[color:var(--text)]">AI 从训练到应用</div>
            <div className="text-xs text-[color:var(--muted)]">docs for beginners</div>
          </div>
        </Link>

        <div className="hidden min-w-[240px] flex-1 md:flex lg:max-w-[380px]">
          <div className="flex w-full items-center gap-3 rounded-full bg-[color:var(--surface-muted)] px-4 py-2.5 text-sm text-[color:var(--muted)]">
            <span className="text-base">⌕</span>
            <span>搜索课程内容</span>
            <span className="ml-auto rounded-md border border-[color:var(--border)] px-2 py-0.5 text-[11px] uppercase tracking-[0.16em]">
              Ctrl K
            </span>
          </div>
        </div>

        <nav className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full bg-[color:var(--surface-muted)] p-1 sm:flex">
            {navItems.map((item) => {
              const isActive = item.match.some((match) =>
                match === "/" ? pathname === "/" : pathname.startsWith(match),
              );

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    isActive
                      ? "bg-[color:var(--accent-soft)] font-medium text-[color:var(--accent-strong)]"
                      : "text-[color:var(--text)] hover:bg-[color:var(--surface)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
