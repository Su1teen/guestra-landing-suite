import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { LensImage } from "@/components/glass/LensImage";
import { Glass } from "@/components/glass/Glass";
import { ButtonLink, Phone, SectionHead, SoonTag, TextLink } from "@/components/site/ui";
import { audiences, media, type AudienceId } from "@/lib/site";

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
      <h1 className="display max-w-[14ch] text-[clamp(2.7rem,7vw,6rem)] xl:text-[clamp(3.6rem,4.8vw,5.25rem)]">Обучение и работа в гостеприимстве</h1>
      <p className="mt-6 max-w-[34rem] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-relaxed text-mute">Guestra помогает научиться работать в отеле или ресторане, найти работу и подготовить команду. Выберите, что нужно вам.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to={audiences.learn.href}>{audiences.learn.label}</ButtonLink>
        <ButtonLink to={audiences.work.href} variant="soft">
          {audiences.work.label}
        </ButtonLink>
        <ButtonLink to={audiences.partner.href} variant="soft">
          {audiences.partner.label}
        </ButtonLink>
      </div>
    </div>
  </section>
);

const paths: { id: AudienceId; kicker: string; title: string; points: string[]; cta: string; image: string; alt: string; soon?: boolean; tint: string }[] = [
  {
    id: "learn",
    kicker: "Для студентов и новичков",
    title: "Научиться работать с гостями",
    points: ["Короткие уроки по стандартам сервиса", "Тренажёр: отвечаете «гостю» и получаете разбор", "Экзамен и профиль с подтверждёнными навыками"],
    cta: "Об Академии",
    image: media.phone.learning,
    alt: "Раздел «Учёба»: курс по работе с жалобами, пройдено 1 из 3",
    tint: "to-ice-soft",
  },
  {
    id: "work",
    kicker: "Для тех, кто ищет работу",
    title: "Найти работу в отеле или ресторане",
    points: ["Профиль с навыками вместо резюме", "Вакансии, которые подходят по условиям", "Имя скрыто, пока вы сами не решите открыть"],
    cta: "О Работе",
    image: media.phone.deck,
    alt: "Вакансия «Администратор Front Office» в колоде «Для тебя»",
    soon: true,
    tint: "to-[#F1ECE6]",
  },
  {
    id: "partner",
    kicker: "Для отелей и учебных заведений",
    title: "Обучать и нанимать вместе с Guestra",
    points: ["Отелям и ресторанам: ввод новичков по вашим регламентам", "Колледжам и вузам: тренажёр и отчёт по навыкам студентов", "Начинаем с пилота"],
    cta: "Для партнёров",
    image: media.phone.practice,
    alt: "Раздел «Практика»: ситуации смены",
    tint: "to-[#E9E9EE]",
  },
];

const Paths = () => (
  <section className="band" id="paths">
    <div className="wrap">
      <SectionHead title="Выберите свой путь" lead="У каждого своя страница: только то, что нужно именно вам." />
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {paths.map((p) => (
          <article key={p.id} className="flex flex-col overflow-hidden rounded-[36px] bg-white">
            <div className="p-8 sm:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag gap-2">
                  <span className={`h-2 w-2 rounded-full ${audiences[p.id].dot}`} aria-hidden />
                  {p.kicker}
                </span>
                {p.soon && <SoonTag />}
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-title">{p.title}</h3>
              <ul className="mt-5 grid gap-2.5 text-[16px] leading-relaxed text-mute">
                {p.points.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <Link to={audiences[p.id].href} className="btn btn-dark mt-7">
                {p.cta}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className={`relative mt-auto flex h-[320px] justify-center overflow-hidden bg-gradient-to-b from-white ${p.tint}`}>
              <Phone src={p.image} alt={p.alt} className="absolute top-2 w-[250px]" />
            </div>
          </article>
        ))}
      </div>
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
    <Paths />
    <Mission />
  </main>
);

export default Home;
