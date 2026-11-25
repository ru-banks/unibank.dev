# UniBank — сайт

Статический сайт проекта UniBank: лендинг на `unibank.dev` и отдельная страница
с методикой проверки приложения с помощью ИИ.

## Быстрый старт

Нужен Node 24+ и pnpm 12+.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # dist/
pnpm preview  # локальный просмотр сборки
pnpm check    # astro check
```

`pnpm dev` и `pnpm build` сначала собирают производные ассеты: иконки, `og.png`
и копию промпта для скачивания. Исходники лежат в `assets/` и `src/`.
Подробности — [`docs/architecture.md`](./docs/architecture.md).

## Что менять

| Что | Где |
|---|---|
| Ссылки на сборки, почта, домен | `src/config.ts` |
| Вопросы и ответы, список банков | `src/content.ts` |
| Тексты лендинга | `src/pages/index.astro` |
| Страница проверки безопасности | `src/pages/security.astro` |
| Промпт для ИИ-агента | `src/audit-prompt.md` |
| Цвета, типографика, отступы | `src/styles/global.css` |
| Логотип и производные иконки | `assets/app-icon.png`, `scripts/assets.mjs` |

## Ссылки на сборки

В `src/config.ts` у каждой платформы есть `url`. Пока там `null`, кнопка
показывается выключенной с подписью «Ссылка готовится»: битых ссылок на сайте
нет. Когда появится постоянный адрес APK, TestFlight или веб-версии, впишите его
в `url` — кнопка включится сама.

## Документация

- [`docs/business.md`](./docs/business.md) — зачем сайт и для кого.
- [`docs/requirements.md`](./docs/requirements.md) — технические требования.
- [`docs/architecture.md`](./docs/architecture.md) — устройство, дизайн-система,
  деплой.
- [`docs/decisions.md`](./docs/decisions.md) — лог решений.

## Проверено

25 ноября 2026, Lighthouse (мобильный профиль, локальная сборка):

| Категория | Оценка |
|---|---|
| Performance | 99 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |

`pnpm check` — 0 ошибок, 0 предупреждений. Горизонтального переполнения нет на
320, 360, 390, 768, 1024, 1280, 1440 и 1920 px.

## Лицензия

Контент сайта принадлежит проекту UniBank. Названия банков и их логотипы
принадлежат владельцам. Приложение распространяется отдельно, по своим условиям.
