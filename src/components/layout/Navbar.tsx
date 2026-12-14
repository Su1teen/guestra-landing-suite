import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_URL, CONTACT_EMAIL, mainNav } from "@/lib/site";
import { useLiquidGlass } from "@/components/glass/liquidGlass";
import { Logo } from "@/components/site/ui";

/** Плавающая стеклянная капсула, как таб-бар в iOS. В Chromium — с преломлением по краю. */
export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useLiquidGlass(bar, { bezel: 20, scale: 34, blur: 3 });
  useLiquidGlass(panel, { bezel: 24, scale: 30, blur: 6, enabled: open });

  useEffect(() => setOpen(false), [pathname]);

  /** Кнопка справа подстраивается под раздел: партнёрам не предлагаем «Начать учиться». */
  const partnerSection = /^\/(partners|employers|education)/.test(pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:pt-4">
      <div ref={bar} className="glass pointer-events-auto mx-auto flex h-[58px] max-w-[940px] items-center gap-1 rounded-full pl-5 pr-2">
        <Link to="/" className="mr-auto rounded-full" aria-label="Guestra — на главную">
          <Logo />
        </Link>
        <nav aria-label="Основная навигация" className="hidden items-center lg:flex">
          {mainNav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => cn("rounded-full px-3.5 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-black/[0.05] hover:text-ink", isActive && "bg-black/[0.06] text-ink")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <a href={partnerSection ? `mailto:${CONTACT_EMAIL}` : APP_URL} className="btn btn-dark ml-2 h-[42px] px-5 text-[15px]">
          {partnerSection ? "Написать нам" : "Начать учиться"}
        </a>
        <button
          ref={toggle}
          type="button"
          className="ml-1 flex h-[42px] w-[42px] items-center justify-center rounded-full text-ink hover:bg-black/[0.05] lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div ref={panel} id="mobile-menu" className="glass pointer-events-auto mx-auto mt-2 max-w-[940px] rounded-[28px] p-2 lg:hidden">
          <nav aria-label="Меню" className="grid">
            {[{ label: "Главная", href: "/" }, ...mainNav].map((item) => (
              <NavLink key={item.href} to={item.href} end className={({ isActive }) => cn("rounded-2xl px-4 py-3.5 text-[17px] font-medium", isActive ? "bg-black/[0.06]" : "hover:bg-black/[0.04]")}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
