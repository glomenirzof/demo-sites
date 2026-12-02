// Всё, что принадлежит конкретному сервису: название, логотип, контакты, часы, фото, отзывы, реквизиты.
// Чтобы сделать пример для другого сервиса, меняется только этот файл (и папка img).
window.BRAND = {
  name: 'Auto Paraugs',
  city: { lv: 'Rīgā', ru: 'в Риге' },
  slogan: {
    lv: 'Autoserviss ar garantiju. No ķēžu maiņas līdz dzinēja kapitālajam remontam.',
    ru: 'Автосервис с гарантией. От замены цепей до капитального ремонта двигателя.'
  },
  logo: 'img/logo.svg',
  favicon: 'img/logo.svg',
  phone: '+371 00 000 000',
  phoneShort: '00 000 000',
  tel: '+37100000000',
  whatsapp: '',
  address: 'Parauga iela 1, Rīga, LV-1000',
  mapQuery: 'Rīga',
  // Понедельник = 1. Время в минутах от полуночи, по Риге.
  // closedDates: дни, когда сервис закрыт (праздники, отпуск), например ['2026-12-24']. Спросить у клиента.
  hours: { days: [1, 2, 3, 4, 5], open: 540, close: 1080, closedDates: [] },

  // Пустая строка = на сайте пустое место с пометкой «уточняется». Не выдумывать.
  requisites: { legalName: '', regNo: '', legalAddress: '', email: '' },

  photos: {
    hero: 'img/pagalms.webp',
    engine: 'img/kedes-s.webp',
    reviews: 'img/uzlime.webp',
    building: 'img/eka.webp',
    works: [
      { src: 'img/kedes2.webp', w: 724, h: 892, alt: { lv: 'Atvērts dzinējs ar sadales ķēdēm', ru: 'Открытый двигатель с цепями ГРМ' } },
      { src: 'img/audi.webp', w: 1199, h: 1362, alt: { lv: 'Audi ar atvērtu motora pārsegu', ru: 'Audi с открытым капотом' } },
      { src: 'img/kedes.webp', w: 769, h: 884, alt: { lv: 'Sadales ķēžu mehānisms tuvplānā', ru: 'Механизм цепей ГРМ крупным планом' } },
      { src: 'img/uzlime2.webp', w: 800, h: 1200, alt: { lv: 'Uzlīme uz auto stikla', ru: 'Наклейка на стекле машины' } }
    ]
  },

  // Выдуманные отзывы для примера. На сайте помечены как пример.
  reviews: [
    { who: 'Klients A', lv: 'Ātri atrada vainu un saprotami paskaidroja, kas jāmaina.', ru: 'Быстро нашли неисправность и понятно объяснили, что менять.' },
    { who: 'Klients B', lv: 'Darbu izdarīja norunātajā termiņā. Cenu pateica pirms remonta.', ru: 'Сделали в оговорённый срок. Цену назвали до ремонта.' },
    { who: 'Klients C', lv: 'Pierakstījos WhatsApp, atbildēja tajā pašā dienā.', ru: 'Записался через WhatsApp, ответили в тот же день.' }
  ]
};
