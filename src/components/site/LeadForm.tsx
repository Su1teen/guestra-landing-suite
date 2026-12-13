import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { mailtoHref, SALES_EMAIL, submitLead, type LeadIntent } from "@/lib/lead";

type State = "idle" | "sending" | "sent" | "error";

interface LeadFormProps {
  intent: Extract<LeadIntent, "employer" | "education">;
  className?: string;
}

const copy = {
  employer: {
    company: "Отель, ресторан или сеть",
    companyHint: "Название и город",
    roles: ["Собственник или управляющий", "HR", "Руководитель службы", "Другое"],
    message: "Например: адаптация администраторов, свои стандарты, подбор сотрудников",
    submit: "Обсудить пилот",
  },
  education: {
    company: "Учебное заведение",
    companyHint: "Название и город",
    roles: ["Руководство", "Преподаватель", "Центр карьеры", "Другое"],
    message: "Например: практический модуль для группы, связь с работодателями",
    submit: "Стать партнёром",
  },
} as const;

/** Заявка компании или учебного заведения. Уходит на /api/lead; при ошибке показывает почту. */
export const LeadForm = ({ intent, className }: LeadFormProps) => {
  const [state, setState] = useState<State>("idle");
  const openedAt = useRef(Date.now());
  const c = copy[intent];

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setState("sending");
    try {
      await submitLead({
        intent,
        name: value("name"),
        email: value("email"),
        phone: value("phone") || undefined,
        company: value("company"),
        role: value("role") || undefined,
        message: value("message") || undefined,
        website: value("website") || undefined,
        elapsedMs: Date.now() - openedAt.current,
      });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className={cn("flex flex-col items-start py-6", className)} role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ice text-black">
          <Check className="h-5 w-5" strokeWidth={2.6} />
        </span>
        <p className="mt-5 font-display text-2xl font-semibold tracking-title">Заявка отправлена</p>
        <p className="mt-2 max-w-sm text-mute">Ответим в течение рабочего дня с адреса {SALES_EMAIL}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("grid gap-3", className)} aria-label={intent === "employer" ? "Заявка компании" : "Заявка учебного заведения"}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Имя</span>
          <input required name="name" autoComplete="name" placeholder="Как к вам обращаться" className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Почта</span>
          <input required name="email" type="email" autoComplete="email" placeholder="name@company.kz" className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">{c.company}</span>
          <input required name="company" autoComplete="organization" placeholder={c.companyHint} className="field" />
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">
            Телефон <span className="font-normal text-mute">· по желанию</span>
          </span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+7" className="field" />
        </label>
      </div>
      <fieldset className="mt-1">
        <legend className="text-sm font-medium">Ваша роль</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {c.roles.map((role) => (
            <label key={role} className="cursor-pointer">
              <input type="radio" name="role" value={role} className="peer sr-only" />
              <span className="inline-flex h-10 items-center rounded-full bg-black/[0.05] px-4 text-[15px] transition peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ice">{role}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-1 grid gap-1.5">
        <span className="text-sm font-medium">
          Что хотите обсудить <span className="font-normal text-mute">· по желанию</span>
        </span>
        <textarea name="message" rows={3} placeholder={c.message} className="field h-auto resize-none py-3" />
      </label>
      <div className="hidden" aria-hidden>
        <label>
          Сайт
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state === "error" && (
        <p className="rounded-2xl bg-danger/[0.06] px-4 py-3 text-[15px]" role="alert">
          Не получилось отправить заявку. Попробуйте ещё раз или напишите на{" "}
          <a href={mailtoHref("Guestra: заявка")} className="font-semibold underline underline-offset-2">
            {SALES_EMAIL}
          </a>
          .
        </p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={state === "sending"} className="btn btn-dark disabled:opacity-60">
          {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-label="Отправляем" /> : <>{c.submit} <ArrowRight className="h-4 w-4" aria-hidden /></>}
        </button>
        <p className="max-w-xs text-[13px] leading-snug text-mute">
          Отправляя заявку, вы соглашаетесь с{" "}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
            политикой конфиденциальности
          </Link>
          .
        </p>
      </div>
    </form>
  );
};
