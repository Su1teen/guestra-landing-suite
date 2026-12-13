import { Browser, Phone, SoonTag, StartLearning, TextLink } from "@/components/site/ui";
import { media } from "@/lib/site";
import { FinalCTA, PageHero, PhonePair } from "./shared";

const Split = ({ title, text, image, flip }: { title: string; text: string; image: JSX.Element; flip?: boolean }) => (
  <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
    <div className={flip ? "lg:order-2" : undefined}>
      <h2 className="title">{title}</h2>
      <p className="lead mt-5 max-w-lg">{text}</p>
    </div>
    <div className="flex justify-center">{image}</div>
  </div>
);

const TalentPage = () => (
  <main>
    <PageHero
      tag={<SoonTag />}
      title="Отель видит, что вы умеете"
      lead="Профиль с подтверждёнными навыками, вакансии отелей и ресторанов и разговор только тогда, когда интерес взаимный."
      actions={<StartLearning>Начать с Академии</StartLearning>}
      media={<PhonePair front={<Phone src={media.phone.deck} alt="Колода вакансий «Для тебя»" priority />} back={<Phone src={media.phone.vacancy} alt="Вакансия «Администратор Front Office»" priority />} />}
    />

    <section className="band bg-white">
      <div className="wrap grid gap-28">
        <Split
          title="Имя скрыто, пока вы не решите"
          text="Компании видят навыки, опыт и условия: город, график, оплату. Имя, колледж и контакты закрыты. Открываете вы — и только той компании, с которой говорите."
          image={<Phone src={media.phone.profile} alt="Профиль с переключателем «Вижу я / Видят компании»" />}
        />
        <Split
          flip
          title="Разговор начинается, когда интересно обоим"
          text="Вы отмечаете вакансии, отель отмечает кандидатов. Пропуски и сохранения другая сторона не видит. Совпало — открывается чат. Это начало разговора, а не приглашение на работу."
          image={<Phone src={media.phone.match} alt="Окно «Взаимный интерес»: отель и кандидат" />}
        />
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <h2 className="title max-w-3xl">Условия отдельно от требований</h2>
        <p className="lead mt-5 max-w-2xl">Карточка показывает, что совпало с вашими условиями: оплата, график, город, оформление. Процента совпадения нет — только причины.</p>
        <Browser src={media.desktop.deck} alt="Вакансия на компьютере: почему она вам подходит и похожие вакансии" className="mt-14" />
      </div>
    </section>

    <section className="band bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="title">Когда запуск</h2>
        </div>
        <div className="grid gap-5 text-[18px] leading-relaxed text-mute">
          <p>Работу запускаем по городам: когда в городе есть отели с вакансиями и подготовленные кандидаты. Иначе вакансий будет мало, а откликов — много, и это никому не поможет.</p>
          <p>Пока можно учиться в Академии. Подтверждённые навыки сохранятся в профиле и будут видны, когда Работа откроется в вашем городе.</p>
          <TextLink to="/employers" className="mt-2">
            Нанимаете людей? Компаниям
          </TextLink>
        </div>
      </div>
    </section>

    <FinalCTA />
  </main>
);

export default TalentPage;
