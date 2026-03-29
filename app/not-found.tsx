import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-24 lg:px-6">
      <div className="surface-card grid-glow rounded-[36px] p-10 md:p-14">
        <div className="eyebrow">404</div>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[color:var(--text)] md:text-5xl">
          这个章节还没有准备好
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
          当前路由没有对应内容。你可以先回到学习概览，或者直接从已完成的四篇核心章节开始。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/docs" className="nav-pill bg-[color:var(--accent)] text-white">
            返回文档概览
          </Link>
          <Link href="/" className="nav-pill">
            回到首页
          </Link>
        </div>
      </div>
    </main>
  );
}
