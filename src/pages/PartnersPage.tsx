import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Browser, Phone, SectionHead } from "@/components/site/ui";
import { CONTACT_EMAIL, media } from "@/lib/site";
import { PageHero } from "./shared";

const doors = [
  {
    to: "/employers",
    who: "Отелям и ресторанам",
    title: "Быстрее вводите новичков в работу",
    text: "Обучение по ролям, ваши регламенты в виде курса и проверка готовности к смене. Начинаем с пилота.",
    cta: "Для отелей и ресторанов",
    image: <Browser src={media.desktop.practice} alt="Практика сотрудника: диалог с гостем и карточка брони" className="w-full" />,
  },
  {
    to: "/education",
    who: "Колледжам и вузам",
    title: "Тренажёр для студентов гостиничного дела",
    text: "Ситуации с гостями, учебная система бронирования, экзамен и отчёт по навыкам студентов.",
    cta: "Для колледжей и вузов",
    image: (
      <div className="flex justify-center gap-4">
        <Phone src={media.phone.practice} alt="Раздел «Практика»: ситуации смены" className="w-[44%]" />
        <Phone src={media.phone.exam} alt="Вопрос экзамена" className="mt-10 w-[44%]" />
      </div>
    ),
  },
];

const PartnersPage = () => (
  <main>
    <PageHero
      audience="partner"
      audienceLabel="Для партнёров"
      title="Для тех, кто обучает и нанимает"
      lead="Guestra работает с отелями и ресторанами, которым нужны подготовленные сотрудники, и с учебными заведениями, которые готовят их. Выберите, кто вы."
      media={<Browser src={media.desktop.learning} alt="Раздел «Учёба»: курсы по направлениям" className="w-full" />}
    />

    <section className="band pt-0">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        {doors.map((d) => (
          <article key={d.to} className="flex flex-col overflow-hidden rounded-[36px] bg-white">
            <div className="p-8 sm:p-10">
              <p className="tag">{d.who}</p>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-title">{d.title}</h2>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">{d.text}</p>
              <Link to={d.to} className="btn btn-dark mt-7">
                {d.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-auto overflow-hidden bg-gradient-to-b from-white to-canvas px-8 pb-0 pt-4 sm:px-10">{d.image}</div>
          </article>
        ))}
      </div>
    </section>

    <section className="band bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
        <SectionHead title="Что одинаково для всех партнёров" />
        <ul className="grid gap-5 text-[18px] leading-relaxed text-mute">
          <li>Начинаем с небольшого пилота: одна роль или одна группа, понятный срок.</li>
          <li>Заранее договариваемся, что измеряем. Результат в цифрах не обещаем.</li>
          <li>Решения о допуске к смене, зачёте и найме остаются за вами.</li>
          <li>
            Не знаете, какая страница вам подходит? Напишите на{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ink underline-offset-4 hover:underline">
              {CONTACT_EMAIL}
            </a>
            .
          </li>
        </ul>
      </div>
    </section>
  </main>
);

export default PartnersPage;
