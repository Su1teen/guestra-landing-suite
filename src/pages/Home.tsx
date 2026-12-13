import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpenCheck, MessagesSquare, ShieldCheck, UserCheck } from "lucide-react";
import { LensImage } from "@/components/glass/LensImage";
import { Glass } from "@/components/glass/Glass";
import { PathSteps } from "@/components/site/PathSteps";
import { PracticeDemo } from "@/components/site/PracticeDemo";
import { Browser, ButtonLink, Phone, SectionHead, SoonTag, StartLearning, TextLink } from "@/components/site/ui";
import { media } from "@/lib/site";
import { FinalCTA } from "./shared";

const Hero = () => (
  <section className="relative isolate flex min-h-[680px] items-end overflow-hidden bg-canvas text-ink [height:100svh] [max-height:980px]">
    <LensImage
      src={media.hero}
      alt="Экраны Guestra Academy: курс, практика с гостем, экзамен, профиль и вакансии"
      focus={[1, 0.5]}
      anchor={[0.78, 0.4]}
      mobileAnchor={[0.7, 0.24]}
      wideFrom={1280}
    />
    <div
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(245,245,247,0)_18%,rgba(245,245,247,0.9)_52%,#F5F5F7_64%)] xl:bg-[linear-gradient(90deg,#F5F5F7_0%,#F5F5F7_46%,rgba(245,245,247,0.6)_52%,rgba(245,245,247,0)_58%)]"
      aria-hidden
    />
    <div className="wrap relative pb-[clamp(2.5rem,9vh,6rem)]">
      <h1 className="display max-w-[14ch] text-[clamp(2.7rem,7vw,6rem)] xl:text-[clamp(3.6rem,4.8vw,5.25rem)]">Научитесь работать в отеле до первой смены</h1>
      <p className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-mute">
        В Guestra Academy вы читаете короткий урок, потом отвечаете недовольному гостю в тренажёре и получаете разбор своих ответов. Сдали экзамен — навык появляется в профиле, который видят отели.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <StartLearning />
        <ButtonLink to="/employers" variant="soft">
          Я нанимаю
        </ButtonLink>
      </div>
    </div>
  </section>
);

const TwoParts = () => (
  <section className="band">
    <div className="wrap">
      <SectionHead title="Два сервиса: учиться и искать работу" />
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-[36px] bg-white">
          <div className="p-8 sm:p-10">
            <p className="tag tag-ice">Открыта</p>
            <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-title">Академия: уроки и тренажёр</h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">
              Урок по одному стандарту, потом переписка с «гостем». В конце разбор: что сработало, что нет и почему.
            </p>
            <TextLink to="/academy" className="mt-6">
              Об Академии
            </TextLink>
          </div>
          <div className="relative mt-auto flex h-[340px] justify-center overflow-hidden bg-gradient-to-b from-white to-ice-soft sm:h-[400px]">
            <Phone src={media.phone.learning} alt="Раздел «Учёба»: курс по работе с жалобами, пройдено 1 из 3" className="absolute top-2 w-[270px] sm:w-[300px]" />
          </div>
        </article>
        <article className="flex flex-col overflow-hidden rounded-[36px] bg-white">
          <div className="p-8 sm:p-10">
            <SoonTag />
            <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-title">Работа: вакансии после обучения</h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">
              Отель видит ваши подтверждённые навыки, но не имя и не контакты. Если вакансия интересна обоим, открывается чат.
            </p>
            <TextLink to="/talent" className="mt-6">
              О Работе
            </TextLink>
          </div>
          <div className="relative mt-auto flex h-[340px] justify-center overflow-hidden bg-gradient-to-b from-white to-[#F1ECE6] sm:h-[400px]">
            <Phone src={media.phone.deck} alt="Вакансия «Администратор Front Office» в колоде «Для тебя»" className="absolute top-2 w-[270px] sm:w-[300px]" />
          </div>
        </article>
      </div>
    </div>
  </section>
);

const ai = [
  { icon: MessagesSquare, title: "Играет гостя", text: "Недовольного, спешащего или с ребёнком. Отвечает на то, что вы написали, а не предлагает три готовые реплики." },
  { icon: BookOpenCheck, title: "Подбирает, что повторить", text: "Смотрит на ошибки в практике и на экзамене и предлагает урок именно по ним." },
  { icon: ShieldCheck, title: "Отвечает по регламенту отеля", text: "Сотрудник спрашивает, как поступить, и получает ответ из утверждённых документов своего отеля." },
  { icon: UserCheck, title: "Не принимает решений о найме", text: "Навыки оцениваются по заранее известным критериям. Нанимает или нет — человек." },
];

const AISection = () => (
  <section className="band">
    <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <SectionHead title="Что делает AI, а что нет" lead="AI в Академии помогает учиться. Допуск к смене и найм остаются за людьми." />
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {ai.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon className="h-6 w-6 text-ink" strokeWidth={1.75} aria-hidden />
            <h3 className="mt-4 text-[19px] font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-mute">{text}</p>
          </li>
        ))}
      </ul>
    </div>
    <div className="wrap mt-20">
      <Browser src={media.desktop.practice} alt="Практика на компьютере: диалог с гостьей и карточка брони с доступными номерами" />
      <p className="mt-4 text-[15px] text-mute">Практика на компьютере: переписка с гостем и карточка брони справа, как на стойке регистрации.</p>
    </div>
  </section>
);

const audiences = [
  { title: "Студентам", text: "Узнаете, как проходит смена, ещё до практики. На собеседование придёте с подтверждёнными навыками.", href: "/academy" },
  { title: "Тем, кто уже работает", text: "Подтвердите то, что умеете, и претендуйте на должность выше.", href: "/talent" },
  { title: "Компаниям", text: "Новичок быстрее выходит на самостоятельную смену, а стандарты у всех одинаковые.", href: "/employers" },
  { title: "Колледжам и вузам", text: "Студенты тренируются на рабочих ситуациях, а работодатели видят их результаты.", href: "/education" },
];

const Audiences = () => (
  <section className="band bg-white">
    <div className="wrap">
      <SectionHead title="Кому это нужно" />
      <ul className="mt-12 border-t border-black/10">
        {audiences.map((a) => (
          <li key={a.title} className="border-b border-black/10">
            <Link to={a.href} className="group grid items-baseline gap-2 py-7 transition-colors md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-10 md:py-9">
              <span className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold tracking-title">{a.title}</span>
              <span className="text-[17px] leading-relaxed text-mute">{a.text}</span>
              <ArrowUpRight className="hidden h-6 w-6 text-mute transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink md:block" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Trust = () => (
  <section className="band">
    <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <h2 className="title">Навык появляется в профиле только после проверки</h2>
        <ul className="mt-8 grid gap-5 text-[17px] leading-relaxed text-mute">
          <li>
            <strong className="font-semibold text-ink">Подтверждённый навык</strong> — после экзамена или оценки наставника, по критериям, которые видны заранее.
          </li>
          <li>
            <strong className="font-semibold text-ink">Баллы опыта</strong> показывают, сколько вы занимались. Квалификацией они не считаются.
          </li>
          <li>
            <strong className="font-semibold text-ink">Сертификат Guestra</strong> подтверждает пройденную программу. Это не государственный диплом.
          </li>
        </ul>
      </div>
      <Browser src={media.desktop.profile} alt="Профиль на компьютере: подтверждённые навыки, условия поиска работы и карьерный трек" />
    </div>
  </section>
);

const Mission = () => (
  <section className="relative isolate overflow-hidden">
    <img src={media.astana} alt="Ресторан с видом на Астану: команда готовит зал" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" decoding="async" />
    <div className="wrap flex min-h-[620px] items-center py-24 sm:min-h-[720px]">
      <Glass className="max-w-xl rounded-[36px] p-8 sm:p-12" refraction={{ bezel: 28, scale: 46, blur: 10 }}>
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-title">Зачем мы это делаем</h2>
        <p className="mt-5 text-[18px] leading-relaxed text-ink/80">
          Гость запоминает не интерьер, а то, как с ним поговорил администратор. Мы делаем Guestra, чтобы таких людей было больше и чтобы их навыки было видно.
        </p>
        <TextLink to="/about" className="mt-6">
          О Guestra
        </TextLink>
      </Glass>
    </div>
  </section>
);

const Home = () => (
  <main>
    <Hero />
    <TwoParts />
    <section className="band pt-0">
      <div className="wrap">
        <SectionHead title="Как это работает" lead="Пять шагов от урока до вакансии. Всё пройденное сохраняется в профиле." />
        <div className="mt-16 lg:mt-4">
          <PathSteps />
        </div>
      </div>
    </section>
    <section className="band bg-night text-white">
      <div className="wrap">
        <SectionHead title="Попробуйте ответить гостю" lead={<span className="text-night-mute">Так выглядит практика в Академии. Выберите ответ и посмотрите разбор.</span>} />
        <div className="mt-12">
          <PracticeDemo />
        </div>
        <p className="mt-6 text-[14px] text-night-mute">Это пример. В Академии вы пишете ответ сами.</p>
      </div>
    </section>
    <AISection />
    <Audiences />
    <Trust />
    <Mission />
    <FinalCTA />
  </main>
);

export default Home;
