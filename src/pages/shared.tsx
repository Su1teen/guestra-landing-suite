import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { LeadForm } from "@/components/site/LeadForm";
import { AudienceTag, StartLearning } from "@/components/site/ui";
import { cn } from "@/lib/utils";
import { audiences, type AudienceId } from "@/lib/site";

/** Первый экран внутренней страницы: текст слева, экраны приложения справа. */
export const PageHero = ({ title, lead, actions, media, tag, audience, audienceLabel, audienceTo }: { title: ReactNode; lead: ReactNode; actions?: ReactNode; media: ReactNode; tag?: ReactNode; audience?: AudienceId; audienceLabel?: ReactNode; audienceTo?: string }) => (
  <section className="overflow-hidden pb-[clamp(3rem,8vw,7rem)] pt-[clamp(7.5rem,14vw,11rem)]">
    <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10">
      <div>
        {(audience || tag) && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {audience && (
              <AudienceTag id={audience} to={audienceTo}>
                {audienceLabel}
              </AudienceTag>
            )}
            {tag}
          </div>
        )}
        <h1 className="display text-[clamp(2.75rem,6.4vw,5.5rem)]">{title}</h1>
        <p className="lead mt-6 max-w-xl">{lead}</p>
        {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
      </div>
      <div className="relative flex justify-center">{media}</div>
    </div>
  </section>
);

/** Две трубки внахлёст: главная впереди, вторая отступает назад. */
export const PhonePair = ({ front, back }: { front: ReactNode; back: ReactNode }) => (
  <div className="relative flex w-full max-w-[520px] justify-center pb-10 sm:justify-end">
    <div className="absolute left-0 top-10 hidden w-[260px] -rotate-[4deg] opacity-95 sm:block">{back}</div>
    <div className="relative z-10 w-[min(100%,300px)] sm:mr-4">{front}</div>
  </div>
);

/** Переключатель путей внизу страницы: если попали не туда, отсюда можно перейти к своему разделу. */
export const AudienceSwitch = ({ current, className }: { current?: AudienceId; className?: string }) => (
  <nav aria-label="Выбрать свой раздел" className={cn("grid gap-3 sm:grid-cols-3", className)}>
    {(Object.keys(audiences) as AudienceId[]).map((id) => {
      const a = audiences[id];
      const here = id === current;
      return (
        <Link
          key={id}
          to={a.href}
          aria-current={here ? "page" : undefined}
          className={cn("group flex items-center gap-3 rounded-[22px] px-5 py-4 text-[16px] font-semibold transition", here ? "bg-ink text-white" : "bg-white hover:bg-white/70")}
        >
          <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", here ? "bg-white" : a.dot)} aria-hidden />
          {a.label}
        </Link>
      );
    })}
  </nav>
);

/** Финал страницы: действие для своей аудитории и переключатель на остальные пути. */
export const FinalCTA = ({
  current,
  title = "Начните с первого урока",
  lead = "Академия открывается в браузере на телефоне и на компьютере. Ничего устанавливать не нужно.",
  actions = <StartLearning />,
}: {
  current?: AudienceId;
  title?: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
}) => (
  <section className="band">
    <div className="wrap flex flex-col items-center text-center">
      <span className="orb h-16 w-16" aria-hidden />
      <h2 className="display mt-8 max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)]">{title}</h2>
      <p className="lead mt-6 max-w-xl">{lead}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">{actions}</div>
      <div className="mt-16 w-full max-w-3xl">
        <p className="mb-4 text-[15px] text-mute">Пришли с другой целью?</p>
        <AudienceSwitch current={current} />
      </div>
    </div>
  </section>
);

export const ContactSection = ({ intent, title, lead }: { intent: "employer" | "education"; title: ReactNode; lead: ReactNode }) => (
  <section id="contact" className="band bg-white">
    <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        <h2 className="title">{title}</h2>
        <p className="lead mt-5">{lead}</p>
      </div>
      <LeadForm intent={intent} />
    </div>
  </section>
);

/** Внутри раздела «Партнёрам»: переход между страницей для компаний и для учебных заведений. */
export const PartnerSwitch = ({ current }: { current: "employer" | "education" }) => (
  <section className="pb-4">
    <div className="wrap">
      <p className="text-[15px] text-mute">{current === "employer" ? "Вы колледж или вуз?" : "Вы отель или ресторан?"}</p>
      <Link to={current === "employer" ? "/education" : "/employers"} className="mt-1 inline-block text-[19px] font-semibold underline-offset-4 hover:underline">
        {current === "employer" ? "Страница для колледжей и вузов" : "Страница для отелей и ресторанов"}
      </Link>
    </div>
  </section>
);
