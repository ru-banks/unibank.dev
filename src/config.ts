export const SITE = {
  name: 'UniBank',
  url: 'https://unibank.dev',
  tagline: 'Все ваши банки в одном приложении',
  description:
    'UniBank показывает счета, карты и операции из разных банков в одной ленте. Без собственного сервера: сессии и данные остаются на устройстве.',
  // Замените на ящик, который действительно читаете.
  email: 'hello@unibank.dev',
  links: {
    catalog: 'https://github.com/ru-banks/catalog',
    catalogIssues: 'https://github.com/ru-banks/catalog/issues/new',
    catalogIndex: 'https://github.com/ru-banks/catalog/blob/main/index.json',
    catalogProcess: 'https://github.com/ru-banks/catalog/blob/main/docs/process.md',
    catalogSpec: 'https://github.com/ru-banks/catalog/blob/main/docs/spec-v1.md',
    catalogExample:
      'https://github.com/ru-banks/catalog/blob/main/docs/examples/bank1.spec.json',
    catalogChecklist: 'https://github.com/ru-banks/catalog/blob/main/docs/checklist.md',
  },
  /**
   * Ссылки на сборки. Пока значение null, кнопка показывается выключенной
   * с подписью «Сборка готовится» — битых ссылок на сайте нет.
   * Заполните url, когда сборка будет доступна по постоянному адресу.
   */
  downloads: {
    android: {
      label: 'Android',
      note: 'APK, версия 0.1.185',
      url: null as string | null,
    },
    ios: {
      label: 'iOS',
      note: 'TestFlight, набор по приглашению',
      url: null as string | null,
    },
    web: {
      label: 'Веб',
      note: 'Работает в браузере, возможности зависят от CORS',
      url: null as string | null,
    },
  },
} as const;
