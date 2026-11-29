// Всё, что принадлежит конкретному сервису: название, логотип, контакты, часы, фото, отзывы, реквизиты.
// Чтобы сделать пример для другого сервиса, меняется только этот файл (и папка img).
window.BRAND = {
  name: 'LS Autoserviss',
  city: { lv: 'Tukumā', ru: 'в Тукумсе' },
  slogan: {
    lv: 'Autoserviss ar garantiju. No ķēžu maiņas līdz dzinēja kapitālajam remontam.',
    ru: 'Автосервис с гарантией. От замены цепей до капитального ремонта двигателя.'
  },
  logo: 'img/logo.webp',
  favicon: 'img/favicon.png',
  phone: '+371 26 231 114',
  phoneShort: '26 231 114',
  tel: '+37126231114',
  whatsapp: '37126231114',
  address: 'Loka ceļš 3, Tukums, LV-3101',
  mapQuery: 'LS Autoserviss, Loka ceļš 3, Tukums',
  // Понедельник = 1. Время в минутах от полуночи, по Риге.
  // closedDates: дни, когда сервис закрыт (праздники, отпуск), например ['2026-12-24']. Спросить у клиента.
  hours: { days: [1, 2, 3, 4, 5], open: 540, close: 1080, closedDates: [] },
  rating: { value: 4.8, count: 33 },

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
      { src: 'img/uzlime2.webp', w: 800, h: 1200, alt: { lv: 'LS Autoserviss uzlīme uz auto stikla', ru: 'Наклейка LS Autoserviss на стекле машины' } }
    ]
  },

  // Дословно из Google Карт (27.11.2026). ru = наш перевод. До публикации нужно согласие клиента.
  reviews: [
    { who: 'Aleksandrs Kulakovs',
      lv: 'Ļoti atsaucīgs īpašnieks un kompetenta meistaru komanda. Gatavi jebkurā laikā pieņemt auto. Iesaku.',
      ru: 'Очень отзывчивый хозяин и грамотная команда мастеров. Готовы принять машину в любое время. Рекомендую.' },
    { who: 'Īsts Džeks',
      lv: 'Biju izbraukājis kādus desmit servisus un džeki manam audi nevarēja atrast vainu, šeit džeki diezgan ātri atkoda kas par problēmu. Tagad vislaik dzenu šeit, milzīgs paldies!',
      ru: 'Объездил с десяток сервисов, и там не могли найти неисправность моей Audi, а здесь ребята довольно быстро разобрались. Теперь езжу только сюда, огромное спасибо!' },
    { who: 'Aiva Saulīte',
      lv: 'Darbu izpilda, kārtīgi, norunātā termiņā. Atsaucīgi, izskaidro problēmas būtību. Lieliski. Paldies.',
      ru: 'Работу делают аккуратно и в оговорённый срок. Отзывчивые, объясняют, в чём проблема. Отлично. Спасибо.' },
    { who: 'Renaldas Milašius',
      lv: 'Es biju Latvijā un man vajadzēja veikt automašīnas apkopi. Viņi paveica patiešām lielisku darbu un par patiešām saprātīgu cenu. Ļoti iesaku!',
      ru: 'Я был в Латвии, и мне нужно было обслужить машину. Сделали действительно отличную работу и за разумную цену. Очень рекомендую!' }
  ]
};
