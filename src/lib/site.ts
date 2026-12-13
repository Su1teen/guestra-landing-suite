/** Приложение Guestra Academy. Кнопка «Начать учиться» ведёт сюда (решение владельца, 13.12.2026). */
export const APP_URL = "https://guestra-academy-production-4dd5762a.up.railway.app";

export const CONTACT_EMAIL = "sales@guestra.org";

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Академия", href: "/academy" },
  { label: "Работа", href: "/talent" },
  { label: "Компаниям", href: "/employers" },
  { label: "Колледжам", href: "/education" },
  { label: "О нас", href: "/about" },
];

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
