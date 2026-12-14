import { ButtonLink, Browser, Rows, SectionHead } from "@/components/site/ui";
import { APP_URL, media } from "@/lib/site";
import { ContactSection, PageHero, PartnerSwitch } from "./shared";

const rows = [
  { title: "Адаптация по ролям", text: "Новый администратор проходит свой путь: стандарты, практика, экзамен. Наставник не объясняет одно и то же каждому новичку." },
  { title: "Ваши стандарты", text: "Загружаете регламент: как встречать гостей, принимать жалобу, передавать смену. Получаете урок и вопросы по нему." },
  { title: "Готовность к смене", text: "Руководитель видит, что сотрудник прошёл и где ошибся, и сам решает, когда допускать его к самостоятельной работе." },
  { title: "Повторяющиеся ошибки", text: "Видно, в каком стандарте ошибаются и кто именно. Можно назначить повтор урока или практики." },
  { title: "Найм", text: "Кандидаты с подтверждёнными навыками — через Работу, когда она откроется в вашем городе." },
];

const pilot = [
  { step: "Разговор", text: "Какая роль, какие стандарты, что мешает сейчас." },
  { step: "Стандарты", text: "Из одного–трёх ваших регламентов делаем курс и проверку." },
  { step: "Запуск", text: "Сотрудники учатся, руководитель видит прогресс." },
  { step: "Итог", text: "Сравниваем с тем, что договорились измерить." },
];

const EmployersPage = () => (
  <main>
    <PageHero
      audience="partner"
      audienceLabel="Партнёрам · Отелям и ресторанам"
      title="Быстрее вводите новичков в работу"
      lead="Обучение по ролям, ваши регламенты в виде курса и проверка готовности к смене. Системы, в которых отель уже работает, менять не нужно."
      actions={
        <>
          <ButtonLink to="#contact" arrow>
            Обсудить пилот
          </ButtonLink>
          <ButtonLink to={APP_URL} variant="soft">
            Посмотреть Академию
          </ButtonLink>
        </>
      }
      media={<Browser src={media.desktop.practice} alt="Практика сотрудника: диалог с гостем и карточка брони" className="w-full" />}
    />

    <section className="band bg-white">
      <div className="wrap">
        <SectionHead title="Что получает отель или ресторан" />
        <Rows className="mt-12" items={rows} />
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <SectionHead
          title="Начинаем с пилота"
          lead="Одна роль, один–три стандарта и понятный срок. До старта договариваемся, что именно измеряем. Результат в цифрах заранее не обещаем: его покажет пилот."
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilot.map((p, i) => (
            <li key={p.step} className="rounded-[28px] bg-white p-7">
              <p className="text-[15px] text-mute">Шаг {i + 1}</p>
              <p className="mt-6 font-display text-2xl font-semibold tracking-title">{p.step}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <PartnerSwitch current="employer" />

    <ContactSection intent="employer" title="Обсудим пилот" lead="Расскажите о вашем отеле или ресторане. Ответим в течение рабочего дня." />
  </main>
);

export default EmployersPage;
