import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_URL, audiences, type AudienceId } from "@/lib/site";

export const Logo = ({ className, light }: { className?: string; light?: boolean }) => (
  <span className={cn("flex items-center gap-2", className)}>
    <span className="orb h-[18px] w-[18px] shrink-0" aria-hidden />
    <span className={cn("font-display text-[19px] font-semibold tracking-title", light ? "text-white" : "text-ink")}>Guestra</span>
  </span>
);

type Variant = "dark" | "light" | "soft" | "glass";

const variantClass: Record<Variant, string> = {
  dark: "btn-dark",
  light: "btn-light",
  soft: "btn-soft",
  glass: "glass text-ink hover:bg-white/60",
};

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}

/** Кнопка-ссылка. Внешние адреса (приложение Академии) открываются обычной ссылкой, внутренние — через роутер. */
export const ButtonLink = ({ to, children, variant = "dark", className, arrow }: ButtonLinkProps) => {
  const cls = cn("btn", variantClass[variant], className);
  const icon = arrow ? <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden /> : null;
  if (/^https?:/.test(to)) {
    return (
      <a href={to} className={cls}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children}
      {icon}
    </Link>
  );
};

export const StartLearning = ({ variant = "dark", className, children = "Начать учиться" }: { variant?: Variant; className?: string; children?: ReactNode }) => (
  <ButtonLink to={APP_URL} variant={variant} className={className} arrow>
    {children}
  </ButtonLink>
);

export const TextLink = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={cn("group inline-flex items-center gap-1 font-semibold text-ink", className)}>
    {children}
    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
  </Link>
);

export const SoonTag = ({ className }: { className?: string }) => <span className={cn("tag", className)}>В разработке</span>;

/** Экран приложения в рамке телефона. Скриншоты — светлая тема, 390 px, без таб-бара. */
export const Phone = ({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) => (
  <figure className={cn("relative w-[min(100%,300px)] shrink-0 rounded-[46px] bg-[#0B0B0C] p-[9px] shadow-[0_40px_80px_-30px_rgba(15,25,40,0.45),0_0_0_1px_rgba(255,255,255,0.08)_inset]", className)}>
    <div className="relative overflow-hidden rounded-[37px] bg-canvas">
      <img src={src} alt={alt} width={390} height={760} className="block h-auto w-full" loading={priority ? "eager" : "lazy"} decoding="async" />
      <span className="absolute left-1/2 top-[9px] h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#0B0B0C]" aria-hidden />
    </div>
  </figure>
);

/** Экран приложения на компьютере. */
export const Browser = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <figure className={cn("overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-40px_rgba(15,25,40,0.35),0_0_0_1px_rgba(0,0,0,0.06)]", className)}>
    <div className="flex h-9 items-center gap-1.5 border-b border-black/[0.06] px-4" aria-hidden>
      <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
      <span className="mx-auto rounded-md bg-black/[0.04] px-10 py-0.5 text-[11px] text-mute">Guestra Academy</span>
    </div>
    <img src={src} alt={alt} width={1440} height={900} className="block h-auto w-full" loading="lazy" decoding="async" />
  </figure>
);

export const SectionHead = ({ title, lead, className, children }: { title: ReactNode; lead?: ReactNode; className?: string; children?: ReactNode }) => (
  <div className={cn("max-w-3xl", className)}>
    <h2 className="title">{title}</h2>
    {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
    {children}
  </div>
);

/** Строки «заголовок — пояснение» вместо карточек. */
export const Rows = ({ items, className }: { items: { title: ReactNode; text: ReactNode }[]; className?: string }) => (
  <dl className={cn("border-t border-black/10", className)}>
    {items.map((item, i) => (
      <div key={i} className="grid gap-2 border-b border-black/10 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-8">
        <dt className="font-display text-[21px] font-semibold tracking-title md:text-2xl">{item.title}</dt>
        <dd className="text-[17px] leading-relaxed text-mute">{item.text}</dd>
      </div>
    ))}
  </dl>
);

/** Метка над заголовком: для кого эта страница. Ведёт в начало своего раздела. */
export const AudienceTag = ({ id, children, to }: { id: AudienceId; children?: ReactNode; to?: string }) => {
  const a = audiences[id];
  return (
    <Link to={to ?? a.href} className="tag gap-2 bg-white text-ink hover:bg-white/70">
      <span className={cn("h-2 w-2 rounded-full", a.dot)} aria-hidden />
      {children ?? a.short}
    </Link>
  );
};
