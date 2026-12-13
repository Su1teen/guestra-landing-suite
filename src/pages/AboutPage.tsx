import { Glass } from "@/components/glass/Glass";
import { CONTACT_EMAIL, highPriority, media } from "@/lib/site";
import { FinalCTA } from "./shared";

const principles = [
  { title: "Проверенное вместо заявленного", text: "Навык появляется в профиле после экзамена или оценки наставника. Баллы за активность квалификацией не считаем." },
  { title: "Приватность по умолчанию", text: "Компании не видят имени и контактов кандидата, пока он сам их не откроет — и только одной компании." },
  { title: "AI помогает, решают люди", text: "AI помогает учиться и отвечает по стандартам отеля. Решения о допуске к смене и найме принимают люди." },
  { title: "Честный статус", text: "Если функция ещё в разработке, так и пишем. Цифр, которых у нас нет, не показываем." },
];

const AboutPage = () => (
  <main>
    <section className="relative isolate flex min-h-[640px] items-end overflow-hidden [height:86svh] [max-height:860px]">
      <img src={media.welcome} alt="Команда ресторана готовит зал, за окнами горы" className="absolute inset-0 -z-10 h-full w-full object-cover" {...highPriority} />
      <div className="wrap pb-[clamp(2rem,6vh,4.5rem)]">
        <Glass className="max-w-2xl rounded-[36px] p-8 sm:p-12" refraction={{ bezel: 30, scale: 48, blur: 10 }}>
          <h1 className="display text-[clamp(2.5rem,5.4vw,4.5rem)]">Зачем мы делаем Guestra</h1>
          <p className="mt-6 text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-ink/80">
            Гость запоминает не интерьер, а то, как с ним поговорил администратор. Мы хотим, чтобы таких людей было больше, а их навыки были видны — им самим и тем, кто их нанимает.
          </p>
        </Glass>
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <h2 className="title max-w-3xl">Как мы работаем</h2>
        <ul className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {principles.map((p) => (
            <li key={p.title} className="border-t border-black/10 pt-6">
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-title">{p.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-mute">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="band bg-white">
      <div className="wrap grid gap-6 lg:grid-cols-2 lg:items-end">
        <h2 className="title">Напишите нам</h2>
        <div className="text-[18px] leading-relaxed text-mute lg:justify-self-end lg:text-right">
          <p>Вопросы, партнёрство, пресса:</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-semibold tracking-title text-ink underline-offset-4 hover:underline">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>

    <FinalCTA />
  </main>
);

export default AboutPage;
