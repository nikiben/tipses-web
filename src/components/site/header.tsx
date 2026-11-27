"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { NavKey, headerNav as HeaderNavContent } from "@/content/navigation";
import type { ImageAsset, Program, ProgramCategory } from "@/content/types";
import { cn } from "@/lib/utils";

type Menu = "about" | "programs" | null;

const pillClass = (active: boolean) =>
  cn(
    "flex items-center gap-1.5 rounded-full px-3.5 py-[9px] text-ink transition-colors duration-200 hover:bg-mist",
    active && "bg-mist",
  );

const dot = (on: boolean) => (
  <span
    aria-hidden="true"
    className={cn("size-[5px] rounded-full bg-rose", on ? "opacity-100" : "opacity-0")}
  />
);

const caret = (open: boolean) => (
  <span
    aria-hidden="true"
    className={cn(
      "inline-block text-[10px] transition-transform duration-250",
      open && "rotate-180",
    )}
  >
    ▾
  </span>
);

const panelState = (open: boolean) =>
  open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0";

function currentKey(pathname: string): NavKey {
  const seg = pathname.split("/")[1];
  return (
    (["about", "programs", "workshops", "impact", "contact"] as const).find((k) => k === seg) ??
    "home"
  );
}

export function SiteHeader({
  nav,
  logo,
  categories,
  programs,
}: {
  nav: typeof HeaderNavContent;
  logo: ImageAsset;
  categories: ProgramCategory[];
  programs: Program[];
}) {
  const pathname = usePathname();
  const current = currentKey(pathname);
  const [menu, setMenu] = useState<Menu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const closeAll = useCallback(() => {
    setMenu(null);
    setMobileOpen(false);
  }, []);

  // Scroll state for the frosted header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape and outside-click close any open menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    const onPointer = (e: PointerEvent) => {
      if (e.target instanceof Node && !navRef.current?.contains(e.target)) closeAll();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [closeAll]);

  // Close menus after navigation (derived during render, not in an effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  const menuCats = categories.map((c) => ({
    ...c,
    href: `/programs#${c.slug}`,
    items: programs.filter((p) => p.category === c.slug),
  }));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-350",
        scrolled || mobileOpen ? "bg-paper/92" : "bg-paper/0",
        scrolled
          ? "border-mist shadow-header backdrop-blur-[14px]"
          : "border-transparent shadow-none",
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="relative site-container flex items-center justify-between gap-x-8 gap-y-4 py-3.5"
      >
        <Link href="/" aria-label="TIPSES home" className="flex items-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            priority
            className="block h-[38px] w-auto"
          />
        </Link>

        {/* Desktop tray (≥1180px) */}
        <div
          onMouseLeave={() => setMenu(null)}
          className={cn(
            "hidden items-center gap-1 rounded-full border p-[5px] text-[15px] font-medium transition-[background-color,border-color] duration-350 min-[1180px]:flex",
            scrolled ? "border-transparent bg-transparent" : "border-mist bg-paper/70",
          )}
        >
          {/* About dropdown */}
          <div className="relative" onMouseEnter={() => setMenu("about")}>
            <button
              type="button"
              aria-expanded={menu === "about"}
              aria-controls="nav-about"
              onClick={() => setMenu(menu === "about" ? null : "about")}
              className={pillClass(menu === "about" || current === "about")}
            >
              {dot(current === "about")}
              {nav.about.label}
              {caret(menu === "about")}
            </button>
            <div
              id="nav-about"
              className={cn(
                "absolute top-[calc(100%+10px)] left-0 flex w-[300px] flex-col rounded-tile border border-mist bg-paper p-2 shadow-dropdown transition-[opacity,transform,visibility] duration-220",
                panelState(menu === "about"),
              )}
            >
              {nav.about.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="flex flex-col gap-1 rounded-field p-3.5 text-ink hover:bg-mist"
                >
                  <strong className="font-semibold">{item.label}</strong>
                  <span className="text-[13px] font-normal text-gray-600">{item.description}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Programs mega-menu (positioned against the whole nav) */}
          <div onMouseEnter={() => setMenu("programs")}>
            <button
              type="button"
              aria-expanded={menu === "programs"}
              aria-controls="nav-programs"
              onClick={() => setMenu(menu === "programs" ? null : "programs")}
              className={pillClass(menu === "programs" || current === "programs")}
            >
              {dot(current === "programs")}
              {nav.programs.label}
              {caret(menu === "programs")}
            </button>
            <div
              id="nav-programs"
              className={cn(
                "absolute top-[calc(100%-6px)] left-1/2 grid w-[min(880px,calc(100vw-32px))] -translate-x-1/2 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-1 rounded-card border border-mist bg-paper p-3 shadow-menu transition-[opacity,transform,visibility] duration-220",
                menu === "programs"
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1.5 opacity-0",
              )}
            >
              {menuCats.map((cat) => (
                <div key={cat.slug} className="flex flex-col gap-1 p-3.5">
                  <Link
                    href={cat.href}
                    onClick={closeAll}
                    className="pb-2 text-[12px] font-semibold tracking-[.1em] text-rose uppercase"
                  >
                    {cat.label}
                  </Link>
                  {cat.items.map((p) => (
                    <Link
                      key={p.id}
                      href={`/programs#p-${p.id}`}
                      onClick={closeAll}
                      className="-mx-2.5 rounded-[10px] px-2.5 py-2 text-[14px] leading-[1.3] font-medium text-ink hover:bg-mist"
                    >
                      {p.menuTitle}
                    </Link>
                  ))}
                </div>
              ))}
              <Link
                href={nav.programs.feature.href}
                onClick={closeAll}
                className="flex min-h-[200px] flex-col justify-between gap-6 rounded-[18px] bg-ink p-5 text-paper transition-colors hover:bg-rose"
              >
                <span className="text-[12px] font-semibold tracking-[.1em] text-blush uppercase">
                  {nav.programs.feature.eyebrow}
                </span>
                <span className="font-display text-[22px] leading-[1.1] font-semibold tracking-[-.01em]">
                  {nav.programs.feature.title}
                </span>
                <span className="text-[14px] font-semibold">{nav.programs.feature.cta}</span>
              </Link>
            </div>
          </div>

          {nav.links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              onMouseEnter={() => setMenu(null)}
              aria-current={current === link.key ? "page" : undefined}
              className={pillClass(current === link.key)}
            >
              {dot(current === link.key)}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Button asChild variant="brand" size="sm" className="hover:bg-ink">
            <Link href={nav.cta.href}>
              <span className="hidden min-[560px]:inline">{nav.cta.label}</span>
              <span className="min-[560px]:hidden">{nav.cta.shortLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </Button>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="nav-mobile"
            onClick={() => setMobileOpen((o) => !o)}
            className={cn(
              "flex size-[46px] items-center justify-center rounded-full border-[1.5px] border-ink text-[18px] min-[1180px]:hidden",
              mobileOpen ? "bg-ink text-paper" : "bg-transparent text-ink",
            )}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile panel (<1180px) */}
        {mobileOpen && (
          <div
            id="nav-mobile"
            className="absolute top-full right-[clamp(12px,3vw,32px)] left-[clamp(12px,3vw,32px)] flex max-h-[calc(100vh-100px)] flex-col overflow-auto rounded-card border border-mist bg-paper p-2.5 shadow-menu min-[1180px]:hidden"
          >
            <MobileLink href="/about" onNavigate={closeAll}>
              {nav.about.label}
            </MobileLink>
            <div className="flex flex-col gap-1.5 border-b border-mist px-4 pt-2 pb-4">
              <Link
                href={nav.programs.href}
                className="py-2 font-display text-[22px] font-semibold text-ink"
              >
                {nav.programs.label}
              </Link>
              {menuCats.map((cat) => (
                <Link
                  key={cat.slug}
                  href={cat.href}
                  onClick={closeAll}
                  className="flex justify-between rounded-[12px] bg-mist px-3.5 py-3 text-[15px] font-semibold text-ink"
                >
                  {cat.label}
                  <span className="text-rose">→</span>
                </Link>
              ))}
            </div>
            {nav.links.map((link) => (
              <MobileLink key={link.key} href={link.href} onNavigate={closeAll}>
                {link.label}
              </MobileLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

function MobileLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="rounded-field p-4 font-display text-[22px] font-semibold text-ink hover:bg-mist"
    >
      {children}
    </Link>
  );
}
