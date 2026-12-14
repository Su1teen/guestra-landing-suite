/** Приложение Guestra Academy. Кнопка «Начать учиться» ведёт сюда (решение владельца, 13.12.2026). */
export const APP_URL = "https://guestra-academy-production-4dd5762a.up.railway.app";

export const CONTACT_EMAIL = "sales@guestra.org";

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Учиться", href: "/academy" },
  { label: "Работать", href: "/talent" },
  { label: "Партнёрам", href: "/partners" },
  { label: "О нас", href: "/about" },
];

export type AudienceId = "learn" | "work" | "partner";

/** Три пути посетителя. У каждого своя страница, свой тон и свой набор действий. */
export const audiences: Record<AudienceId, { label: string; short: string; href: string; promise: string; dot: string }> = {
  learn: { label: "Хочу учиться", short: "Учиться", href: "/academy", promise: "Уроки, тренажёр переписки с гостем и экзамен. Навык отмечается в профиле.", dot: "bg-ice" },
  work: { label: "Хочу работать", short: "Работать", href: "/talent", promise: "Профиль с подтверждёнными навыками и вакансии отелей и ресторанов.", dot: "bg-[#E8B27A]" },
  partner: { label: "Я партнёр", short: "Партнёрам", href: "/partners", promise: "Отелям и ресторанам: обучение новичков. Колледжам и вузам: тренажёр для студентов.", dot: "bg-ink" },
};

/** Картинки сайта: настоящие экраны приложения Академии (светлая тема) и фото из его библиотеки. */
export const media = {
  hero: "/media/hero-screens.webp",
  astana: "/media/p-restaurant-astana.webp",
  welcome: "/media/p-restaurant-welcome.webp",
  phone: {
    deck: "/media/m-deck.webp",
    match: "/media/m-match.webp",
    learning: "/media/m-learning.webp",
    lesson: "/media/m-lesson.webp",
    practice: "/media/m-practice.webp",
    simReply: "/media/m-sim-reply.webp",
    profile: "/media/m-profile.webp",
    vacancy: "/media/m-vacancy.webp",
    exam: "/media/m-exam.webp",
  },
  desktop: {
    deck: "/media/d-deck.webp",
    learning: "/media/d-learning.webp",
    profile: "/media/d-profile.webp",
    practice: "/media/d-sim-start.webp",
    lesson: "/media/d-lesson.webp",
  },
} as const;

/** React 18 не знает fetchPriority: передаём атрибут в нижнем регистре. */
export const highPriority = { fetchpriority: "high" } as Record<string, string>;
