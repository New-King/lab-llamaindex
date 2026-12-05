"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/projects";

/** 桌面端左侧菜单 */
export function LabSidebar() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <aside className="hidden h-full w-56 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
      <div className="relative border-b border-border transition-colors hover:bg-white/60">
        <Link
          href="/"
          aria-label="LlamaIndex Lab 首页"
          className="absolute inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground"
        />
        <div className="pointer-events-none relative flex items-start justify-between gap-2 px-4 py-4">
          <div className="min-w-0">
            <span className="relative inline-block">
              <span className="block text-sm font-semibold">LlamaIndex Lab</span>
              <span
                aria-hidden
                className={`absolute left-0 top-[calc(100%+2px)] h-0.5 w-full origin-left bg-foreground transition-transform duration-300 ease-out ${
                  onHome ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>
            <p className="mt-2 text-xs text-muted">项目驱动 · 逐层递进</p>
          </div>
          {/* 原生 a 绕开 basePath：回到站点根的总入口 */}
          <a
            href="/"
            aria-label="返回 Ai Lab"
            className="pointer-events-auto relative z-10 -mr-1 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition duration-150 hover:-translate-x-0.5 hover:bg-black/5 hover:text-foreground"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M19 12H5M11 6l-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-2">
        <ol className="space-y-0.5">
          {NAV_ITEMS.map((item, index) => {
            const href = `/lab/${item.slug}`;
            const active = pathname === href;

            return (
              <li key={item.slug}>
                <Link
                  href={href}
                  className={`block rounded-lg px-3 py-2 transition-colors ${
                    active
                      ? "bg-accent text-accent-fg"
                      : "text-foreground hover:bg-white/60"
                  }`}
                >
                  <span className="mr-2 text-xs opacity-60">
                    {item.kind === "guide" ? "–" : index}
                  </span>
                  <span className="text-sm">{item.menuTitle}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
