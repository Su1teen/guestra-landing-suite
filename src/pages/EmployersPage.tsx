import { ButtonLink, Browser, Rows, SectionHead } from "@/components/site/ui";
import { APP_URL, media } from "@/lib/site";
import { ContactSection, PageHero } from "./shared";

const rows = [
  { title: "Адаптация по ролям", text: "Новый администратор проходит свой путь: стандарты, практика, экзамен. Наставник не объясняет одно и то же каждому новичку." },
  { title: "Ваши стандарты", text: "Загружаете регламент: как встречать гостей, принимать жалобу, передавать смену. Получаете урок и вопросы по нему." },
  { title: "Готовность к смене", text: "Руководитель видит, что сотрудник прошёл и где ошибся, и сам решает, когда допускать его к самостоятельной работе." },
  { title: "Повторяющиеся ошибки", text: "Видно, в каком стандарте ошибаются и кто именно. Можно назначить повтор урока или практики." },
  { title: "Найм", text: "Кандидаты с подтверждёнными навыками — через Работу, когда она откроется в вашем городе." },
];

const pilot = [
  { step: "Разговор", text: "Какая роль, какие стандарты, что мешает сейчас." },
  { step: "Стандарты", text: "Один–три ваших регламента превращаем в курс и проверку." },
  { step: "Запуск", text: "Сотрудники учатся, руководитель видит прогресс." },
  { step: "Итог", text: "Сравниваем с тем, что договорились измерить." },
];

const EmployersPage = () => (
  <main>
    <PageHero
      title="Новичок готов к смене раньше"
      lead="Адаптация по ролям, ваши стандарты в виде курса и проверка готовности. Без замены систем, с которыми уже работает отель."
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
          lead="Одна роль, один–три стандарта и понятный срок. До старта договариваемся, что измеряем. Эффект в цифрах заранее не обещаем: его покажет пилот."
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

    <ContactSection intent="employer" title="Обсудим пилот" lead="Расскажите о вашем отеле или ресторане. Ответим в течение рабочего дня." />
  </main>
);

export default EmployersPage;
