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
      <h1 className="display max-w-[12ch] text-[clamp(2.9rem,7.6vw,6.5rem)] xl:text-[clamp(4rem,5.3vw,5.75rem)]">От первого урока до первой смены</h1>
      <p className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-mute">
        Guestra учит работе в отелях и ресторанах на ситуациях из настоящей смены, проверяет навык экзаменом и показывает его работодателям.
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
      <SectionHead title="Учитесь в Академии. Работу найдёт ваш профиль." />
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-[36px] bg-white">
          <div className="p-8 sm:p-10">
            <p className="tag tag-ice">Открыта</p>
            <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-title">Академия: учёба, похожая на смену</h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">
              Короткий урок, затем гость пишет вам сам. Вы отвечаете своими словами, а разбор показывает, что получилось и что поправить.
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
            <h3 className="mt-5 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-title">Работа: отель видит, что вы умеете</h3>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-mute">
              В профиле — подтверждённые навыки. Имя скрыто, пока вы сами не решите его открыть. Разговор начинается, когда интерес взаимный.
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
  { icon: MessagesSquare, title: "Играет гостя в практике", text: "Недовольного, торопливого, с ребёнком. Отвечает на ваши слова, а не по сценарию из трёх кнопок." },
  { icon: BookOpenCheck, title: "Подбирает следующий урок", text: "По вашим ошибкам в практике и на экзамене, а не по общему списку." },
  { icon: ShieldCheck, title: "Отвечает по стандартам отеля", text: "Сотрудник спрашивает, как поступить, — ответ берётся только из утверждённых документов его отеля." },
  { icon: UserCheck, title: "Не решает, кого нанять", text: "Навыки оцениваются по открытым критериям. Решение о найме принимает работодатель." },
];

const AISection = () => (
  <section className="band">
    <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <SectionHead title="AI подсказывает. Решают люди." lead="Технологии делают учёбу точнее и быстрее. Но навык подтверждает проверка, а работу предлагает человек." />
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
      <p className="mt-4 text-[15px] text-mute">Практика на компьютере: диалог с гостем и карточка брони, как на стойке.</p>
    </div>
  </section>
);

const audiences = [
  { title: "Студентам", text: "Поймите профессию до первой смены и приходите на собеседование с подтверждёнными навыками.", href: "/academy" },
  { title: "Тем, кто уже работает", text: "Подтвердите то, что умеете, и идите на следующую должность.", href: "/talent" },
  { title: "Компаниям", text: "Новичок раньше готов к самостоятельной смене, а стандарты одинаковы в каждой смене.", href: "/employers" },
  { title: "Колледжам и вузам", text: "Практика на рабочих ситуациях и выход на работодателей для ваших студентов.", href: "/education" },
];

const Audiences = () => (
  <section className="band bg-white">
    <div className="wrap">
      <SectionHead title="Для кого Guestra" />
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
            <strong className="font-semibold text-ink">Сертификат Guestra</strong> подтверждает пройденную программу. Это не государственный диплом, и мы пишем об этом прямо.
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
        <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-title">Отель запоминают по людям на смене</h2>
        <p className="mt-5 text-[18px] leading-relaxed text-ink/80">
          Мы хотим, чтобы эти люди учились быстрее, а их рост было видно — им самим и тем, кто их нанимает.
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
        <SectionHead title="Каждый шаг остаётся в профиле" lead="Пять шагов от первого урока до предложения работы. Всё, что вы сделали, видно в одном месте." />
        <div className="mt-16 lg:mt-4">
          <PathSteps />
        </div>
      </div>
    </section>
    <section className="band bg-night text-white">
      <div className="wrap">
        <SectionHead title="Гость пишет. Отвечаете вы." lead={<span className="text-night-mute">Так устроена практика в Академии. Выберите ответ и посмотрите разбор.</span>} />
        <div className="mt-12">
          <PracticeDemo />
        </div>
        <p className="mt-6 text-[14px] text-night-mute">Пример сценария. В Академии вы пишете ответ своими словами.</p>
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
