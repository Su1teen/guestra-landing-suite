import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { media } from "@/lib/site";
import { Phone, SoonTag } from "./ui";

const steps = [
  {
    name: "Урок",
    text: "Видео или короткая статья по стандарту сервиса: как встретить гостя, принять жалобу, подготовить зал, передать смену.",
    img: media.phone.lesson,
    alt: "Урок «Подготовка ресторана и встреча гостей» в приложении Guestra Academy",
  },
  {
    name: "Практика",
    text: "Гость пишет вам сам. Вы отвечаете своими словами, разговор идёт дальше, а в конце — разбор по критериям.",
    img: media.phone.simReply,
    alt: "Учебный диалог: гостья доплатила за вид на озеро, а видит парковку",
  },
  {
    name: "Экзамен",
    text: "Вопросы по программе и диалог с гостем без подсказок. Проходной балл и правила видны до начала.",
    img: media.phone.exam,
    alt: "Вопрос экзамена: с чего начать работу с жалобой гостя",
  },
  {
    name: "Навык в профиле",
    text: "Сданный экзамен превращается в подтверждённый навык. То, что ещё изучаете, отмечено отдельно.",
    img: media.phone.profile,
    alt: "Профиль учащегося с подтверждёнными навыками",
  },
  {
    name: "Предложение работы",
    text: "Отель отметил вас, вы — отель. Совпало — открывается чат. Имя вы открываете сами, когда решите.",
    img: media.phone.match,
    alt: "Момент взаимного интереса между кандидатом и отелем",
    soon: true,
  },
];

/** Путь учащегося: шаги слева, экран приложения справа меняется при прокрутке. */
export const PathSteps = () => {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      <ol className="grid gap-16 lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.name} ref={(el) => (refs.current[i] = el)} data-step={i} className="lg:flex lg:min-h-[62vh] lg:items-center">
            <div className={cn("transition-opacity duration-300 lg:max-w-md", active === i ? "lg:opacity-100" : "lg:opacity-35")}>
              <p className="flex items-center gap-3 text-[15px] text-mute">
                <span className={cn("h-2.5 w-2.5 rounded-full transition-colors", active === i ? "bg-ice" : "bg-black/15")} aria-hidden />
                Шаг {i + 1} из {steps.length}
                {s.soon && <SoonTag />}
              </p>
              <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-none tracking-title">{s.name}</h3>
              <p className="mt-5 text-[18px] leading-relaxed text-mute">{s.text}</p>
              <Phone src={s.img} alt={s.alt} className="mx-auto mt-10 w-[min(100%,280px)] lg:hidden" />
            </div>
          </li>
        ))}
      </ol>
      <div className="relative hidden lg:block">
        <div className="sticky top-[12vh] flex h-[76vh] items-center justify-center">
          <div className="relative w-[300px]">
            <Phone src={steps[0].img} alt="" className="invisible" />
            {steps.map((s, i) => (
              <Phone key={s.name} src={s.img} alt={active === i ? s.alt : ""} className={cn("absolute inset-0 transition-all duration-500 ease-out", active === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
