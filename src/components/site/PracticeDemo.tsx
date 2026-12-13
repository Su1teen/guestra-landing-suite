import { useState } from "react";
import { cn } from "@/lib/utils";

interface Option {
  text: string;
  verdict: string;
  why: string;
  best?: boolean;
}

const options: Option[] = [
  {
    text: "Извините, уборка задерживается. Подождите, пожалуйста, в лобби.",
    verdict: "Гость не знает, сколько ждать",
    why: "Извинение есть, но нет срока и нет того, что вы сделаете прямо сейчас. Уставшая семья слышит «подождите» как «это ваша проблема».",
  },
  {
    text: "Простите, это наша ошибка. Номер будет готов через 15 минут, я проверю сам. Пока предлагаю чай в лобби и детский уголок, багаж поднимем за вас.",
    verdict: "Сильный ответ",
    why: "Вы признали ошибку, назвали срок, взяли контроль на себя и подумали о ребёнке. Задержка гостю по-прежнему неприятна, но вам он доверяет.",
    best: true,
  },
  {
    text: "Заезд гарантирован с 14:00, но иногда бывают задержки. Номер скоро будет.",
    verdict: "Звучит как оправдание",
    why: "Гость слышит, что виноваты обстоятельства. «Скоро» — не срок. Начните с извинения и конкретного времени.",
  },
];

/** Мини-тренажёр: сообщение гостя, три ответа, разбор. В Академии ответ пишут своими словами. */
export const PracticeDemo = () => {
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked === null ? null : options[picked];

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">
      <div className="rounded-[32px] bg-night-2 p-5 sm:p-7">
        <p className="text-sm text-night-mute">Telegram · 18:40 · гость из номера 214</p>
        <p className="mt-3 max-w-[92%] rounded-[22px] rounded-bl-md bg-[#2C2C2E] px-5 py-4 text-[17px] leading-relaxed text-white">
          Добрый вечер. Мы приехали, а номер ещё не готов, хотя заезд с 14:00. С нами ребёнок, все устали.
        </p>
        <p className="mt-7 text-sm text-night-mute" id="practice-choices">
          Ваш ответ
        </p>
        <div className="mt-3 grid gap-2.5" role="group" aria-labelledby="practice-choices">
          {options.map((o, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-[20px] border-[1.5px] px-5 py-4 text-left text-[16px] leading-relaxed text-white transition",
                picked === i ? "border-ice bg-[#1F2A31]" : "border-transparent bg-night-3 hover:bg-[#28282C]",
              )}
            >
              {o.text}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-[32px] bg-night-2 p-6 sm:p-8 lg:sticky lg:top-28" aria-live="polite">
        {current ? (
          <>
            <p className={cn("font-display text-[26px] font-semibold leading-tight tracking-title sm:text-3xl", current.best ? "text-ice" : "text-white")}>{current.verdict}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-night-mute">{current.why}</p>
            {!current.best && <p className="mt-6 text-[15px] text-white/70">Попробуйте другой ответ.</p>}
          </>
        ) : (
          <>
            <p className="font-display text-[26px] font-semibold leading-tight tracking-title text-white sm:text-3xl">Разбор появится здесь</p>
            <p className="mt-4 text-[17px] leading-relaxed text-night-mute">Ошибаться можно. В практике нет красных крестов: только разбор и ещё одна попытка.</p>
          </>
        )}
      </div>
    </div>
  );
};
