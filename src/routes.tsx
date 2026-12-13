import Home from "./pages/Home";
import AcademyPage from "./pages/AcademyPage";
import TalentPage from "./pages/TalentPage";
import EmployersPage from "./pages/EmployersPage";
import EducationPage from "./pages/EducationPage";
import AboutPage from "./pages/AboutPage";
import { PrivacyPage } from "./pages/InfoPages";

export const SITE_URL = "https://guestra.org";

export interface SiteRoute {
  path: string;
  title: string;
  description: string;
  element: JSX.Element;
  priority: number;
}

/** Единый список страниц: роутер, метаданные, пререндер и sitemap берут данные отсюда. */
export const siteRoutes: SiteRoute[] = [
  {
    path: "/",
    title: "Guestra — обучение и работа в гостеприимстве",
    description: "Уроки по стандартам сервиса, практика на ситуациях из настоящей смены, экзамен и подтверждённые навыки, которые видят отели и рестораны.",
    element: <Home />,
    priority: 1,
  },
  {
    path: "/academy",
    title: "Guestra Academy — учёба для работы в отелях и ресторанах",
    description: "Короткие уроки по стандартам сервиса, практика с гостями своими словами, экзамен с понятными критериями и навыки в профиле.",
    element: <AcademyPage />,
    priority: 0.9,
  },
  {
    path: "/talent",
    title: "Работа в гостеприимстве по подтверждённым навыкам — Guestra",
    description: "Профиль с подтверждёнными навыками, вакансии отелей и ресторанов, анонимность до вашего решения и разговор только при взаимном интересе.",
    element: <TalentPage />,
    priority: 0.8,
  },
  {
    path: "/employers",
    title: "Адаптация и обучение персонала отеля — Guestra",
    description: "Адаптация новичков по ролям, ваши стандарты в виде курса и проверка готовности к смене без замены систем отеля. Начинаем с пилота.",
    element: <EmployersPage />,
    priority: 0.9,
  },
  {
    path: "/education",
    title: "Практический модуль для колледжей и вузов — Guestra",
    description: "Практика на ситуациях с гостями, учебная система бронирования, экзамен, отчёт по навыкам студентов и выход на работодателей.",
    element: <EducationPage />,
    priority: 0.7,
  },
  {
    path: "/about",
    title: "О Guestra — люди на смене и их рост",
    description: "Зачем мы делаем Guestra и четыре правила, по которым работаем: проверенное вместо заявленного, приватность, решения за людьми, честный статус.",
    element: <AboutPage />,
    priority: 0.6,
  },
  {
    path: "/privacy",
    title: "Политика конфиденциальности — Guestra",
    description: "Как Guestra обрабатывает данные из заявок компаний и учебных заведений на сайте guestra.org и как их удалить.",
    element: <PrivacyPage />,
    priority: 0.2,
  },
];

export const notFoundMeta = {
  title: "Страница не найдена — Guestra",
  description: "Такой страницы нет. Перейдите на главную или откройте Академию.",
};

/** Адреса прежнего сайта про PMS и CRM. Переадресуются на главную (public/_redirects). */
export const legacyPaths = ["/ai", "/crm", "/pms", "/revenue-management", "/operations", "/owner", "/platform", "/integrations", "/security", "/implementation", "/pricing", "/updates"];
