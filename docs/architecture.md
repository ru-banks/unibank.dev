# Архитектура — сайт UniBank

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
├── public/                    статика: robots, manifest, _headers
├── scripts/assets.mjs         иконки, og.png, копия промпта
├── src/
│   ├── audit-prompt.md        канон промпта для ИИ-агента
│   ├── config.ts              домен, почта, ссылки, кнопки загрузки
│   ├── content.ts             банки и FAQ (один источник для UI и JSON-LD)
│   ├── icons.ts               инлайновые пути Phosphor
│   ├── components/            Nav, Footer, Icon
│   ├── layouts/Base.astro     head, meta, меню, скрипты
│   ├── pages/                 index, security, legal, 404
│   └── styles/global.css      токены и все стили
└── docs/                      эта документация
```

## 3. Страницы и потоки

```mermaid
flowchart TD
  Home["/ — лендинг"]
  Sec["/security — методика проверки"]
  DL["/#download — блок загрузки"]
  Bank["/#dobavit-bank — как добавить банк"]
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

Правила взяты из skill `landing-page-design` и брендбука приложения
(`app/docs/design/brand.md`). CSS — единственный источник значений.

- **Тема:** тёмная, фон `#000000`, поверхности `#181818` / `#1F1F1F` / `#272727`.
- **Акцент:** `#0057FF`, текст на тёмном — `#6B9DFF`. Акцент только на действиях
  и выделении.
- **Типографика:** Geist Variable, моноширинный — Geist Mono. Никаких других
  шрифтов, курсива и веса выше 600. Размеры — по шкале Tailwind, каждый элемент
  использует именованный стиль (`heading-1`, `body-3`, `caption-2` и т. д.).
- **Отступы:** только шкала 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96.
- **Радиусы:** 8, 12, 16, 24, pill; вложенный радиус считается по формуле
  `inner = outer − gap`.
- **Границы:** только по всему периметру. Фоновых градиентов нет; единственный
  градиент — текст заголовка героя.
- **Движение:** `cubic-bezier(0.22, 1, 0.36, 1)`, 300 мс для цвета, 500 мс для
  положения, 700 мс для появления. Анимируются только `transform` и `opacity`.
  При `prefers-reduced-motion` движение отключается.
- **Появление секций:** `IntersectionObserver`, один раз, без обработчика
  скролла на каждый кадр.
- **Обещание:** слова подсвечиваются через `requestAnimationFrame` при скролле и
  при загрузке. Класс `js` ставится до отрисовки, поэтому без JavaScript текст
  сразу виден.
- **Меню:** полноэкранная панель, блокировка скролла, ловушка фокуса, `Esc`,
  возврат фокуса на кнопку.

## 5. Контент и факты

- Список банков и FAQ — `src/content.ts`. Тот же массив питает JSON-LD, поэтому
  разметка не расходится с видимым текстом.
- Статусы банков и их состав проверены по `catalog/index.json` на 2026-11-25:
  10 банков, все `beta`.
- Ссылки ведут на публичную документацию каталога (`ru-banks/catalog`), а не на
  закрытый репозиторий приложения.
- Кнопки загрузки не выдумывают ссылки: при `url: null` рендерится выключенная
  кнопка и почта для запроса.
- Отзывов, логотипов клиентов и метрик «N пользователей» нет: их нечем
  подтвердить.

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

Рекомендуемый вариант — Cloudflare Pages:

- build command: `pnpm build`;
- output directory: `dist`;
- Node 24, pnpm 12;
- домен `unibank.dev`, автоматический TLS;
- `_headers` подхватывается Cloudflare Pages.

Альтернативы: Netlify (тот же `_headers`), Vercel (`vercel.json` уже содержит
заголовки и `cleanUrls`), любой nginx со статикой.

Артефакты сборки не коммитятся. Производные ассеты (`public/brand`, `og.png`,
иконки, `apk-audit-prompt.md`) создаются на каждом билде из `assets/` и
`src/audit-prompt.md`.

## 8. Проверки

```bash
pnpm check
pnpm build
```

Ручные проверки перед публикацией:

- 390, 768, 1440 px — нет горизонтального скролла;
- клавиатура: skip link, меню, FAQ, копирование;
- `prefers-reduced-motion` — нет движения и подсветки по словам;
- отключённый JavaScript — текст виден;
- все внешние ссылки открываются;
- Lighthouse: Performance, Accessibility, Best Practices, SEO.

## 9. Открытые вопросы

- Постоянный адрес APK и политика хранения артефактов.
- Нужна ли CSP с хэшами и стоит ли включать `experimental.csp` в Astro.
- Нужна ли англоязычная версия: сейчас сайт только на русском.
