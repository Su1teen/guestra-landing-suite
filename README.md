# guestra.org

Сайт Guestra: обучение и работа в гостеприимстве — Guestra Academy («Академия») и Guestra Talent («Работа»). Прежний сайт про PMS, CRM и AI-администратора лежит в `src/legacy/` как контекст и в сборку не входит. React 18, TypeScript, Vite, Tailwind, framer-motion. Деплой — Cloudflare Workers со статическими ассетами.

## Команды

```bash
npm install
npm run dev        # разработка, http://localhost:8080
npm run build      # клиентская сборка + SSR-сборка + пререндер всех страниц в dist/
npm test           # vitest: маршруты, форма заявки, Worker
npm run lint
npm run typecheck
node scripts/serve-dist.mjs   # проверить dist/ так, как его отдаёт Cloudflare
npm run og         # перегенерировать превью для соцсетей (нужен Python и Pillow)
```

## Как устроено

- `src/routes.tsx` — единый список страниц с заголовками и описаниями. Его используют роутер, метаданные, пререндер и sitemap. Новая страница добавляется только здесь.
- `src/pages/` — страницы: главная, Академия, Работа, Компаниям, Колледжам, О нас, политика, 404.
- `src/lib/site.ts` — навигация, адрес приложения Академии (`APP_URL`, на него ведут все «Начать учиться») и пути к фото и скриншотам в `public/media/`.
- `src/components/glass/` — liquid glass: `Glass` (стекло с преломлением через SVG `feDisplacementMap`, только Chromium; в остальных браузерах обычное размытие) и `LensImage` (WebGL-линза над фото на первом экране, работает везде, без WebGL — статичный шар).
- `src/components/site/` — общие элементы: кнопки, рамки телефона и браузера, форма заявки, демо практики, путь из пяти шагов.
- `public/_redirects` — старые адреса (`/crm`, `/pms` и др.) ведут на главную с кодом 301.
- `src/entry-server.tsx` и `scripts/prerender.mjs` — пререндер. Каждая страница собирается в `dist/<route>.html` со своими title, description, OG-превью и JSON-LD; неизвестные адреса получают `dist/404.html` с кодом 404.
- `worker/` — Cloudflare Worker. Обрабатывает только `/api/*`, остальное отдаёт статика.

## Статусы функций

Что ещё в разработке, отмечается компонентом `SoonTag` («В разработке»). Сейчас так отмечены «Работа» и предложения работы. Когда функция выходит, метку убирают.

## Скриншоты

Скриншоты в `public/media/m-*.webp` (телефон, 780×1520) и `d-*.webp` (компьютер, 2000×1250) сняты с production-версии Академии в светлой теме. Чтобы обновить их, переснимите экраны в тех же размерах и сохраните под теми же именами.

## Заявки с сайта

Все формы отправляют `POST /api/lead`. Worker проверяет поля, отсекает спам (скрытое поле и слишком быстрая отправка) и отправляет письмо на `LEAD_TO` (по умолчанию `sales@guestra.org`). Если отправка не удалась, форма показывает ошибку и адрес почты.

Нужна одна из настроек:

1. **Cloudflare Email Routing** (по умолчанию). В зоне guestra.org включить Email Routing, подтвердить адрес назначения для `LEAD_TO` и разрешить отправку с `LEAD_FROM` (`noreply@guestra.org`). Binding `SEND_EMAIL` уже описан в `wrangler.toml`.
2. **Resend.** `wrangler secret put RESEND_API_KEY` — при наличии ключа письма уходят через Resend, домен отправителя должен быть подтверждён там.

## Деплой

```bash
npm run build
npx wrangler deploy
```

`wrangler.toml` отдаёт `dist/` как статику (`html_handling = "auto-trailing-slash"`, `not_found_handling = "404-page"`) и запускает Worker только для `/api/*`.
