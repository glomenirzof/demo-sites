// Все тексты сайта: lv (латышский) и ru (русский). {name} и {city} берутся из brand.js.
window.TEXTS = {
  lv: {
    title: '{name}: dzinēja remonts {city}',
    desc: 'Autoserviss {city}: ķēžu un zobsiksnas maiņa, dzinēja remonts, piekare, datordiagnostika.',
    skip: 'Uz saturu',
    navServices: 'Pakalpojumi un cenas', mPrices: 'Cenas', navBook: 'Pieraksts', navReviews: 'Atsauksmes', navContacts: 'Kontakti', navFaq: 'Jautājumi',
    h1a: 'Dzinēja remonts', h1b: '{city}',
    toCalc: 'Aprēķināt cenu', writeWa: 'Rakstīt WhatsApp', call: 'Zvanīt',
    rating: '{v} no 5, {n} atsauksmes Google kartēs',
    openNow: 'Šobrīd atvērts līdz {t}',
    closedNow: 'Šobrīd slēgts. Atvērsim {when} {t}',
    today: 'šodien', tomorrow: 'rīt',
    onDay: ['svētdien', 'pirmdien', 'otrdien', 'trešdien', 'ceturtdien', 'piektdien', 'sestdien'],
    dayShort: ['Sv', 'P', 'O', 'T', 'C', 'Pk', 'S'],

    calcTitle: 'Izvēlieties darbus un redziet aptuveno summu',
    example: 'Cenas šajā lapā ir piemērs, nevis {name} cenrādis. Īsto cenu jautājiet pa tālruni vai WhatsApp.',
    groups: { engine: 'Dzinējs', susp: 'Piekare', diag: 'Diagnostika', other: 'Bremzes un sajūgs' },
    groupNote: {
      engine: 'Cenā tikai darbs, rezerves daļas atsevišķi.',
      susp: 'Cenā tikai darbs, rezerves daļas atsevišķi.',
      diag: 'Uzrakstiet, kas notiek ar auto, un atnāciet uz pārbaudi.',
      other: 'Cenā tikai darbs, rezerves daļas atsevišķi.'
    },
    from: 'no', perHour: 'st.',
    sheet: 'Jūsu darbu saraksts', sheetEmpty: 'Atzīmējiet darbus sarakstā. Šeit parādīsies summa.',
    total: 'Aptuveni kopā', totalNote: 'Tikai darbs. Piemēra cenas.',
    hourNote: 'Darbi ar stundas likmi summā ieskaitīti kā 1 stunda.',
    sendList: 'Nosūtīt sarakstu WhatsApp', toBook: 'Pierakstīties ar šo sarakstu', remove: 'Noņemt', clear: 'Notīrīt',
    works: ['darbs', 'darbi'],

    bookTitle: 'Auto čīkst, klab vai deg lampiņa?',
    bookLead: 'Aizpildiet, un sagatavosim gatavu ziņu. Jūs to nosūtīsiet WhatsApp paši.',
    fCar: 'Auto', fCarPh: 'Marka, modelis, gads',
    fWhat: 'Kas noticis', fWhatPh: 'Piemēram: klab no priekšas, braucot pa bedrēm',
    chips: ['Deg lampiņa', 'Sveša skaņa', 'Vibrācija', 'Neieslēdzas', 'Vajag apkopi'],
    fDay: 'Vēlamā diena', anyDay: 'Vienalga',
    dayNote: 'Laiku apstiprina serviss. Sestdien un svētdien slēgts.',
    preview: 'Tā izskatīsies jūsu ziņa', openWa: 'Atvērt WhatsApp', orCall: 'Vai zvaniet',
    msgHi: 'Labdien!', msgCar: 'Auto', msgWhat: 'Kas noticis', msgDay: 'Vēlamā diena', msgWorks: 'Darbi', msgTotal: 'Aptuveni kopā', msgExample: 'pēc piemēra cenām lapā',

    worksTitle: 'No mūsu servisa', zoom: 'Palielināt foto', close: 'Aizvērt',
    revTitle: 'Ko raksta klienti', revSource: 'atsauksme Google kartēs', revAll: 'Visas atsauksmes Google kartēs', translated: '',

    findTitle: 'Kā mūs atrast', weekdays: 'Pirmdiena–piektdiena', weekend: 'Sestdiena, svētdiena', closed: 'slēgts',
    route: 'Maršruts Google kartēs', waze: 'Atvērt Waze', showMap: 'Rādīt karti', mapNote: 'Karti ielādē Google, tikai pēc nospiešanas.',

    faqTitle: 'Bieži jautājumi',
    faq: [
      ['Kad jūs strādājat?', 'Pirmdienās–piektdienās no {open} līdz {close}. Sestdienās un svētdienās slēgts.'],
      ['Kā pierakstīties?', 'Aizpildiet pieraksta formu šajā lapā un nosūtiet ziņu WhatsApp, vai zvaniet.'],
      ['Cik maksās remonts?', 'Lapā redzamās cenas ir piemērs. Īsto cenu jautājiet pa tālruni vai WhatsApp, nosaucot auto un problēmu.'],
      ['Ko rakstīt ziņā?', 'Auto marku, modeli un gadu, kas notiek ar auto (skaņa, lampiņa panelī, vibrācija) un kura diena jums der.'],
      ['Ar ko jūs strādājat?', 'Galvenokārt ar dzinēju: ķēdes, zobsiksnas, apkope un remonts līdz kapitālajam. Arī piekare un datordiagnostika.'],
      ['Kur jūs atrodaties?', '{address}.']
    ],

    reqTitle: 'Rekvizīti', reqName: 'Uzņēmums', reqNo: 'Reģ. nr.', reqAddr: 'Juridiskā adrese', reqMail: 'E-pasts', tbd: 'jāprecizē',
    privacy: 'Privātuma politika', back: 'Atpakaļ uz sākumu',

    botOpen: 'Jautājumi', botTitle: 'Ātrās atbildes',
    botNote: 'Iepriekš sagatavotas atbildes. Tas nav cilvēks un nav mākslīgais intelekts.',
    botHello: 'Izvēlieties jautājumu vai uzrakstiet īsi.',
    botPh: 'Piemēram: cik maksā eļļas maiņa', botSend: 'Jautāt',
    botQ: { price: 'Cenas', hours: 'Darba laiks', addr: 'Adrese', book: 'Pieraksts' },
    botPrice: 'Piemēra cenas (nav īstais cenrādis) ir sadaļā «Pakalpojumi un cenas». Īsto cenu pajautājiet pa tālruni.',
    botOne: '{s}: {p}. Tā ir piemēra cena, tikai darbs. Īsto pajautājiet pa tālruni.',
    botHours: 'P.–Pk. {open}–{close}, S. un Sv. slēgts. {status}.',
    botAddr: '{address}.',
    botBook: 'Aizpildiet formu sadaļā «Pieraksts», un ziņa būs gatava nosūtīšanai WhatsApp.',
    botNone: 'Uz šo man nav sagatavotas atbildes. Lūdzu, zvaniet: {phone}.',
    botKw: {
      unknown: ['garant', 'evaku', 'kredīt', 'atlaid'],
      price: ['cen', 'maks', 'dārg'], hours: ['laik', 'strād', 'atvērt', 'slēgt', 'cikos', 'sestd', 'svētd'],
      addr: ['adres', 'kur ', 'atrast', 'karte', 'ceļš', 'maršrut'], book: ['pierak', 'pieteik', 'rinda', 'vizīt']
    },

    pTitle: 'Privātuma politika', pDraft: 'Melnraksts. Pirms publicēšanas jāpārbauda un jāaizpilda tukšās vietas.',
    p: [
      ['Pārzinis', 'req'],
      ['Kādus datus lapa vāc', 'Lapa neizmanto reģistrāciju, analītiku un reklāmas sīkdatnes. Pieraksta formā ierakstītais netiek saglabāts serverī: no tā jūsu ierīcē tiek sagatavota ziņa.'],
      ['WhatsApp un tālrunis', 'Ja nosūtāt ziņu vai zvanāt, mēs saņemam jūsu tālruņa numuru, vārdu profilā un ziņas saturu, lai atbildētu un vienotos par remontu. WhatsApp pakalpojumu nodrošina Meta ar saviem noteikumiem.'],
      ['Google karte', 'Karte tiek ielādēta tikai pēc jūsu nospiešanas. Tad Google saņem jūsu IP adresi un var izmantot sīkdatnes.'],
      ['Valodas izvēle', 'Izvēlētā valoda tiek saglabāta tikai jūsu pārlūkā.'],
      ['Glabāšanas termiņš', 'tbd'],
      ['Lapas mitinātājs', 'tbd'],
      ['Jūsu tiesības', 'Jūs varat lūgt piekļuvi saviem datiem, to labošanu vai dzēšanu. Sūdzību varat iesniegt Datu valsts inspekcijā (dvi.gov.lv).']
    ],
    s: {
      chain: ['Ķēžu maiņa', 'ķēd', 'ķēž'], belt: ['Zobsiksnas maiņa', 'siksn'], engine: ['Dzinēja apkope un remonts', 'dzinēj'],
      overhaul: ['Dzinēja kapitālais remonts', 'kapitāl'], oil: ['Eļļas un filtru maiņa', 'eļļ'], pump: ['Ūdens sūkņa maiņa', 'sūkn'],
      gasket: ['Bloka galvas blīves maiņa', 'blīv'], plugs: ['Aizdedzes vai kvēlsveču maiņa', 'svec', 'sveč'], turbo: ['Turbīnas maiņa', 'turb'],
      susp: ['Piekares remonts', 'piekar'], shocks: ['Amortizatoru maiņa (pāris)', 'amortiz'], arms: ['Sviru un bukšu maiņa', 'svir'],
      joints: ['Lodbalstu un stabilizatora atsaišu maiņa', 'lodbalst'], bearing: ['Rumbas gultņa maiņa', 'gultn', 'gultņ'],
      scan: ['Datordiagnostika', 'diagnost'], lift: ['Piekares pārbaude uz pacēlāja', 'pacēlāj'],
      brakes: ['Bremžu kluču un disku maiņa (viena ass)', 'brem'], clutch: ['Sajūga maiņa', 'sajūg']
    }
  },

  ru: {
    title: '{name}: ремонт двигателя {city}',
    desc: 'Автосервис {city}: замена цепей и ремня ГРМ, ремонт двигателя, подвеска, компьютерная диагностика.',
    skip: 'К содержимому',
    navServices: 'Услуги и цены', mPrices: 'Цены', navBook: 'Запись', navReviews: 'Отзывы', navContacts: 'Контакты', navFaq: 'Вопросы',
    h1a: 'Ремонт двигателя', h1b: '{city}',
    toCalc: 'Посчитать цену', writeWa: 'Написать в WhatsApp', call: 'Позвонить',
    rating: '{v} из 5, {n} отзыва в Google Картах',
    openNow: 'Сейчас открыто до {t}',
    closedNow: 'Сейчас закрыто. Откроем {when} в {t}',
    today: 'сегодня', tomorrow: 'завтра',
    onDay: ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу'],
    dayShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],

    calcTitle: 'Отметьте работы и увидите примерную сумму',
    example: 'Цены на этой странице взяты для примера, это не прайс {name}. Настоящую цену спрашивайте по телефону или в WhatsApp.',
    groups: { engine: 'Двигатель', susp: 'Подвеска', diag: 'Диагностика', other: 'Тормоза и сцепление' },
    groupNote: {
      engine: 'В цене только работа, запчасти отдельно.',
      susp: 'В цене только работа, запчасти отдельно.',
      diag: 'Напишите, что происходит с машиной, и приезжайте на проверку.',
      other: 'В цене только работа, запчасти отдельно.'
    },
    from: 'от', perHour: 'час',
    sheet: 'Ваш список работ', sheetEmpty: 'Отметьте работы в списке. Здесь появится сумма.',
    total: 'Примерно всего', totalNote: 'Только работа. Цены для примера.',
    hourNote: 'Работы с почасовой ставкой посчитаны как 1 час.',
    sendList: 'Отправить список в WhatsApp', toBook: 'Записаться с этим списком', remove: 'Убрать', clear: 'Очистить',
    works: ['работа', 'работы', 'работ'],

    bookTitle: 'Машина скрипит, стучит или горит лампочка?',
    bookLead: 'Заполните, и мы соберём готовое сообщение. Отправите его в WhatsApp сами.',
    fCar: 'Машина', fCarPh: 'Марка, модель, год',
    fWhat: 'Что случилось', fWhatPh: 'Например: стучит спереди на ямах',
    chips: ['Горит лампочка', 'Посторонний звук', 'Вибрация', 'Не заводится', 'Нужно обслуживание'],
    fDay: 'Удобный день', anyDay: 'Любой',
    dayNote: 'Время подтверждает сервис. В субботу и воскресенье закрыто.',
    preview: 'Так будет выглядеть ваше сообщение', openWa: 'Открыть WhatsApp', orCall: 'Или позвоните',
    msgHi: 'Здравствуйте!', msgCar: 'Машина', msgWhat: 'Что случилось', msgDay: 'Удобный день', msgWorks: 'Работы', msgTotal: 'Примерно всего', msgExample: 'по ценам-примерам с сайта',

    worksTitle: 'Из нашего сервиса', zoom: 'Увеличить фото', close: 'Закрыть',
    revTitle: 'Что пишут клиенты', revSource: 'отзыв в Google Картах', revAll: 'Все отзывы в Google Картах', translated: 'Перевод с латышского.',

    findTitle: 'Как нас найти', weekdays: 'Понедельник–пятница', weekend: 'Суббота, воскресенье', closed: 'закрыто',
    route: 'Маршрут в Google Картах', waze: 'Открыть Waze', showMap: 'Показать карту', mapNote: 'Карту загружает Google, только после нажатия.',

    faqTitle: 'Частые вопросы',
    faq: [
      ['Когда вы работаете?', 'С понедельника по пятницу с {open} до {close}. В субботу и воскресенье закрыто.'],
      ['Как записаться?', 'Заполните форму записи на этой странице и отправьте сообщение в WhatsApp или позвоните.'],
      ['Сколько будет стоить ремонт?', 'Цены на странице взяты для примера. Настоящую цену спрашивайте по телефону или в WhatsApp: назовите машину и проблему.'],
      ['Что писать в сообщении?', 'Марку, модель и год машины, что происходит (звук, лампочка на панели, вибрация) и какой день вам удобен.'],
      ['С чем вы работаете?', 'В основном с двигателем: цепи, ремни ГРМ, обслуживание и ремонт вплоть до капитального. Также подвеска и компьютерная диагностика.'],
      ['Где вы находитесь?', '{address}.']
    ],

    reqTitle: 'Реквизиты', reqName: 'Предприятие', reqNo: 'Рег. номер', reqAddr: 'Юридический адрес', reqMail: 'Эл. почта', tbd: 'уточняется',
    privacy: 'Политика конфиденциальности', back: 'Назад на главную',

    botOpen: 'Вопросы', botTitle: 'Быстрые ответы',
    botNote: 'Заранее заготовленные ответы. Это не человек и не искусственный интеллект.',
    botHello: 'Выберите вопрос или напишите коротко.',
    botPh: 'Например: сколько стоит замена масла', botSend: 'Спросить',
    botQ: { price: 'Цены', hours: 'Часы работы', addr: 'Адрес', book: 'Запись' },
    botPrice: 'Цены-примеры (не настоящий прайс) в разделе «Услуги и цены». Настоящую цену спросите по телефону.',
    botOne: '{s}: {p}. Это цена для примера, только работа. Настоящую спросите по телефону.',
    botHours: 'Пн–пт {open}–{close}, сб и вс закрыто. {status}.',
    botAddr: '{address}.',
    botBook: 'Заполните форму в разделе «Запись», и сообщение будет готово к отправке в WhatsApp.',
    botNone: 'На это у меня нет готового ответа. Пожалуйста, позвоните: {phone}.',
    botKw: {
      unknown: ['гарант', 'эвакуат', 'кредит', 'рассроч', 'скидк'],
      price: ['цен', 'стои', 'дорог', 'почём', 'почем'], hours: ['часы', 'работает', 'работаете', 'открыт', 'закрыт', 'во сколько', 'суббот', 'воскрес', 'график'],
      addr: ['адрес', 'где ', 'найти', 'карт', 'доехать', 'маршрут'], book: ['запис', 'очеред', 'визит']
    },

    pTitle: 'Политика конфиденциальности', pDraft: 'Черновик. Перед публикацией проверить и заполнить пустые места.',
    p: [
      ['Кто отвечает за данные', 'req'],
      ['Что собирает сайт', 'На сайте нет регистрации, аналитики и рекламных файлов cookie. Введённое в форме записи не сохраняется на сервере: из него на вашем устройстве собирается сообщение.'],
      ['WhatsApp и телефон', 'Если вы пишете или звоните, мы получаем ваш номер, имя в профиле и текст сообщения, чтобы ответить и договориться о ремонте. WhatsApp предоставляет компания Meta по своим правилам.'],
      ['Карта Google', 'Карта загружается только после вашего нажатия. Тогда Google получает ваш IP-адрес и может использовать cookie.'],
      ['Выбор языка', 'Выбранный язык сохраняется только в вашем браузере.'],
      ['Срок хранения', 'tbd'],
      ['Хостинг сайта', 'tbd'],
      ['Ваши права', 'Вы можете попросить доступ к своим данным, их исправление или удаление. Жалобу можно подать в Государственную инспекцию данных Латвии (dvi.gov.lv).']
    ],
    s: {
      chain: ['Замена цепей ГРМ', 'цеп'], belt: ['Замена ремня ГРМ', 'ремн', 'ремен'], engine: ['Обслуживание и ремонт двигателя', 'двигател', 'мотор'],
      overhaul: ['Капитальный ремонт двигателя', 'капитал', 'капремонт'], oil: ['Замена масла и фильтров', 'масл'], pump: ['Замена водяного насоса (помпы)', 'помп', 'насос'],
      gasket: ['Замена прокладки головки блока', 'проклад'], plugs: ['Замена свечей зажигания или накала', 'свеч'], turbo: ['Замена турбины', 'турб'],
      susp: ['Ремонт подвески', 'подвеск', 'ходов'], shocks: ['Замена амортизаторов (пара)', 'амортиз'], arms: ['Замена рычагов и сайлентблоков', 'рычаг', 'сайлент'],
      joints: ['Замена шаровых опор и стоек стабилизатора', 'шаров', 'стабилиз'], bearing: ['Замена ступичного подшипника', 'подшипн', 'ступиц'],
      scan: ['Компьютерная диагностика', 'диагност'], lift: ['Осмотр подвески на подъёмнике', 'подъёмник', 'подъемник'],
      brakes: ['Замена тормозных колодок и дисков (одна ось)', 'тормоз', 'колод'], clutch: ['Замена сцепления', 'сцеплен']
    }
  }
};
