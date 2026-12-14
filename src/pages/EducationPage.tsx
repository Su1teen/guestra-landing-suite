import { ButtonLink, Phone, Rows, SectionHead } from "@/components/site/ui";
import { media } from "@/lib/site";
import { ContactSection, PageHero, PartnerSwitch, PhonePair } from "./shared";

const rows = [
  { title: "Учебная среда", text: "Бронирование, заселение, жалоба, передача смены — в учебной системе, где ошибка ничего не ломает." },
  { title: "Группы и задания", text: "Преподаватель назначает уроки и практику группе и видит, кто что прошёл." },
  { title: "Отчёт по навыкам", text: "Что подтверждено экзаменом, что ещё в работе. По каждому студенту и по группе." },
  { title: "Выход на работодателей", text: "Студенты с подтверждёнными навыками видны отелям и ресторанам, когда Работа откроется в вашем городе." },
  { title: "Решение о зачёте — ваше", text: "Guestra даёт практику и результаты. Засчитывать ли их в программе, решает учебное заведение." },
];

const EducationPage = () => (
  <main>
    <PageHero
      audience="partner"
      audienceLabel="Партнёрам · Колледжам и вузам"
      title="Тренажёр для студентов гостиничного дела"
      lead="Дополнение к вашей программе по гостеприимству: ситуации с гостями, учебная система бронирования, экзамен и отчёт по навыкам студентов."
      actions={
        <ButtonLink to="#contact" arrow>
          Стать партнёром
        </ButtonLink>
      }
      media={<PhonePair front={<Phone src={media.phone.practice} alt="Раздел «Практика»: ситуации смены" priority />} back={<Phone src={media.phone.exam} alt="Вопрос экзамена" priority />} />}
    />

    <section className="band bg-white">
      <div className="wrap">
        <SectionHead title="Что получает колледж или вуз" />
        <Rows className="mt-12" items={rows} />
      </div>
    </section>

    <PartnerSwitch current="education" />

    <ContactSection intent="education" title="Станьте партнёром" lead="Расскажите о программе и группе. Ответим в течение рабочего дня." />
  </main>
);

export default EducationPage;
