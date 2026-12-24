# Архитектура: сайт Unibank

## 1. Общая схема

```mermaid
flowchart LR
  subgraph author["Автор"]
    MD["src/audit-prompt.md"]
    CFG["src/config.ts"]
    ASTRO["src/pages/*.astro"]
    CSS["src/styles/global.css"]
    ICON["assets/app-icon.png"]
  end

  subgraph build["Сборка"]
    ASSETS["scripts/assets.mjs<br/>sharp + копирование"]
    VITE["Astro + Vite"]
  end

  subgraph dist["dist/"]
    HTML["HTML + CSS + JS"]
    OG["og.png, иконки"]
    PROMPT["apk-audit-prompt.md"]
    MAP["sitemap-index.xml"]
  end

  subgraph host["Статический хостинг"]
    CDN["unibank.dev<br/>TLS, CDN"]
  end

  ICON --> ASSETS
  MD --> ASSETS
  ASSETS --> OG
  ASSETS --> PROMPT
  CFG --> VITE
  ASTRO --> VITE
  CSS --> VITE
  MD --> VITE
  VITE --> HTML
  VITE --> MAP
  HTML --> CDN
  OG --> CDN
  PROMPT --> CDN
```

Своего бэкенда нет. Сайт не принимает данные, не хранит сессии и не обращается
к API банков.

## 2. Структура

```
site/
├── assets/app-icon.png        исходник иконки приложения
├── public/                    статика: robots, manifest, CNAME, _headers
├── scripts/assets.mjs         иконки, og.png, копия промпта
├── .github/workflows/         служебные workflow, если нужны
├── src/
│   ├── audit-prompt.md        канон промпта для ИИ-агента
│   ├── config.ts              домен, почта, ссылки, кнопки загрузки
│   ├── content.ts             банки и FAQ (один источник для UI и JSON-LD)
│   ├── icons.ts               инлайновые пути Phosphor
│   ├── components/            Nav, Footer, Icon
│   ├── layouts/Base.astro     head, meta, меню, скрипты
│   ├── pages/                 index, security, add-bank, legal, 404
│   └── styles/global.css      токены и все стили
└── docs/                      эта документация
```

## 3. Страницы и потоки

```mermaid
flowchart TD
  Home["/ (лендинг)"]
  Sec["/security (методика проверки)"]
  DL["/#download (блок загрузки)"]
  Bank["/add-bank (как добавить банк)"]
  Prompt["/apk-audit-prompt.md"]
  Privacy["/privacy"]
  Terms["/terms"]
  Disc["/disclaimer"]

  Home --> DL
  Home --> Bank
  Home --> Sec
  Sec --> Prompt
  Sec --> DL
  Home --> Privacy
  Home --> Terms
  Home --> Disc
```

## 4. Дизайн-система

Визуальный референс: Hims App (светлая редакционная система), адаптированный
под Unibank. Правила skill `landing-page-design` применяются там, где не
конфликтуют с референсом: семантика, состояния, доступность, движение. Брендбук
приложения задаёт имя, знак и запрет мимикрии под банки, но не цвет сайта:
приложение тёмное, сайт сознательно светлый.

Значения живут только в `src/styles/global.css`.

- **Тема:** светлая. Холст `#ffffff`, текст `#000000`, вторичный текст
  `#2e2e2e`, приглушённый `#5f5f5f`, служебный `#6e6e6e`, линии `#e0e0e0`,
  разделители `#f0f0f0`.
- **Акцент:** фиолетовый `#5d48db` только для display-заголовков и редких
  границ. Залитых цветных кнопок и фиолетового фона нет. Действие: белая
  пилюля с чёрной рамкой.
- **Типографика:** Manrope Variable (замена Sofia), веса 400 и 500. Размеры
  14, 16, 18, 20, 24, 32, 44, 84, 141 px; трекинг от `-0.012em` на тексте до
  `-0.047em` на display. Курсива и веса выше 500 нет.
- **Сетка:** базовая единица 4 px, контент 1200 px, секции 90 px (64 px на
  мобильном), карточка 32 px, элемент 20 px.
- **Радиусы:** ровно три ступени: карточки и кнопки 30 px, крупные карточки и
  иконки 45 px, навигация 52 px.
- **Тени:** только длинного разлёта. Карточка
  `0 27px 104px rgba(0,0,0,.12)`, крупная карточка
  `0 8px 127px rgba(0,0,0,.11)`, телефон `0 9px 46px rgba(0,0,0,.25)`,
  навигация `0 8px 30px rgba(0,0,0,.06)`.
- **Градиенты:** запрещены в интерфейсе. Разрешены только внутри макета
  телефона (карточки продукта) и как радиальное свечение за телефоном в герое.
- **Иконки:** Phosphor Light, инлайновые SVG, чёрная заливка.
- **Движение:** `cubic-bezier(0.22, 1, 0.36, 1)`, 300 мс для цвета, 500 мс для
  положения, 700 мс для появления. Анимируются только `transform` и `opacity`.
  При `prefers-reduced-motion` движение отключается.
- **Появление секций:** `IntersectionObserver`, один раз, без обработчика
  скролла на каждый кадр.
- **Обещание:** слова подсвечиваются через `requestAnimationFrame` при скролле и
  при загрузке. Класс `js` ставится до отрисовки, поэтому без JavaScript текст
  сразу виден. Неактивные слова: `#6e6e6e`, а не бледнее: иначе падает
  контраст крупного текста.
- **Меню:** полноэкранная панель, блокировка скролла, ловушка фокуса, `Esc`,
  возврат фокуса на кнопку.
- **Доступность:** служебный `#8f8f8f` из референса не используется для мелкого
  текста (3.1:1). Вместо него `#6e6e6e` (5.1:1). Смысловые статусы («зелёный»,
  «жёлтый», «красный») передаются словами, а не цветными точками.

## 5. Контент и факты

- Список банков и FAQ: `src/content.ts`. Тот же массив питает JSON-LD, поэтому
  разметка не расходится с видимым текстом.
- Статусы банков и их состав проверены по `catalog/index.json` на 2026-11-25:
  10 банков, все `beta`.
- Ссылки ведут на публичную документацию каталога (`ru-banks/catalog`), а не на
  внутренние репозитории проекта.
- Кнопки загрузки не выдумывают ссылки: при `url: null` рендерится выключенная
  кнопка и почта для запроса.
- Отзывов, логотипов клиентов и метрик «N пользователей» нет: их нечем
  подтвердить.

### SEO и индексация

- `trailingSlash: 'always'`; canonical, sitemap и внутренние ссылки заканчиваются
  слэшем, чтобы не было цепочек редиректов.
- `/apk-audit-prompt.md` закрыт в `robots.txt` и не считается HTML-страницей.
- JSON-LD содержит Organization, WebSite и SoftwareApplication с `@id`.
  Для всех страниц кроме главной Base добавляет BreadcrumbList.
- `public/llms.txt` перечисляет страницы сайта для AI-агентов.
- Security headers на GitHub Pages задать нельзя. `referrer` добавлен через
  meta, остальные заголовки появятся только на Cloudflare Pages или прокси.

## 6. Безопасность статики

`public/_headers` задаёт:

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
Cross-Origin-Opener-Policy: same-origin
```

CSP не задаётся: Astro вставляет инлайновый скрипт инициализации темы и JSON-LD.
Если CSP понадобится, включайте хэши Astro (`experimental.csp`) и проверяйте
страницы заново.

## 7. Деплой

Сайт публикуется из GitHub Pages:

- репозиторий: `ru-banks/unibank.dev`, публичный;
- публикация: ветка `gh-pages`, в неё кладётся содержимое `dist`;
- сборка: Node 24, pnpm 12, `pnpm build`;
- домен: `unibank.dev`, файл `public/CNAME`;
- App Links: `public/.well-known/assetlinks.json` (отпечатки Play-, upload- и debug-ключей) копируется в `dist` как есть;
- HTTPS выдаёт GitHub Pages.

DNS у регистратора Sav.com (его DNS работает на сети Cloudflare, поэтому
неймсерверы выглядят как `<name>.ns.cloudflare.com`; в личном аккаунте
Cloudflare зоны нет):

```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
AAAA  @    2606:50c0:8000::153
AAAA  @    2606:50c0:8001::153
AAAA  @    2606:50c0:8002::153
AAAA  @    2606:50c0:8003::153
CNAME www  ru-banks.github.io
MX    @    10 mx1.improvmx.com
MX    @    20 mx2.improvmx.com
TXT   @    v=spf1 include:spf.improvmx.com ~all
```

Почта: `info@unibank.dev` и catch-all `*@unibank.dev` пересылаются в
`kz.unibank@gmail.com` бесплатным тарифом ImprovMX (только приём). Сайт живёт
на GitHub Pages, SSL/DDoS-прокси Sav включены.

Парковочные записи домена нужно удалить. GitHub Pages проверяет DNS после
сохранения custom domain.

GitHub Pages не умеет отдавать произвольные заголовки ответа, поэтому
`public/_headers` и `vercel.json` для него не действуют. Они остаются на случай
переезда на Cloudflare Pages, Netlify или Vercel. Для HSTS и CSP нужен прокси
перед Pages.

Альтернативы: Cloudflare Pages, Netlify, Vercel, любой nginx со статикой.

Артефакты сборки не коммитятся. Производные ассеты (`public/brand`, `og.png`,
иконки, `apk-audit-prompt.md`) создаются на каждом билде из `assets/` и
`src/audit-prompt.md`.

## 8. Редактирование текста в dev

В `devDependencies` подключён `astro-dev-edit` (MIT). Интеграция включена в
`astro.config.mjs`, работает только при `command === 'dev'` и не попадает в
`dist/`. Она читает `data-astro-source-*` из dev-компилятора Astro и пишет
правки прямо в `.astro`, `.md` и `.mdx`.

- Служебные файлы `.astro-dev-edit.json` и `.env*` исключены из git.
- Unsplash не подключён, ключей нет.
- Запись атомарная, но истории и отмены нет: защита это git. Перед правкой
  держите чистое дерево и проверяйте `git diff`.
- Интеграция только для локальной разработки. `astro build` её пропускает.

## 9. Проверки

```bash
pnpm check
pnpm build
```

Ручные проверки перед публикацией:

- 390, 768, 1440 px: нет горизонтального скролла;
- клавиатура: skip link, меню, FAQ, копирование;
- `prefers-reduced-motion`: нет движения и подсветки по словам;
- отключённый JavaScript: текст виден;
- все внешние ссылки открываются;
- Lighthouse: Performance, Accessibility, Best Practices, SEO.

## 10. Открытые вопросы

- Постоянный адрес APK и политика хранения артефактов.
- Нужна ли CSP с хэшами и стоит ли включать `experimental.csp` в Astro.
- Нужна ли англоязычная версия: сейчас сайт только на русском.
