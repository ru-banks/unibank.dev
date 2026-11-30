export const SITE = {
  name: 'Unibank',
  url: 'https://unibank.dev',
  tagline: 'Все банки в одном приложении',
  description:
    'Unibank показывает счета, карты и операции из разных банков в одном приложении. Сессии и данные остаются на вашем устройстве.',
  // Единственный ящик, который читает владелец проекта. Он же указан
  // в политике конфиденциальности и в карточках магазинов приложений.
  email: 'kz.unibank@gmail.com',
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
   * с подписью «Сборка готовится», битых ссылок на сайте нет.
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
      note: 'Сборка для iPhone',
      url: null as string | null,
    },
  },
} as const;
