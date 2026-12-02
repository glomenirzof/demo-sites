// ВСЕ ЦЕНЫ САЙТА. Это ПРИМЕРЫ, а не цены LS Autoserviss.
// Ориентир по открытым прайсам Латвии (27.11.2026): knowledge/prices-lv-autoservice.md
// Чтобы поставить настоящие: замените число после from (евро, "от"). hour: true = цена за час.
window.PRICES = {
  groups: [
    { id: 'engine', icon: 'M8 18h6v-5h14v5h5l4 5h4v14h-6l-4 4H16l-4-6H8zM4 22v14M18 13V8m-5 0h12', items: [
      { id: 'chain', from: 250 },
      { id: 'belt', from: 120 },
      { id: 'engine', from: 40, hour: true },
      { id: 'overhaul', from: 600 },
      { id: 'oil', from: 20 },
      { id: 'pump', from: 50 },
      { id: 'gasket', from: 200 },
      { id: 'plugs', from: 20 },
      { id: 'turbo', from: 150 }
    ] },
    { id: 'susp', icon: 'M24 3v7M24 38v7M13 10h22M13 38h22M14 15l20 4-20 5 20 4-20 5', items: [
      { id: 'susp', from: 40, hour: true },
      { id: 'shocks', from: 60 },
      { id: 'arms', from: 30 },
      { id: 'joints', from: 20 },
      { id: 'bearing', from: 35 }
    ] },
    { id: 'diag', icon: 'M5 9h38v26H5zM17 42h14M24 35v7M10 23h7l4-8 6 15 4-7h7', items: [
      { id: 'scan', from: 20 },
      { id: 'lift', from: 10 }
    ] },
    { id: 'other', icon: 'M24 6a18 18 0 100 36 18 18 0 000-36zm0 11a7 7 0 100 14 7 7 0 000-14zM36 11a18 18 0 016 13', items: [
      { id: 'brakes', from: 60 },
      { id: 'clutch', from: 150 }
    ] }
  ]
};
