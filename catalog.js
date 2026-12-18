/* ============================================================
   AETHER — shared catalog, departments and bilingual copy.
   Loaded by index.html and category.html before page scripts.
   ============================================================ */
(function () {
  'use strict';

  const PRODUCTS = {
    'aether-keys': {
      name: 'Keychron Q1 Pro', price: 199, img: 'assets/keychron-q1-pro.webp', cat: 'desk',
      tintA: '#ddd2f8', tintB: '#b9a6ee', tintInk: '#1d1733',
      tag: 'tagBest',
      meta: { en: 'Keychron · 75% wireless mechanical keyboard', ru: 'Keychron · беспроводная механика 75%' },
      type: { en: 'Mechanical keyboard', ru: 'Механическая клавиатура' },
      alt: { en: 'Keychron Q1 Pro 75% mechanical keyboard with RGB backlight and rotary knob', ru: 'Механическая клавиатура Keychron Q1 Pro 75% с RGB-подсветкой и колёсиком' },
      desc: {
        en: 'A full aluminium 75% keyboard with gasket mount, hot-swap Gateron Jupiter switches and double-shot PBT keycaps. Wired, Bluetooth or 2.4 GHz — it types like rain on a window.',
        ru: 'Цельнометаллическая 75% клавиатура с gasket-mount, hot-swap переключателями Gateron Jupiter и кейкапами из двойного PBT. Кабель, Bluetooth или 2,4 ГГц — печатает как дождь по стеклу.'
      },
      chipA: { en: 'Hot-swap', ru: 'Hot-swap' },
      chipB: { en: '75%', ru: '75%' },
      chipBLabel: { en: 'layout', ru: 'формат' },
      keywords: 'keychron q1 pro keyboard mechanical клавиатура клавиши печать hot-swap 75% wireless desk стол',
      specs: [
        ['Layout', '75% · 81 keys', '75% · 81 клавиша'],
        ['Switches', 'Gateron Jupiter · hot-swap', 'Gateron Jupiter · hot-swap'],
        ['Keycaps', 'Double-shot PBT', 'Двойной PBT'],
        ['Connection', 'USB-C · Bluetooth 5.1 · 2.4 GHz', 'USB-C · Bluetooth 5.1 · 2,4 ГГц'],
        ['Battery', '4000 mAh', '4000 мА·ч'],
        ['Weight', '1.7 kg aluminium', '1,7 кг алюминий']
      ]
    },
    'aether-book': {
      name: 'MacBook Air 13″', price: 999, img: 'assets/macbook-air.webp', cat: 'computing',
      tintA: '#cfe1ff', tintB: '#9cbbf3', tintInk: '#101a2e',
      tag: 'tagNew',
      meta: { en: 'Apple · 13.6″ laptop · Sky Blue', ru: 'Apple · ноутбук 13,6″ · Sky Blue' },
      type: { en: '13-inch laptop', ru: 'Ноутбук 13″' },
      alt: { en: 'MacBook Air 13-inch with M4 chip in Sky Blue', ru: 'Ноутбук MacBook Air 13 дюймов с чипом M4 в цвете Sky Blue' },
      desc: {
        en: 'The M4 MacBook Air in Sky Blue: a 13.6-inch Liquid Retina display, 16 GB of unified memory and a fanless body that weighs just 1.24 kg. Up to 18 hours of battery — it outlasts the workday and the flight after it.',
        ru: 'MacBook Air с чипом M4 в цвете Sky Blue: 13,6-дюймовый дисплей Liquid Retina, 16 ГБ объединённой памяти и безвентиляторный корпус весом всего 1,24 кг. До 18 часов автономности — переживёт и рабочий день, и перелёт после него.'
      },
      chipA: { en: 'Apple M4', ru: 'Apple M4' },
      chipB: { en: '18h', ru: '18 ч' },
      chipBLabel: { en: 'battery', ru: 'автономность' },
      keywords: 'macbook air apple laptop notebook ноутбук m4 sky blue компьютер display экран',
      specs: [
        ['Display', '13.6″ Liquid Retina · 500 nits', '13,6″ Liquid Retina · 500 нит'],
        ['Chip', 'Apple M4 · 10-core CPU', 'Apple M4 · 10 ядер CPU'],
        ['Memory', '16 GB unified', '16 ГБ объединённой'],
        ['Storage', '256 GB SSD', '256 ГБ SSD'],
        ['Battery', 'Up to 18 h', 'До 18 ч'],
        ['Weight', '1.24 kg', '1,24 кг']
      ]
    },
    'aether-one': {
      name: 'AirPods Max', price: 549, img: 'assets/airpods-max.webp', cat: 'audio',
      tintA: '#dbd0fb', tintB: '#a58eea', tintInk: '#1c1238',
      tag: 'tagPick',
      meta: { en: 'Apple · Over-ear headphones · Purple', ru: 'Apple · полноразмерные наушники · Фиолетовый' },
      type: { en: 'Over-ear headphones', ru: 'Полноразмерные наушники' },
      alt: { en: 'AirPods Max over-ear headphones in Purple', ru: 'Полноразмерные наушники AirPods Max в фиолетовом цвете' },
      desc: {
        en: '40-mm Apple-designed dynamic drivers, Active Noise Cancellation and Personalized Spatial Audio in a knit-mesh canopy of anodised aluminium. USB-C charging, 20 hours of playback and a Purple finish that looks different in every light.',
        ru: '40-миллиметровые динамики Apple, активное шумоподавление и персонализированный пространственный звук в корпусе из анодированного алюминия с плетёной сеткой. Зарядка USB-C, 20 часов работы и фиолетовый цвет, который выглядит по-новому в каждом свете.'
      },
      chipA: { en: 'Active Noise Cancellation', ru: 'Активное шумоподавление' },
      chipB: { en: '20h', ru: '20 ч' },
      chipBLabel: { en: 'playback', ru: 'работа' },
      keywords: 'airpods max apple headphones audio наушники звук spatial anc wireless фиолетовый purple',
      specs: [
        ['Driver', '40-mm Apple dynamic', '40-мм динамик Apple'],
        ['ANC', 'Active Noise Cancellation', 'Активное шумоподавление'],
        ['Audio', 'Personalized Spatial Audio', 'Пространственный звук'],
        ['Playback', 'Up to 20 h · ANC on', 'До 20 ч · с ANC'],
        ['Charging', 'USB-C · Fast Fuel 5 min → 1.5 h', 'USB-C · 5 мин → 1,5 ч'],
        ['Weight', '384.8 g', '384,8 г']
      ]
    },
    'aether-mouse': {
      name: 'G Pro X Superlight 2', price: 159, img: 'assets/superlight-2.webp', cat: 'desk',
      tintA: '#fcd6e7', tintB: '#f0a9ca', tintInk: '#331426',
      tag: 'tagPro',
      meta: { en: 'Logitech G · Wireless gaming mouse · Magenta', ru: 'Logitech G · беспроводная игровая мышь · Magenta' },
      type: { en: 'Wireless gaming mouse', ru: 'Беспроводная игровая мышь' },
      alt: { en: 'Logitech G Pro X Superlight 2 wireless mouse in Magenta', ru: 'Беспроводная мышь Logitech G Pro X Superlight 2 в цвете Magenta' },
      desc: {
        en: '60 grams of pure speed. The HERO 2 sensor, LIGHTFORCE hybrid switches and LIGHTSPEED wireless in a shell that disappears in your hand. Up to 95 hours on a charge, USB-C, and a Magenta finish that stands out on any desk.',
        ru: '60 граммов чистой скорости. Сенсор HERO 2, гибридные переключатели LIGHTFORCE и беспроводная связь LIGHTSPEED в корпусе, который исчезает в руке. До 95 часов работы, USB-C и цвет Magenta, который выделяется на любом столе.'
      },
      chipA: { en: 'HERO 2 sensor', ru: 'Сенсор HERO 2' },
      chipB: { en: '95h', ru: '95 ч' },
      chipBLabel: { en: 'battery', ru: 'автономность' },
      keywords: 'logitech g pro x superlight 2 mouse wireless мышь gaming magenta desk стол hero lightspeed',
      specs: [
        ['Sensor', 'HERO 2 · 32K DPI', 'HERO 2 · 32K DPI'],
        ['Polling', '2,000 Hz LIGHTSPEED', '2000 Гц LIGHTSPEED'],
        ['Switches', 'LIGHTFORCE hybrid', 'Гибридные LIGHTFORCE'],
        ['Weight', '60 g', '60 г'],
        ['Battery', 'Up to 95 h', 'До 95 ч'],
        ['Connection', 'LIGHTSPEED · USB-C', 'LIGHTSPEED · USB-C']
      ]
    },
    'aether-mic': {
      name: 'Razer Seiren V3 Chroma', price: 99, img: 'assets/razer-seiren.webp', cat: 'audio',
      tintA: '#fad0db', tintB: '#eb9fb4', tintInk: '#33131d',
      tag: 'tagStudio',
      meta: { en: 'Razer · USB-C condenser microphone · Quartz Pink', ru: 'Razer · USB-C конденсаторный микрофон · Quartz Pink' },
      type: { en: 'Condenser microphone', ru: 'Конденсаторный микрофон' },
      alt: { en: 'Razer Seiren V3 Chroma USB condenser microphone in Quartz Pink with RGB underglow', ru: 'USB-микрофон Razer Seiren V3 Chroma в цвете Quartz Pink с RGB-подсветкой' },
      desc: {
        en: 'A broadcast-ready USB-C condenser with a supercardioid pickup pattern, 24-bit/96 kHz capture and Chroma RGB underglow. Tap to mute, plug in, and sound like the studio you deserve.',
        ru: 'USB-C конденсаторный микрофон вещательного уровня: суперкардиоидная направленность, запись 24 бит/96 кГц и RGB-подсветка Chroma. Коснитесь корпуса, чтобы выключить микрофон, — и звучите как студия, которой достойны.'
      },
      chipA: { en: 'Supercardioid', ru: 'Суперкардиоида' },
      chipB: { en: '24-bit', ru: '24 бит' },
      chipBLabel: { en: 'recording', ru: 'запись' },
      keywords: 'razer seiren v3 chroma microphone mic audio микрофон запись стрим подкаст студия quartz pink rgb usb',
      specs: [
        ['Capsule', 'Condenser', 'Конденсаторный'],
        ['Pattern', 'Supercardioid', 'Суперкардиоида'],
        ['Resolution', '24-bit · 96 kHz', '24 бит · 96 кГц'],
        ['Lighting', 'Chroma RGB underglow', 'RGB-подсветка Chroma'],
        ['Mute', 'Tap-to-mute · LED', 'Касание · LED-индикатор'],
        ['Connection', 'USB-C', 'USB-C']
      ]
    },
    'aether-core': {
      name: 'NZXT Player: Three', price: 2199, img: 'assets/nzxt-player-three.webp', cat: 'computing',
      tintA: '#cbd2fb', tintB: '#97a3f0', tintInk: '#12163a',
      tag: 'tagPick',
      meta: { en: 'NZXT · Gaming desktop · RTX 4070 Ti', ru: 'NZXT · игровой десктоп · RTX 4070 Ti' },
      type: { en: 'Gaming desktop', ru: 'Игровой десктоп' },
      alt: { en: 'NZXT Player: Three gaming desktop with tempered glass panel and RGB fans', ru: 'Игровой десктоп NZXT Player: Three со стеклянной панелью и RGB-вентиляторами' },
      desc: {
        en: 'A ready-to-run NZXT build in the H7 Elite glass case: Intel Core i7-13700K, GeForce RTX 4070 Ti, 32 GB of DDR5 and a 280 mm liquid cooler. Quiet under load, fast in everything, and easy to upgrade for years.',
        ru: 'Готовый ПК NZXT в корпусе H7 Elite со стеклом: Intel Core i7-13700K, GeForce RTX 4070 Ti, 32 ГБ DDR5 и 280-мм жидкостное охлаждение. Тихий под нагрузкой, быстрый во всём и простой в апгрейде на годы вперёд.'
      },
      chipA: { en: 'RTX 4070 Ti', ru: 'RTX 4070 Ti' },
      chipB: { en: '32GB', ru: '32 ГБ' },
      chipBLabel: { en: 'RAM', ru: 'ОЗУ' },
      keywords: 'nzxt player three desktop computer pc компьютер игровой десктоп rtx 4070 ti intel core i7 gaming',
      specs: [
        ['Processor', 'Intel Core i7-13700K · 16 cores', 'Intel Core i7-13700K · 16 ядер'],
        ['Graphics', 'GeForce RTX 4070 Ti · 12 GB', 'GeForce RTX 4070 Ti · 12 ГБ'],
        ['Memory', '32 GB DDR5', '32 ГБ DDR5'],
        ['Storage', '1 TB NVMe SSD', '1 ТБ NVMe SSD'],
        ['Cooling', '280 mm liquid AIO', '280-мм СВО'],
        ['Case', 'NZXT H7 Elite · tempered glass', 'NZXT H7 Elite · закалённое стекло']
      ]
    },
    'aether-view': {
      name: 'Apple Studio Display', price: 1599, img: 'assets/studio-display.webp', cat: 'computing',
      tintA: '#cfe0fb', tintB: '#a3b9f2', tintInk: '#101b30',
      tag: '',
      meta: { en: 'Apple · 27-inch 5K display · Silver', ru: 'Apple · 27-дюймовый 5K монитор · Серебристый' },
      type: { en: '27-inch 5K display', ru: '27-дюймовый 5K монитор' },
      alt: { en: 'Apple Studio Display 27-inch 5K monitor with tilt-adjustable stand', ru: '27-дюймовый 5K монитор Apple Studio Display на регулируемой подставке' },
      desc: {
        en: 'A 27-inch 5K Retina display with 600 nits, P3 wide colour and a 12 MP Center Stage camera. One Thunderbolt cable charges your Mac, carries the picture and lets the six-speaker system do the rest.',
        ru: '27-дюймовый 5K Retina дисплей с яркостью 600 нит, охватом P3 и 12-мегапиксельной камерой Center Stage. Один кабель Thunderbolt заряжает Mac, передаёт картинку, а остальное делает система из шести динамиков.'
      },
      chipA: { en: '5K Retina', ru: '5K Retina' },
      chipB: { en: '600', ru: '600' },
      chipBLabel: { en: 'nits', ru: 'нит' },
      keywords: 'apple studio display monitor screen монитор экран 5k retina thunderbolt computing',
      specs: [
        ['Panel', '27″ 5K Retina · 5120×2880', '27″ 5K Retina · 5120×2880'],
        ['Brightness', '600 nits', '600 нит'],
        ['Colour', 'P3 wide colour · 1B colours', 'Охват P3 · 1 млрд цветов'],
        ['Refresh', '60 Hz', '60 Гц'],
        ['Ports', 'Thunderbolt 3 (96 W) · 3× USB-C', 'Thunderbolt 3 (96 Вт) · 3× USB-C'],
        ['Extras', '12 MP Center Stage · 6 speakers', '12 МП Center Stage · 6 динамиков']
      ]
    },
    'aether-buds': {
      name: 'Beats Fit Pro', price: 199, img: 'assets/beats-fit-pro.webp', cat: 'audio',
      tintA: '#e6d6fb', tintB: '#bba3f2', tintInk: '#1f1338',
      tag: 'tagBest',
      meta: { en: 'Beats · Wireless earbuds · Stone Purple', ru: 'Beats · беспроводные наушники · Stone Purple' },
      type: { en: 'Wireless earbuds', ru: 'Беспроводные наушники' },
      alt: { en: 'Beats Fit Pro wireless earbuds with wingtips in Stone Purple', ru: 'Беспроводные наушники Beats Fit Pro с амбушюрами-крылышками в цвете Stone Purple' },
      desc: {
        en: 'Flexible wingtips keep them locked in during any workout, while the Apple H1 chip, Active Noise Cancelling and Spatial Audio make every session sound bigger. IPX4 sweat resistance, USB-C and 24 hours with the case.',
        ru: 'Гибкие крылышки-фиксаторы удерживают наушники в любой тренировке, а чип Apple H1, активное шумоподавление и пространственный звук делают каждую сессию масштабнее. Защита IPX4, USB-C и 24 часа вместе с кейсом.'
      },
      chipA: { en: 'Apple H1 chip', ru: 'Чип Apple H1' },
      chipB: { en: '24h', ru: '24 ч' },
      chipBLabel: { en: 'with case', ru: 'с кейсом' },
      keywords: 'beats fit pro earbuds buds wireless наушники вкладыши apple h1 stone purple спорт тренировка audio',
      specs: [
        ['Chip', 'Apple H1', 'Apple H1'],
        ['ANC', 'Active Noise Cancelling', 'Активное шумоподавление'],
        ['Playback', '6 h · 24 h with case', '6 ч · 24 ч с кейсом'],
        ['Charging', 'USB-C · Fast Fuel 5 min → 1 h', 'USB-C · 5 мин → 1 ч'],
        ['Water resistance', 'IPX4 · sweat resistant', 'IPX4 · защита от пота'],
        ['Weight', '5.6 g per bud', '5,6 г каждый']
      ]
    }
  };

  /* --- extended catalogue: six more objects for AW26 --- */
  Object.assign(PRODUCTS, {
    'aether-sony': {
      name: 'Sony WH-1000XM5', price: 399, img: 'assets/sony-wh1000xm5.webp', cat: 'audio',
      tintA: '#d6d4fb', tintB: '#9a9bf0', tintInk: '#15153a',
      tag: 'tagBest',
      meta: { en: 'Sony · Wireless noise-cancelling headphones · Black', ru: 'Sony · беспроводные наушники с шумоподавлением · Чёрный' },
      type: { en: 'Noise-cancelling headphones', ru: 'Наушники с шумоподавлением' },
      alt: { en: 'Sony WH-1000XM5 wireless over-ear headphones with noise cancelling in Black', ru: 'Беспроводные полноразмерные наушники Sony WH-1000XM5 с шумоподавлением в чёрном цвете' },
      desc: {
        en: 'Eight microphones and two processors cancel more noise than ever, while 30-mm carbon-fibre drivers keep every detail intact. Plush synthetic leather, 30 hours of battery and a featherweight 250 g build — the reference for long-haul silence.',
        ru: 'Восемь микрофонов и два процессора подавляют больше шума, чем когда-либо, а 30-миллиметровые углеволоконные драйверы сохраняют каждую деталь. Мягкая экокожа, 30 часов автономности и вес всего 250 г — эталон тишины в долгой дороге.'
      },
      chipA: { en: 'Adaptive ANC', ru: 'Адаптивный ANC' },
      chipB: { en: '30h', ru: '30 ч' },
      chipBLabel: { en: 'battery', ru: 'автономность' },
      keywords: 'sony wh-1000xm5 wh1000xm5 headphones wireless наушники шумоподавление anc audio sound bluetooth black',
      specs: [
        ['Driver', '30-mm carbon-fibre dome', '30-мм купол из углеволокна'],
        ['Noise cancelling', '8 mics · dual processor · Auto NC', '8 микрофонов · 2 процессора · Auto NC'],
        ['Playback', 'Up to 30 h · 3 min → 3 h', 'До 30 ч · 3 мин → 3 ч'],
        ['Codecs', 'LDAC · AAC · SBC', 'LDAC · AAC · SBC'],
        ['Connection', 'Bluetooth 5.2 · multipoint · 3.5 mm', 'Bluetooth 5.2 · мультипоинт · 3,5 мм'],
        ['Weight', '250 g', '250 г']
      ]
    },
    'aether-ipad': {
      name: 'iPad Air 11″ M2', price: 599, img: 'assets/ipad-air.webp', cat: 'computing',
      tintA: '#d2e6fb', tintB: '#9dc5f2', tintInk: '#0f1f36',
      tag: 'tagNew',
      meta: { en: 'Apple · 11-inch tablet · 128 GB Wi-Fi · Blue', ru: 'Apple · планшет 11″ · 128 ГБ Wi-Fi · Синий' },
      type: { en: '11-inch tablet', ru: 'Планшет 11″' },
      alt: { en: 'iPad Air 11-inch with M2 chip in Blue', ru: 'Планшет iPad Air 11 дюймов с чипом M2 в синем цвете' },
      desc: {
        en: 'The M2 iPad Air in 11 inches: a Liquid Retina display, a 12 MP Centre Stage camera on both sides and support for Apple Pencil Pro. Fast enough for editing, light enough to forget in a bag — and finally dressed in Blue.',
        ru: 'iPad Air с чипом M2 в 11 дюймах: дисплей Liquid Retina, 12-мегапиксельные камеры Center Stage с обеих сторон и поддержка Apple Pencil Pro. Достаточно быстрый для монтажа, достаточно лёгкий, чтобы забыть о нём в сумке, — и наконец в синем цвете.'
      },
      chipA: { en: 'Apple M2', ru: 'Apple M2' },
      chipB: { en: '11″', ru: '11″' },
      chipBLabel: { en: 'display', ru: 'экран' },
      keywords: 'ipad air apple tablet планшет m2 blue синий pencil стилус computing экран',
      specs: [
        ['Display', '11″ Liquid Retina · 500 nits', '11″ Liquid Retina · 500 нит'],
        ['Chip', 'Apple M2 · 8-core CPU', 'Apple M2 · 8 ядер CPU'],
        ['Storage', '128 GB', '128 ГБ'],
        ['Camera', '12 MP wide · 12 MP landscape front', '12 МП основная · 12 МП фронтальная'],
        ['Pencil', 'Apple Pencil Pro · USB-C', 'Apple Pencil Pro · USB-C'],
        ['Battery', 'Up to 10 h · USB-C', 'До 10 ч · USB-C']
      ]
    },
    'aether-mini': {
      name: 'Mac mini M4', price: 599, img: 'assets/mac-mini-m4.webp', cat: 'computing',
      tintA: '#e2e0fb', tintB: '#b1acef', tintInk: '#18153a',
      tag: 'tagPick',
      meta: { en: 'Apple · Compact desktop computer · M4 · Silver', ru: 'Apple · компактный настольный компьютер · M4 · Серебристый' },
      type: { en: 'Compact desktop', ru: 'Компактный десктоп' },
      alt: { en: 'Apple Mac mini with M4 chip in Silver', ru: 'Компактный компьютер Apple Mac mini с чипом M4 в серебристом цвете' },
      desc: {
        en: 'A 12.7-centimetre square that outruns desktops four times its size. The M4 chip, 16 GB of unified memory and front-facing USB-C and headphone ports, wrapped in a near-silent recycled aluminium shell that sips power.',
        ru: 'Квадрат 12,7 сантиметра, обгоняющий десктопы в четыре раза крупнее. Чип M4, 16 ГБ объединённой памяти и USB-C с разъёмом для наушников на передней панели — в почти бесшумном корпусе из переработанного алюминия.'
      },
      chipA: { en: 'Apple M4', ru: 'Apple M4' },
      chipB: { en: '16GB', ru: '16 ГБ' },
      chipBLabel: { en: 'unified memory', ru: 'памяти' },
      keywords: 'mac mini apple desktop m4 computer компьютер десктоп мини silver computing',
      specs: [
        ['Chip', 'Apple M4 · 10-core CPU · 10-core GPU', 'Apple M4 · 10 ядер CPU · 10 ядер GPU'],
        ['Memory', '16 GB unified', '16 ГБ объединённой'],
        ['Storage', '256 GB SSD', '256 ГБ SSD'],
        ['Ports', '2× USB-C · 3× Thunderbolt 4 · HDMI · Ethernet', '2× USB-C · 3× Thunderbolt 4 · HDMI · Ethernet'],
        ['Networking', 'Wi-Fi 6E · Bluetooth 5.3', 'Wi-Fi 6E · Bluetooth 5.3'],
        ['Size', '12.7 × 12.7 × 5.0 cm', '12,7 × 12,7 × 5,0 см']
      ]
    },
    'aether-mx': {
      name: 'Logitech MX Master 3S', price: 99, img: 'assets/mx-master-3s.webp', cat: 'desk',
      tintA: '#fbd9e4', tintB: '#eda3bf', tintInk: '#33131f',
      tag: 'tagPro',
      meta: { en: 'Logitech · Wireless performance mouse · Graphite', ru: 'Logitech · беспроводная мышь для работы · Графит' },
      type: { en: 'Wireless performance mouse', ru: 'Беспроводная мышь' },
      alt: { en: 'Logitech MX Master 3S wireless performance mouse in Graphite', ru: 'Беспроводная мышь Logitech MX Master 3S в графитовом цвете' },
      desc: {
        en: 'The sculpted icon, now quieter: Quiet Click switches cut noise by 90%, while the 8,000 DPI Darkfield sensor tracks on glass. MagSpeed scrolling flies through 1,000 lines a second, and one charge lasts 70 days.',
        ru: 'Культовая эргономика — теперь тише: переключатели Quiet Click снижают шум на 90%, а сенсор Darkfield на 8 000 DPI работает даже по стеклу. Колесо MagSpeed пролистывает 1 000 строк в секунду, а одного заряда хватает на 70 дней.'
      },
      chipA: { en: '8K DPI Darkfield', ru: '8K DPI Darkfield' },
      chipB: { en: '70d', ru: '70 дн.' },
      chipBLabel: { en: 'battery', ru: 'работа' },
      keywords: 'logitech mx master 3s mouse wireless мышь desk стол ergonomic графит bluetooth',
      specs: [
        ['Sensor', 'Darkfield · 200–8,000 DPI', 'Darkfield · 200–8000 DPI'],
        ['Buttons', '7 programmable · MagSpeed wheel', '7 программируемых · колесо MagSpeed'],
        ['Connection', 'Bluetooth · Logi Bolt USB-C receiver', 'Bluetooth · USB-C приёмник Logi Bolt'],
        ['Battery', 'Up to 70 days · 1 min → 3 h', 'До 70 дней · 1 мин → 3 ч'],
        ['Compatibility', 'Windows · macOS · Linux · iPadOS', 'Windows · macOS · Linux · iPadOS'],
        ['Weight', '141 g', '141 г']
      ]
    },
    'aether-marshall': {
      name: 'Marshall Emberton II', price: 169, img: 'assets/marshall-emberton.webp', cat: 'audio',
      tintA: '#f9dccb', tintB: '#eba98a', tintInk: '#341708',
      tag: 'tagNew',
      meta: { en: 'Marshall · Portable Bluetooth speaker · Black & Brass', ru: 'Marshall · портативная Bluetooth-колонка · Black & Brass' },
      type: { en: 'Portable speaker', ru: 'Портативная колонка' },
      alt: { en: 'Marshall Emberton II portable Bluetooth speaker in Black and Brass', ru: 'Портативная Bluetooth-колонка Marshall Emberton II в чёрном цвете с латунными деталями' },
      desc: {
        en: 'True Stereophonic sound from a palm-sized brick that plays for 30+ hours. Two 2-inch full-range drivers and passive radiators deliver 360° audio, IP67 keeps it dust- and waterproof, and Stack Mode pairs as many as you can carry.',
        ru: 'Объёмный звук True Stereophonic из колонки размером с ладонь, которая играет больше 30 часов. Два 2-дюймовых широкополосных динамика и пассивные излучатели дают звук на 360°, защита IP67 не боится пыли и воды, а режим Stack Mode объединяет столько колонок, сколько унесёте.'
      },
      chipA: { en: 'True Stereophonic', ru: 'True Stereophonic' },
      chipB: { en: '30h+', ru: '30 ч+' },
      chipBLabel: { en: 'playback', ru: 'работа' },
      keywords: 'marshall emberton ii speaker bluetooth колонка акустика portable audio музыка black brass',
      specs: [
        ['Drivers', '2× 2″ full-range · 2 passive radiators', '2× 2″ широкополосных · 2 пассивных излучателя'],
        ['Power', '2× 10 W Class-D amplifiers', '2× 10 Вт усилителя класса D'],
        ['Playback', '30+ hours per charge', 'Более 30 часов'],
        ['Charging', 'USB-C · 3 h full · 20 min → 4 h', 'USB-C · 3 ч полная · 20 мин → 4 ч'],
        ['Water resistance', 'IP67 · dust & waterproof', 'IP67 · пыле- и водонепроницаемость'],
        ['Weight', '700 g', '700 г']
      ]
    },
    'aether-deck': {
      name: 'Elgato Stream Deck MK.2', price: 149, img: 'assets/stream-deck.webp', cat: 'desk',
      tintA: '#f6d7ee', tintB: '#e3a4d3', tintInk: '#321033',
      tag: 'tagStudio',
      meta: { en: 'Elgato · 15-key studio controller · Black', ru: 'Elgato · студийный контроллер на 15 клавиш · Чёрный' },
      type: { en: 'Studio controller', ru: 'Студийный контроллер' },
      alt: { en: 'Elgato Stream Deck MK.2 studio controller with 15 customizable LCD keys', ru: 'Студийный контроллер Elgato Stream Deck MK.2 с 15 настраиваемыми LCD-клавишами' },
      desc: {
        en: 'Fifteen tactile LCD keys that trigger scenes, mics, lights and macros with one tap. Swap the faceplate in seconds, tilt it to your angle, and let Stream Deck plugins run the whole studio while you stay on camera.',
        ru: 'Пятнадцать тактильных LCD-клавиш, которые запускают сцены, микрофоны, свет и макросы одним нажатием. Сменная панель меняется за секунды, подставка регулирует угол, а плагины Stream Deck управляют всей студией, пока вы в кадре.'
      },
      chipA: { en: '15 LCD keys', ru: '15 LCD-клавиш' },
      chipB: { en: '1 tap', ru: '1 касание' },
      chipBLabel: { en: 'per scene', ru: 'на сцену' },
      keywords: 'elgato stream deck mk2 controller стрим студия кнопки макросы streaming studio desk стол',
      specs: [
        ['Keys', '15 customizable LCD keys', '15 настраиваемых LCD-клавиш'],
        ['Connection', 'USB-C · detachable 1.5 m cable', 'USB-C · съёмный кабель 1,5 м'],
        ['Mounting', 'Adjustable stand · 45° / 0°', 'Регулируемая подставка · 45° / 0°'],
        ['Faceplates', 'Swappable · magnetic', 'Сменные · магнитные'],
        ['Software', 'Stream Deck 6 · 100+ plugins', 'Stream Deck 6 · 100+ плагинов'],
        ['Size', '118 × 84 × 25 mm', '118 × 84 × 25 мм']
      ]
    }
  });

  const ORDER    = ['aether-keys', 'aether-book', 'aether-one', 'aether-mouse', 'aether-sony', 'aether-ipad', 'aether-mic', 'aether-mx', 'aether-core', 'aether-view', 'aether-marshall', 'aether-buds', 'aether-mini', 'aether-deck'];
  const POPULAR  = ['aether-keys', 'aether-book', 'aether-one', 'aether-ipad', 'aether-sony', 'aether-mouse'];
  const FEATURED = ['aether-keys', 'aether-book', 'aether-one', 'aether-sony', 'aether-mouse', 'aether-ipad', 'aether-mic', 'aether-mx', 'aether-marshall', 'aether-mini'];

  /* Departments — shared by bento tiles, footer and category pages */
  const CATS = {
    audio: {
      key: 'audio', num: '01', icon: 'headphones',
      img: 'assets/airpods-max.webp',
      tintA: '#dbd0fb', tintB: '#a58eea', tintInk: '#1c1238',
      title: { en: 'Listen <em>closer.</em>', ru: 'Слушайте <em>внимательнее.</em>' },
      short: { en: 'Audio', ru: 'Аудио' },
      lede: {
        en: 'Headphones, earbuds, microphones and speakers tuned for detail — the gear we reach for when the room needs to disappear.',
        ru: 'Наушники, вкладыши, микрофоны и акустика, настроенные на детали, — техника, к которой тянется рука, когда хочется, чтобы комната исчезла.'
      },
      note: { en: 'Selected for silence, staging and long listening sessions.', ru: 'Выбрано за тишину, сцену и долгие сессии прослушивания.' }
    },
    computing: {
      key: 'computing', num: '02', icon: 'laptop',
      img: 'assets/macbook-air.webp',
      tintA: '#cfe1ff', tintB: '#9cbbf3', tintInk: '#101a2e',
      title: { en: 'Work <em>lighter.</em>', ru: 'Работайте <em>легче.</em>' },
      short: { en: 'Computing', ru: 'Компьютеры' },
      lede: {
        en: 'Laptops, desktops and displays that carry the heavy load quietly. Silent fans, colour-true panels and batteries that outlast the day.',
        ru: 'Ноутбуки, десктопы и мониторы, которые тихо несут тяжёлую нагрузку. Тихие кулеры, честные матрицы и батареи, которых хватает дольше рабочего дня.'
      },
      note: { en: 'Machines we benchmark, open up and live with for months.', ru: 'Машины, которые мы тестируем, разбираем и месяцами используем сами.' }
    },
    desk: {
      key: 'desk', num: '03', icon: 'keyboard',
      img: 'assets/keychron-q1-pro.webp',
      tintA: '#e2d8fb', tintB: '#b9a6ee', tintInk: '#1d1733',
      title: { en: 'Own the <em>desk.</em>', ru: 'Соберите <em>стол.</em>' },
      short: { en: 'Desk', ru: 'Рабочий стол' },
      lede: {
        en: 'Keyboards, mice and control surfaces with real switches, honest materials and the kind of feel that makes eight hours fly by.',
        ru: 'Клавиатуры, мыши и панели управления с настоящими переключателями, честными материалами и ощущением, с которым восемь часов пролетают незаметно.'
      },
      note: { en: 'Tools that earn their place on the desk every single day.', ru: 'Инструменты, которые каждый день подтверждают своё место на столе.' }
    }
  };

  const SPEC_RU = {
    'Layout': 'Компоновка', 'Switches': 'Переключатели', 'Keycaps': 'Кейкапы',
    'Connection': 'Подключение', 'Battery': 'Батарея', 'Weight': 'Вес',
    'Display': 'Экран', 'Chip': 'Процессор', 'Memory': 'Память', 'Storage': 'Накопитель',
    'Driver': 'Драйвер', 'ANC': 'Шумоподавление', 'Playback': 'Автономность',
    'Fast charge': 'Быстрая зарядка', 'Codecs': 'Кодеки', 'Sensor': 'Сенсор',
    'Polling': 'Частота опроса', 'Capsule': 'Капсюля', 'Resolution': 'Разрешение',
    'Patterns': 'Направленность', 'Monitoring': 'Мониторинг', 'Processor': 'Процессор',
    'Graphics': 'Графика', 'Cooling': 'Охлаждение', 'Volume': 'Объём',
    'Panel': 'Матрица', 'Refresh': 'Частота обновления', 'Brightness': 'Яркость',
    'Colour': 'Цветовой охват', 'Ports': 'Порты', 'Stand': 'Подставка',
    'Drivers': 'Излучатели', 'Charging': 'Зарядка', 'Water resistance': 'Защита от воды',
    'Audio': 'Звук', 'Pattern': 'Направленность', 'Lighting': 'Подсветка',
    'Mute': 'Выключение', 'Case': 'Корпус', 'Extras': 'Особенности',
    'Noise cancelling': 'Шумоподавление', 'Camera': 'Камера', 'Pencil': 'Стилус',
    'Networking': 'Сеть', 'Size': 'Размеры', 'Buttons': 'Кнопки',
    'Compatibility': 'Совместимость', 'Power': 'Мощность', 'Keys': 'Клавиши',
    'Mounting': 'Крепление', 'Faceplates': 'Панели', 'Software': 'ПО'
  };

  const I18N = {
    en: {
      skip: 'Skip to content',
      tagline: 'Sound · Vision · Beyond',
      ariaLang: 'Switch language', ariaTheme: 'Switch to day theme', ariaSearch: 'Search products',
      ariaBag: 'Open shopping bag', ariaMenu: 'Open menu', ariaCloseMenu: 'Close menu', ariaClose: 'Close',
      ariaCloseBag: 'Close bag', ariaPrev: 'Previous product', ariaNext: 'Next product',
      navCollection: 'Collection', navShop: 'Shop', navEthos: 'Ethos', navReviews: 'Reviews', navNewsletter: 'Newsletter',
      cph: 'Copenhagen — 55.6761° N',
      searchTop: 'Search the atelier', searchPh: 'Try “keyboard” or “audio”', searchHint: 'Press ESC to close',
      searchNone: 'Nothing found. Try “keyboard”, “audio” or “desk”.',
      heroEyebrow: 'AW26 — The edit',
      heroTitle1: 'Hear the', heroTitle2: '<em>unheard.</em>',
      heroLede: 'A tightly edited selection of audio, computing and desk objects. Tested in our Copenhagen studio, stocked in depth and shipped carbon-neutral — only gear we would use ourselves.',
      ctaExplore: 'Explore collection', ctaBest: 'Shop bestsellers',
      heroProof: '<strong>4.9</strong> from 2,140 owners <span class="stars" data-stars="5"></span>',
      badge: 'Free worldwide shipping · 2-year warranty · 30-day returns · ',
      scrollCue: 'Scroll to explore', showSlide: 'Show {name}',
      ticker: ['Free worldwide shipping', '2-year warranty', 'Carbon-neutral delivery', 'Designed in Copenhagen', '30-day returns', 'Sound · Vision · Computing'],
      tagNew: 'New', tagBest: 'Best seller', tagStudio: 'Studio', tagLimited: 'Limited',
      tagPick: 'Editor’s pick', tagPro: 'Pro pick',
      colEyebrow: 'The Collection', colTitle: 'Objects of <em>desire.</em>',
      colAside: 'Ten objects we’d buy again tomorrow. Chosen for how they feel on the desk, not for the spec sheet.',
      colAll: 'View all products', colFoot: 'Scroll to move — 10 objects',
      bentoEyebrow: 'Departments', bentoTitle: 'Find your <em>frequency.</em>',
      bentoNote: 'From the desk to the studio, three departments built around one obsession: clarity.',
      bentoProducts: 'in stock',
      bentoAudioTitle: 'Audio', bentoAudioText: 'Headphones, microphones & earbuds',
      bentoCompTitle: 'Computing', bentoCompText: 'Laptops, desktops & displays',
      bentoDeskTitle: 'Desk', bentoDeskText: 'Keyboards, mice & control',
      bentoNewTitle: 'New arrivals', bentoNewText: 'Fresh drops, first access',
      bentoStudioTop: 'Studio picks', bentoStudioTitle: 'Studio picks', bentoStudioText: 'Record, stream, broadcast',
      ethosEyebrow: 'Ethos', ethosTitle: 'Obsession,<br>down to the <em>micron.</em>',
      ethosLede: 'We don’t chase spec sheets. We live with every object for months before it earns a place on the shelf. Everything here is chosen for three things: honest materials, repairability, and the quiet confidence of good engineering.',
      ethosQuote: '“Remove everything that isn’t sound.”',
      stat1: 'Day returns, no questions', stat1Unit: 'days',
      stat2: 'Genuine stock, sealed', stat2Unit: '%',
      stat3: 'Dispatch from Copenhagen', stat3Unit: 'h',
      ethosSign: 'Curated in Copenhagen<br>Shipped worldwide',
      shopEyebrow: 'Best sellers', shopTitle: 'The <em>essentials.</em>',
      filterAll: 'All', filterAudio: 'Audio', filterComputing: 'Computing', filterDesk: 'Desk',
      shopMore: 'Join the next drop',
      addToBag: 'Add to bag', details: 'Specs →', specsTitle: 'Specifications',
      modalNote: 'Free shipping · 2-year warranty · 30-day returns',
      viewSpecs: 'View specs: {name}', addAria: 'Add {name} to bag',
      catAudio: 'Audio', catComputing: 'Computing', catDesk: 'Desk',
      revEyebrow: 'Owners', revTitle: 'Loved in <em>60+ countries.</em>', revCount: '2,140 verified reviews',
      reviews: [
        { text: '“I’ve owned a lot of keyboards, but the Keychron Q1 Pro is the first one that feels like furniture. The typing sound alone is worth it.”', author: 'Jonas M.', meta: 'Copenhagen — Keychron Q1 Pro' },
        { text: '“The MacBook Air M4 replaced a whole desk of gear. Silent, fast, and the Sky Blue finish is stunning in person.”', author: 'Priya S.', meta: 'London — MacBook Air' },
        { text: '“I bought the AirPods Max for the sound and kept them for the silence. Purple looks even better in real life.”', author: 'Marcus L.', meta: 'Berlin — AirPods Max' },
        { text: '“The Superlight 2 is absurdly light and precise. Magenta makes my desk feel like a studio.”', author: 'Elena R.', meta: 'Milan — G Pro X Superlight 2' }
      ],
      ctaEyebrow: 'The list', ctaTitle: 'Stay ahead<br>of the <em>curve.</em>',
      ctaLede: 'Drops, field notes and early access to prototypes. One email a month. No noise — we engineered it out.',
      ctaPh: 'Your email address', ctaBtn: 'Subscribe',
      ctaNote: 'By subscribing you agree to our privacy policy. Unsubscribe anytime.',
      ctaInvalid: 'Please enter a valid email address.', ctaSuccess: 'You’re on the list. Welcome to the quiet side.',
      footerBlurb: 'Precision objects for sound, work and play. Selected in Copenhagen, delivered carbon-neutral, backed by a 2-year warranty.',
      footerShop: 'Shop', footerStudio: 'Studio', footerSupport: 'Support',
      footerJournal: 'Journal', footerCareers: 'Careers', footerShipping: 'Shipping', footerReturns: 'Returns',
      footerWarranty: 'Warranty', footerContact: 'Contact', footerA11y: 'Accessibility',
      footerCopy: '© 2026 Aether Audio ApS — All rights reserved', footerCity: 'Copenhagen',
      footerPrivacy: 'Privacy', footerTerms: 'Terms', footerTop: 'Back to top ↑',
      bagTitle: 'Your bag', bagEmptyTitle: 'Your bag is empty',
      bagEmptyText: 'Silence is golden — but the good kind comes in aluminium.',
      bagEmptyBtn: 'Browse objects', bagSubtotal: 'Subtotal',
      bagShip: 'Shipping & taxes calculated at checkout — free over $200.',
      bagCheckout: 'Checkout', bagSecure: 'Secure payment · 30-day returns · 2-year warranty',
      remove: 'Remove', decQty: 'Decrease quantity of {name}', incQty: 'Increase quantity of {name}',
      cartAdded: '{name} added to bag', cartRemoved: 'Removed from bag',
      cartProcessing: 'Processing…', cartConfirmed: 'Order confirmed ✓', cartOrdered: 'Order placed — check your inbox',
      toastSoon: 'Coming soon — this page is still in the works', toastSubscribed: 'Subscribed — see you in the next drop',
      curtainDay: 'Day theme', curtainNight: 'Night theme', curtainEn: 'Language — English', curtainRu: 'Language — Русский'
    },
    ru: {
      skip: 'Перейти к содержанию',
      tagline: 'Звук · Зрение · Больше',
      ariaLang: 'Сменить язык', ariaTheme: 'Включить дневную тему', ariaSearch: 'Поиск товаров',
      ariaBag: 'Открыть корзину', ariaMenu: 'Открыть меню', ariaCloseMenu: 'Закрыть меню', ariaClose: 'Закрыть',
      ariaCloseBag: 'Закрыть корзину', ariaPrev: 'Предыдущий товар', ariaNext: 'Следующий товар',
      navCollection: 'Коллекция', navShop: 'Магазин', navEthos: 'Философия', navReviews: 'Отзывы', navNewsletter: 'Рассылка',
      cph: 'Копенгаген — 55.6761° N',
      searchTop: 'Поиск по ателье', searchPh: 'Попробуйте «клавиатура» или «звук»', searchHint: 'Нажмите ESC, чтобы закрыть',
      searchNone: 'Ничего не найдено. Попробуйте «клавиатура», «звук» или «стол».',
      heroEyebrow: 'AW26 — Подборка',
      heroTitle1: 'Звук без', heroTitle2: '<em>границ.</em>',
      heroLede: 'Тщательно отобранная техника для звука, работы и стола. Проверена в нашей студии в Копенгагене, всегда в наличии и доставляется с нулевым углеродным следом — только то, чем пользуемся сами.',
      ctaExplore: 'Смотреть коллекцию', ctaBest: 'Популярные товары',
      heroProof: '<strong>4,9</strong> от 2 140 владельцев <span class="stars" data-stars="5"></span>',
      badge: 'Бесплатная доставка · Гарантия 2 года · Возврат 30 дней · ',
      scrollCue: 'Листайте вниз', showSlide: 'Показать {name}',
      ticker: ['Бесплатная доставка по миру', 'Гарантия 2 года', 'Углеродно-нейтральная доставка', 'Спроектировано в Копенгагене', 'Возврат 30 дней', 'Звук · Зрение · Технологии'],
      tagNew: 'Новинка', tagBest: 'Хит продаж', tagStudio: 'Студия', tagLimited: 'Лимитировано',
      tagPick: 'Выбор редакции', tagPro: 'Выбор профи',
      colEyebrow: 'Коллекция', colTitle: 'Предметы <em>желания.</em>',
      colAside: 'Десять вещей, которые мы купили бы снова. Выбраны за то, как они ощущаются в работе, а не за цифры в таблице.',
      colAll: 'Все товары', colFoot: 'Прокрутите — 10 предметов',
      bentoEyebrow: 'Категории', bentoTitle: 'Найдите свою <em>частоту.</em>',
      bentoNote: 'От рабочего стола до студии — три направления вокруг одной идеи: ясность.',
      bentoProducts: 'в наличии',
      bentoAudioTitle: 'Аудио', bentoAudioText: 'Наушники, микрофоны и вкладыши',
      bentoCompTitle: 'Компьютеры', bentoCompText: 'Ноутбуки, десктопы и мониторы',
      bentoDeskTitle: 'Рабочий стол', bentoDeskText: 'Клавиатуры, мыши и контроль',
      bentoNewTitle: 'Новинки', bentoNewText: 'Свежие дропы — первыми',
      bentoStudioTop: 'Выбор студии', bentoStudioTitle: 'Выбор студии', bentoStudioText: 'Запись, стрим, эфир',
      ethosEyebrow: 'Философия', ethosTitle: 'Одержимость<br>до <em>микрона.</em>',
      ethosLede: 'Мы не гоняемся за цифрами в спецификациях. Каждую вещь мы месяцами живём вместе с ней, прежде чем она попадает на полку. Всё здесь выбрано за три вещи: честные материалы, ремонтопригодность и спокойную уверенность хорошей инженерии.',
      ethosQuote: '«Уберите всё, что не является звуком.»',
      stat1: 'Дней на возврат без вопросов', stat1Unit: 'дн.',
      stat2: 'Оригинальные товары в заводской упаковке', stat2Unit: '%',
      stat3: 'Отправка из Копенгагена', stat3Unit: 'ч',
      ethosSign: 'Отобрано в Копенгагене<br>Доставка по миру',
      shopEyebrow: 'Бестселлеры', shopTitle: 'Самое <em>нужное.</em>',
      filterAll: 'Все', filterAudio: 'Аудио', filterComputing: 'Компьютеры', filterDesk: 'Рабочий стол',
      shopMore: 'Узнать о следующем дропе',
      addToBag: 'В корзину', details: 'Характеристики →', specsTitle: 'Характеристики',
      modalNote: 'Бесплатная доставка · Гарантия 2 года · Возврат 30 дней',
      viewSpecs: 'Характеристики: {name}', addAria: 'Добавить {name} в корзину',
      catAudio: 'Аудио', catComputing: 'Компьютеры', catDesk: 'Рабочий стол',
      revEyebrow: 'Владельцы', revTitle: 'Любят в <em>60+ странах.</em>', revCount: '2 140 подтверждённых отзывов',
      reviews: [
        { text: '«У меня было много клавиатур, но Keychron Q1 Pro — первая, которая ощущается как мебель. Один только звук печати стоит своих денег».', author: 'Йонас М.', meta: 'Копенгаген — Keychron Q1 Pro' },
        { text: '«MacBook Air M4 заменил целый стол техники. Тихий, быстрый, а Sky Blue вживую просто потрясающий».', author: 'Прия С.', meta: 'Лондон — MacBook Air' },
        { text: '«Купил AirPods Max ради звука, а оставил ради тишины. Фиолетовый вживую выглядит ещё лучше».', author: 'Маркус Л.', meta: 'Берлин — AirPods Max' },
        { text: '«Superlight 2 невероятно лёгкая и точная. Magenta превращает рабочий стол в студию».', author: 'Елена Р.', meta: 'Милан — G Pro X Superlight 2' }
      ],
      ctaEyebrow: 'Рассылка', ctaTitle: 'Будьте на шаг<br><em>впереди.</em>',
      ctaLede: 'Дропы, заметки из студии и ранний доступ к прототипам. Одно письмо в месяц. Без шума — мы его отфильтровали.',
      ctaPh: 'Ваш email', ctaBtn: 'Подписаться',
      ctaNote: 'Подписываясь, вы соглашаетесь с политикой конфиденциальности. Отписаться можно в любой момент.',
      ctaInvalid: 'Введите корректный email.', ctaSuccess: 'Вы в списке. Добро пожаловать в тихую сторону.',
      footerBlurb: 'Точные предметы для звука, работы и игры. Отобрано в Копенгагене, доставка с нулевым углеродным следом, гарантия 2 года.',
      footerShop: 'Магазин', footerStudio: 'Студия', footerSupport: 'Поддержка',
      footerJournal: 'Журнал', footerCareers: 'Карьера', footerShipping: 'Доставка', footerReturns: 'Возврат',
      footerWarranty: 'Гарантия', footerContact: 'Контакты', footerA11y: 'Доступность',
      footerCopy: '© 2026 Aether Audio ApS — Все права защищены', footerCity: 'Копенгаген',
      footerPrivacy: 'Конфиденциальность', footerTerms: 'Условия', footerTop: 'Наверх ↑',
      bagTitle: 'Ваша корзина', bagEmptyTitle: 'Корзина пуста',
      bagEmptyText: 'Тишина — золото, но приятнее, когда она в алюминии.',
      bagEmptyBtn: 'Смотреть товары', bagSubtotal: 'Итого',
      bagShip: 'Доставка и налоги рассчитываются при оформлении — бесплатно от $200.',
      bagCheckout: 'Оформить заказ', bagSecure: 'Безопасная оплата · Возврат 30 дней · Гарантия 2 года',
      remove: 'Удалить', decQty: 'Уменьшить количество {name}', incQty: 'Увеличить количество {name}',
      cartAdded: '{name} — в корзине', cartRemoved: 'Удалено из корзины',
      cartProcessing: 'Обработка…', cartConfirmed: 'Заказ оформлен ✓', cartOrdered: 'Заказ оформлен — проверьте почту',
      toastSoon: 'Скоро — эта страница ещё в работе', toastSubscribed: 'Вы подписаны — до следующего дропа',
      curtainDay: 'Дневная тема', curtainNight: 'Ночная тема', curtainEn: 'Language — English', curtainRu: 'Язык — Русский'
    }
  };

  /* Category-page + shared additions */
  Object.assign(I18N.en, {
    navHome: 'Home', navCatalog: 'Catalog', deptLabel: 'Department', catCrumbCatalog: 'Catalog',
    catInStock: 'in stock', catSortLabel: 'Sort', sortFeatured: 'Featured',
    sortPriceAsc: 'Price: low to high', sortPriceDesc: 'Price: high to low', sortName: 'A–Z',
    catAllLink: 'All products', catBackHome: 'Back to home',
    catOtherTitle: 'Keep <em>exploring.</em>', catOtherNote: 'Two more departments, same obsession with detail.',
    catViewDept: 'View department',
    catHeroMeta1: 'Tested in Copenhagen', catHeroMeta2: 'Ships within 24 hours', catHeroMeta3: '2-year warranty',
    catCtaTitle: 'Can’t decide? <em>Ask the studio.</em>',
    catCtaText: 'Tell us how you work and listen — we’ll reply within one working day with two or three honest picks, no upsell.',
    catCtaBtn: 'Write to the studio',
    why1Title: 'Free worldwide shipping', why1Text: 'Carbon-neutral, tracked and dispatched within 24 hours from Copenhagen.',
    why2Title: '2-year warranty', why2Text: 'Covered by the maker and by us — repairs handled in-house, not outsourced.',
    why3Title: '30-day returns', why3Text: 'Live with it for a month. If it isn’t you, send it back — we cover the label.',
    why4Title: 'Tested in our studio', why4Text: 'Every unit is unboxed, calibrated and lived with before it earns a shelf.',
    catNotFound: 'Department not found',
    footerDepartments: 'Departments'
  });
  Object.assign(I18N.ru, {
    navHome: 'Главная', navCatalog: 'Каталог', deptLabel: 'Категория', catCrumbCatalog: 'Каталог',
    catInStock: 'в наличии', catSortLabel: 'Сортировка', sortFeatured: 'Избранное',
    sortPriceAsc: 'Сначала дешевле', sortPriceDesc: 'Сначала дороже', sortName: 'По алфавиту',
    catAllLink: 'Все товары', catBackHome: 'На главную',
    catOtherTitle: 'Загляните <em>дальше.</em>', catOtherNote: 'Ещё две категории и та же одержимость деталями.',
    catViewDept: 'Смотреть категорию',
    catHeroMeta1: 'Проверено в Копенгагене', catHeroMeta2: 'Отправка за 24 часа', catHeroMeta3: 'Гарантия 2 года',
    catCtaTitle: 'Сомневаетесь? <em>Спросите студию.</em>',
    catCtaText: 'Расскажите, как вы работаете и слушаете, — в течение рабочего дня ответим двумя-тремя честными вариантами без навязывания.',
    catCtaBtn: 'Написать в студию',
    why1Title: 'Бесплатная доставка по миру', why1Text: 'Углеродно-нейтрально, с трек-номером и отправкой в течение 24 часов из Копенгагена.',
    why2Title: 'Гарантия 2 года', why2Text: 'Отвечаем и производитель, и мы — ремонт делаем сами, без посредников.',
    why3Title: 'Возврат 30 дней', why3Text: 'Поживите с вещью месяц. Если это не ваше — верните, этикетку оплатим мы.',
    why4Title: 'Проверено в нашей студии', why4Text: 'Каждый экземпляр распаковывают, калибруют и тестируют, прежде чем он попадёт на полку.',
    catNotFound: 'Категория не найдена',
    footerDepartments: 'Категории'
  });

  Object.assign(I18N.en, {
    catListEyebrow: 'In stock now',
    catListTitle: 'The full <em>line-up.</em>',
    catHeroCta: 'Shop the department',
    catHeroGhost: 'All departments',
    catEmpty: 'Nothing here yet.',
    catStageLabel: 'Featured in this department'
  });
  Object.assign(I18N.ru, {
    catListEyebrow: 'В наличии сейчас',
    catListTitle: 'Вся <em>подборка.</em>',
    catHeroCta: 'Смотреть товары',
    catHeroGhost: 'Все категории',
    catEmpty: 'Здесь пока пусто.',
    catStageLabel: 'Избранное категории'
  });

  window.AETHER = { PRODUCTS, ORDER, POPULAR, FEATURED, CATS, SPEC_RU, I18N };
})();
