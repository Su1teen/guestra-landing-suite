import { Browser, Phone, Rows, SectionHead, StartLearning, TextLink } from "@/components/site/ui";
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

const AcademyPage = () => (
  <main>
    <PageHero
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
        <SectionHead title="Программы" lead="Начали с того, что чаще всего встречается в отеле и ресторане. Остальное добавим." />
        <Rows className="mt-12" items={programs} />
      </div>
    </section>

    <section className="band pt-0">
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

    <section className="band bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h2 className="title">Для отелей и ресторанов: ваши регламенты как курс</h2>
          <p className="lead mt-5">
            Загрузите свой регламент — Академия сделает из него урок и проверку. Руководитель увидит, кто готов к самостоятельной смене.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <TextLink to="/employers">Компаниям</TextLink>
        </div>
      </div>
    </section>

    <FinalCTA />
  </main>
);

export default AcademyPage;
