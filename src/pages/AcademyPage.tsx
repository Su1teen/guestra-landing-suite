import { BookOpenCheck, MessagesSquare, ShieldCheck, UserCheck } from "lucide-react";
import { PathSteps } from "@/components/site/PathSteps";
import { PracticeDemo } from "@/components/site/PracticeDemo";
import { Browser, Phone, Rows, SectionHead, StartLearning } from "@/components/site/ui";
import { media } from "@/lib/site";
import { FinalCTA, PageHero, PhonePair } from "./shared";

const situations = [
  "Гостья доплатила за вид на озеро, а из окна видна парковка.",
  "Группа из шести человек будет через 40 минут, а зал не готов.",
  "Гость просит перенести проживание, бронь уже оплачена.",
  "В номере 312 после уборки остались дефекты, заезд через 30 минут.",
];

const programs = [
  { title: "Гостевой опыт и работа с жалобами", text: "Выслушать, установить факты, предложить решение в пределах своих полномочий и закрыть вопрос без лишних обещаний." },
  { title: "Сервис в ресторане", text: "Подготовка зала, брифинг команды, встреча гостей и работа с группой." },
  { title: "Бронирование", text: "Перенос, возврат и изменение брони в учебной системе: тарифы, условия, точность данных." },
];

const ai = [
  { icon: MessagesSquare, title: "Играет гостя", text: "Недовольного, спешащего или с ребёнком. Отвечает на то, что вы написали, а не предлагает три готовые реплики." },
  { icon: BookOpenCheck, title: "Подбирает, что повторить", text: "Смотрит на ошибки в практике и на экзамене и предлагает урок именно по ним." },
  { icon: ShieldCheck, title: "Не ставит оценку «на глаз»", text: "Навыки оцениваются по заранее известным критериям, которые видны до экзамена." },
  { icon: UserCheck, title: "Не решает за вас", text: "AI помогает учиться. Допуск к смене и найм остаются за людьми." },
];

const AcademyPage = () => (
  <main>
    <PageHero
      audience="learn"
      audienceLabel="Для тех, кто учится"
      title="Академия для тех, кто работает с гостями"
      lead="Короткие уроки по стандартам сервиса, тренажёр переписки с гостем, экзамен и профиль с подтверждёнными навыками. Работает в браузере, на телефоне и на компьютере."
      actions={<StartLearning />}
      media={<PhonePair front={<Phone src={media.phone.learning} alt="Курс в разделе «Учёба»: шаги и прогресс" priority />} back={<Phone src={media.phone.practice} alt="Раздел «Практика»: реальные ситуации смены" priority />} />}
    />

    <section className="band pt-0">
      <div className="wrap">
        <SectionHead title="Курс идёт по шагам" lead="Материал, практика, экзамен — по порядку. Шар показывает, сколько пройдено, а следующий шаг всегда один." />
        <Browser src={media.desktop.learning} alt="Раздел «Учёба» на компьютере: текущий курс и все курсы по направлениям" className="mt-14" />
      </div>
    </section>

    <section className="band bg-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 className="title">Тренируйтесь на ситуациях из работы</h2>
          <p className="lead mt-5">Вы разбираете случаи, которые рано или поздно будут на смене, пока за ошибку никто не отвечает.</p>
          <ul className="mt-10 grid gap-3">
            {situations.map((s) => (
              <li key={s} className="rounded-[22px] bg-canvas px-5 py-4 text-[17px] leading-relaxed">
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[16px] leading-relaxed text-mute">Отвечаете своими словами. В конце разбор по критериям: что сработало и что стоит поправить.</p>
        </div>
        <div className="flex justify-center">
          <Phone src={media.phone.simReply} alt="Учебный диалог с гостьей о номере с видом на озеро" />
        </div>
      </div>
    </section>

    <section className="band">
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

    <section className="band">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <SectionHead title="Что делает AI, а что нет" lead="AI в Академии помогает учиться. Допуск к смене остаётся за людьми." />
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
    </section>

    <section className="band bg-white">
      <div className="wrap">
        <SectionHead title="Программы" lead="Начали с того, что чаще всего встречается в отеле и ресторане. Остальное добавим." />
        <Rows className="mt-12" items={programs} />
      </div>
    </section>

    <section className="band">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="flex justify-center gap-5 lg:order-2">
          <Phone src={media.phone.exam} alt="Экзамен: вопрос 1 из 4" className="w-[min(46%,270px)]" />
          <Phone src={media.phone.profile} alt="Профиль: подтверждённые навыки" className="mt-14 w-[min(46%,270px)]" />
        </div>
        <div>
          <h2 className="title">Экзамен и профиль</h2>
          <p className="lead mt-5">Проходной балл и правила известны заранее. Сдали — навык отмечается в профиле как подтверждённый.</p>
          <p className="mt-6 text-[17px] leading-relaxed text-mute">
            Сертификат Guestra подтверждает пройденную программу. Это не государственный диплом: признание квалификации — отдельная процедура.
          </p>
        </div>
      </div>
    </section>

    <FinalCTA current="learn" />
  </main>
);

export default AcademyPage;
