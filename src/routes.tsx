import Home from "./pages/Home";
import AcademyPage from "./pages/AcademyPage";
import TalentPage from "./pages/TalentPage";
import PartnersPage from "./pages/PartnersPage";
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
    description: "Выберите свой путь: учиться работе в отелях и ресторанах, искать работу по подтверждённым навыкам или стать партнёром — отелем, рестораном, колледжем, вузом.",
    element: <Home />,
    priority: 1,
  },
  {
    path: "/academy",
    title: "Guestra Academy — учёба для работы в отелях и ресторанах",
    description: "Короткие уроки по стандартам сервиса, тренажёр переписки с гостем, экзамен с понятными критериями и профиль с подтверждёнными навыками.",
    element: <AcademyPage />,
    priority: 0.9,
  },
  {
    path: "/talent",
    title: "Работа в гостеприимстве по подтверждённым навыкам — Guestra",
    description: "Профиль с подтверждёнными навыками, вакансии отелей и ресторанов, скрытое имя до вашего решения и чат только при взаимном интересе.",
    element: <TalentPage />,
    priority: 0.8,
  },
  {
    path: "/partners",
    title: "Партнёрам: отелям, ресторанам, колледжам и вузам — Guestra",
    description: "Guestra для тех, кто обучает и нанимает: подготовка новых сотрудников отелей и ресторанов и тренажёр для студентов колледжей и вузов гостиничного дела.",
    element: <PartnersPage />,
    priority: 0.9,
  },
  {
    path: "/employers",
    title: "Обучение новых сотрудников отеля и ресторана — Guestra",
    description: "Обучение новичков по ролям, ваши регламенты в виде курса и проверка готовности к смене, без замены систем отеля. Начинаем с пилота.",
    element: <EmployersPage />,
    priority: 0.9,
  },
  {
    path: "/education",
    title: "Тренажёр для колледжей и вузов гостиничного дела — Guestra",
    description: "Практика на ситуациях с гостями, учебная система бронирования, экзамен, отчёт по навыкам студентов и выход на работодателей.",
    element: <EducationPage />,
    priority: 0.7,
  },
  {
    path: "/about",
    title: "О Guestra — зачем мы это делаем",
    description: "Зачем мы делаем Guestra и как работаем: проверенные навыки вместо заявленных, приватность кандидата, решения за людьми, честный статус функций.",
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
