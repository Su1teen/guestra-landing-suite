import { Browser, Phone, SoonTag, StartLearning } from "@/components/site/ui";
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
      audience="work"
      audienceLabel="Для тех, кто ищет работу"
      tag={<SoonTag />}
      title="Работа в отеле по подтверждённым навыкам"
      lead="Профиль с навыками, вакансии отелей и ресторанов и чат, который открывается, только если интересно обоим."
      actions={<StartLearning>Начать с Академии</StartLearning>}
      media={<PhonePair front={<Phone src={media.phone.deck} alt="Колода вакансий «Для тебя»" priority />} back={<Phone src={media.phone.vacancy} alt="Вакансия «Администратор Front Office»" priority />} />}
    />

    <section className="band bg-white">
      <div className="wrap grid gap-28">
        <Split
          title="Имя скрыто, пока вы не решите"
          text="Компании видят навыки, опыт и условия: город, график, оплату. Имя, колледж и контакты скрыты. Открываете их вы, и только той компании, с которой разговариваете."
          image={<Phone src={media.phone.profile} alt="Профиль с переключателем «Вижу я / Видят компании»" />}
        />
        <Split
          flip
          title="Разговор начинается, когда интересно обоим"
          text="Вы отмечаете вакансии, отель отмечает кандидатов. Пропуски и сохранённое другая сторона не видит. Если отметки совпали, открывается чат. Это начало разговора, а не приглашение на работу."
          image={<Phone src={media.phone.match} alt="Окно «Взаимный интерес»: отель и кандидат" />}
        />
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <h2 className="title max-w-3xl">Почему вакансия подходит</h2>
        <p className="lead mt-5 max-w-2xl">В карточке видно, что совпало с вашими условиями: оплата, график, город, оформление. Процента совпадения нет, только причины.</p>
        <Browser src={media.desktop.deck} alt="Вакансия на компьютере: почему она вам подходит и похожие вакансии" className="mt-14" />
      </div>
    </section>

    <section className="band bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="title">Когда откроется</h2>
        </div>
        <div className="grid gap-5 text-[18px] leading-relaxed text-mute">
          <p>Работу открываем по городам, там, где уже есть отели с вакансиями и подготовленные кандидаты. Иначе вакансий будет мало, а откликов много.</p>
          <p>Пока можно учиться в Академии: подтверждённые навыки сохранятся в профиле и станут видны, когда Работа заработает в вашем городе.</p>
        </div>
      </div>
    </section>

    <FinalCTA
      current="work"
      title="Подготовьте профиль до открытия вакансий"
      lead="Пройдите уроки и экзамен в Академии: подтверждённые навыки сохранятся в профиле, и его увидят отели, когда Работа откроется в вашем городе."
      actions={<StartLearning>Начать с Академии</StartLearning>}
    />
  </main>
);

export default TalentPage;
