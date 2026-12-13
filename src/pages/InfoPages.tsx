import { Link } from "react-router-dom";
import { mailtoHref, SALES_EMAIL } from "@/lib/lead";
import { APP_URL } from "@/lib/site";

export const PrivacyPage = () => (
  <main className="pb-24 pt-32 md:pt-40">
    <article className="wrap max-w-3xl">
      <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">Политика конфиденциальности</h1>
      <p className="mt-4 text-[15px] text-mute">Редакция от 13 декабря 2026 года</p>
      <div className="mt-12 space-y-10 text-[17px] leading-relaxed text-ink/85 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-title [&_h2]:text-ink [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        <section>
          <h2>О чём этот документ</h2>
          <p className="mt-3">
            Документ описывает, как Guestra обрабатывает данные, которые вы оставляете на сайте guestra.org: в заявках компаний и учебных заведений.
          </p>
        </section>
        <section>
          <h2>Какие данные мы получаем</h2>
          <ul>
            <li>имя, почта и название организации;</li>
            <li>телефон, роль и комментарий, если вы их указали;</li>
            <li>адрес страницы, с которой отправлена заявка, и метки рекламной кампании, если вы пришли по ссылке с ними;</li>
            <li>техническая информация о запросе: страна по IP-адресу и время отправки.</li>
          </ul>
        </section>
        <section>
          <h2>Зачем</h2>
          <p className="mt-3">Чтобы ответить на заявку и обсудить пилот или партнёрство. Мы не продаём данные и не передаём их третьим лицам для рекламы.</p>
        </section>
        <section>
          <h2>Как данные хранятся и передаются</h2>
          <p className="mt-3">
            Заявка передаётся по защищённому соединению и приходит письмом на {SALES_EMAIL}. Доступ к ней есть у сотрудников, которые отвечают на обращения.
            Для доставки писем используется почтовая инфраструктура хостинг-провайдера сайта.
          </p>
        </section>
        <section>
          <h2>Сколько храним</h2>
          <p className="mt-3">Столько, сколько нужно для переписки и договора. Если сотрудничество не началось, по вашему запросу удалим данные.</p>
        </section>
        <section>
          <h2>Ваши права</h2>
          <p className="mt-3">
            Вы можете узнать, какие ваши данные у нас есть, исправить их или попросить удалить. Напишите на{" "}
            <a href={mailtoHref("Персональные данные")} className="font-semibold underline underline-offset-2">
              {SALES_EMAIL}
            </a>
            , ответим письменно.
          </p>
        </section>
        <section>
          <h2>Cookie и аналитика</h2>
          <p className="mt-3">Сайт использует только технически необходимые механизмы и обезличенную статистику посещений хостинг-провайдера, без рекламных cookie.</p>
        </section>
        <section>
          <h2>Данные в Академии</h2>
          <p className="mt-3">
            Этот документ касается сайта. Учёба, профиль и навыки хранятся в{" "}
            <a href={APP_URL} className="font-semibold underline underline-offset-2">
              приложении Академии
            </a>
            . Имя и контакты кандидата не видны компаниям, пока он сам их не откроет.
          </p>
        </section>
        <p>
          <Link to="/" className="font-semibold underline underline-offset-2">
            На главную
          </Link>
        </p>
      </div>
    </article>
  </main>
);
