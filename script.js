/* ================================================
   XABAR.UZ — JavaScript News Portal Engine
   ================================================ */

'use strict';

// ============================================================
// DATA — ARTICLES
// ============================================================
const ARTICLES = [
  {
    id: 1,
    category: 'politics',
    title: "O'zbekiston Prezidenti Oliy Majlisning qo'shma majlisida so'zladi",
    excerpt: "Davlat rahbari yil yakunlari va 2025 yildagi asosiy yo'nalishlar bo'yicha muhim fikrlar bildirdi.",
    body: "O'zbekiston Prezidenti Shavkat Mirziyoyev Oliy Majlisning qo'shma majlisida mamlakatimizning 2024 yildagi ijtimoiy-iqtisodiy rivojlanishi yakunlari va 2025 yilga mo'ljallangan ustuvor vazifalar borasida so'zladi. Nutqda ta'lim, sog'liqni saqlash va iqtisodiyotni diversifikatsiya qilish yo'nalishlarida katta o'zgarishlar amalga oshirilishi ta'kidlandi.",
    image: "https://picsum.photos/seed/politics1/800/500",
    imageThumb: "https://picsum.photos/seed/politics1/400/250",
    time: "2 soat oldin",
    date: "20 Aprel 2025",
    author: "Aziz Toshmatov",
    views: 18400,
    tags: ["Siyosat", "Oliy Majlis", "Prezident"],
    featured: true
  },
  {
    id: 2,
    category: 'economy',
    title: "O'zbekistonda yalpi ichki mahsulot 6.2 foizga o'sdi",
    excerpt: "Iqtisodiy o'sish ko'rsatkichlari ekspertlar kutganidan yuqori chiqdi.",
    body: "O'zbekiston Statistika agentligining ma'lumotlariga ko'ra, joriy yilning I choragida mamlakatning yalpi ichki mahsuloti 6.2 foizga o'sdi. Bu ko'rsatkich ekspertlar prognozidan 0.8 foiz yuqori. Iqtisodiy o'sishga asosiy hissa sanoat va xizmatlar sektori qo'shdi.",
    image: "https://picsum.photos/seed/economy1/800/500",
    imageThumb: "https://picsum.photos/seed/economy1/400/250",
    time: "3 soat oldin",
    date: "20 Aprel 2025",
    author: "Malika Yusupova",
    views: 9210,
    tags: ["Iqtisodiyot", "YIM", "O'sish"]
  },
  {
    id: 3,
    category: 'tech',
    title: "Toshkentda sun'iy intellekt markazi ochildi",
    excerpt: "IT-Park huzuridagi yangi AI Hub 500 dan ortiq mutaxassisni birlashtiradi.",
    body: "Toshkentda O'zbekistondagi ilk katta ko'lamdagi Sun'iy Intellekt markazi — AI Hub rasman ochildi. Ushbu markaz IT-Park tarkibida faoliyat yuritib, 500 dan ortiq AI mutaxassislari va startaplarini o'z ichiga oladi. Markazda machine learning, data science va robotics yo'nalishlari bo'yicha intensiv kurslar tashkil etiladi.",
    image: "https://picsum.photos/seed/tech1/800/500",
    imageThumb: "https://picsum.photos/seed/tech1/400/250",
    time: "4 soat oldin",
    date: "20 Aprel 2025",
    author: "Sardor Eshmatov",
    views: 14320,
    tags: ["Texnologiya", "AI", "IT-Park"]
  },
  {
    id: 4,
    category: 'sport',
    title: "O'zbek kurashchisi jahon chempionligini qo'lga kiritdi",
    excerpt: "Milliy jamoamiz vakili Rio-de-Janeyrodagi turnirda oltin medal qozondi.",
    body: "O'zbekistonlik kurashchi Jasur Qodirov Braziliyadagi jahon chempionatida oltin medal qozondi. U final kurashida Yaponiya vakili ustidan galaba qozonib, mamlakatimizga faxr keltirdi. Bu yilgi chempionatda o'zbek kurashchilari jami 3 oltin, 5 kumush va 4 bronza medal qozondi.",
    image: "https://picsum.photos/seed/sport1/800/500",
    imageThumb: "https://picsum.photos/seed/sport1/400/250",
    time: "5 soat oldin",
    date: "20 Aprel 2025",
    author: "Bobur Xoliqov",
    views: 22100,
    tags: ["Sport", "Kurash", "Jahon chempionati"]
  },
  {
    id: 5,
    category: 'culture',
    title: "Toshkent xalqaro kinofestivali e'lon qilindi",
    excerpt: "35 mamlakatdan 200 dan ortiq film qatnashadigan festival sentyabrda bo'lib o'tadi.",
    body: "Toshkent xalqaro kinofestivali 2025 yilning sentyabr oyida bo'lib o'tishi ma'lum qilindi. Festivалда 35 mamlakatdan 200 dan ortiq film ishtirok etadi. Musobaqaning bosh mukofoti — \"Oltin Temur\" kubogi bo'ladi. Festival doirasida master-klasslar va taniqli rejissyorlar bilan uchrashuvlar ham tashkil etiladi.",
    image: "https://picsum.photos/seed/culture1/800/500",
    imageThumb: "https://picsum.photos/seed/culture1/400/250",
    time: "6 soat oldin",
    date: "20 Aprel 2025",
    author: "Nodira Karimova",
    views: 8750,
    tags: ["Madaniyat", "Kino", "Festival"]
  },
  {
    id: 6,
    category: 'society',
    title: "Bolalar parvarishi uchun nafaqa miqdori 30 foizga oshirildi",
    excerpt: "Hukumat qarori bilan ijtimoiy to'lovlar ko'paytirildi.",
    body: "O'zbekiston Vazirlar Mahkamasi qarori bilan bolalar parvarishi uchun beriladigan nafaqa 30 foizga oshirildi. Yangi miqdorlar 2025 yil maidan kuchga kiradi. Nafaqadan bir yashshga to'lmagan bolasi bo'lgan barcha oilalar foydalana oladi.",
    image: "https://picsum.photos/seed/society1/800/500",
    imageThumb: "https://picsum.photos/seed/society1/400/250",
    time: "7 soat oldin",
    date: "20 Aprel 2025",
    author: "Zulfiya Rahimova",
    views: 11930,
    tags: ["Jamiyat", "Nafaqa", "Ijtimoiy himoya"]
  },
  {
    id: 7,
    category: 'world',
    title: "G20 sammiti: dunyo iqtisodiyotiga oid qarorlar qabul qilindi",
    excerpt: "Riyo-de-Janeyrodagi yig'ilish sanksiyalar va savdo kelishuvlarini muhokama qildi.",
    body: "Braziliyada bo'lib o'tgan G20 sammitida dunyoning 20 ta yirik iqtisodiyotlarini birlashtiruvchi mamlakatlar rahbarlari bir qator muhim qarorlarni qabul qildi. Ayniqsa, rivojlanayotgan mamlakatlarga moliyaviy yordam ko'rsatish va iqlim o'zgarishlari bilan kurash bo'yicha takliflar markazda bo'ldi.",
    image: "https://picsum.photos/seed/world1/800/500",
    imageThumb: "https://picsum.photos/seed/world1/400/250",
    time: "8 soat oldin",
    date: "19 Aprel 2025",
    author: "Akbar Nazarov",
    views: 7560,
    tags: ["Dunyo", "G20", "Siyosat"]
  },
  {
    id: 8,
    category: 'tech',
    title: "O'zbekistonda 5G tarmoqlari joriy etila boshladi",
    excerpt: "Toshkent va Samarqandda sinovdan o'tkazilgan 5G tarmog'i tijorat uchun ochilmoqda.",
    body: "O'zbekistondagi yetakchi telekomunikatsiya operatorlari Toshkent va Samarqand shaharlarida 5G tarmog'ini tijorat maqsadida ishga tushiradilar. Dastlab 5G qoplamasi sehergacha kengaytiriladi, keyingi yil esa butun mamlakatga yoyiladi. Internet tezligi 10 baravar oshishi taxmin qilinmoqda.",
    image: "https://picsum.photos/seed/tech2/800/500",
    imageThumb: "https://picsum.photos/seed/tech2/400/250",
    time: "9 soat oldin",
    date: "19 Aprel 2025",
    author: "Farrux Umarov",
    views: 19800,
    tags: ["Texnologiya", "5G", "Internet"]
  },
  {
    id: 9,
    category: 'economy',
    title: "Samarqandda turizm soni rekord darajaga yetdi",
    excerpt: "2024 yilda Samarqandga 3.5 million sayyoh tashrif buyurdi.",
    body: "O'zbekiston Turizm va madaniy meros vazirligi ma'lumotlariga ko'ra, 2024 yilda Samarqandga 3.5 million sayyoh tashrif buyurdi va bu tarix davomidagi rekord ko'rsatki hisoblanadi. Sayyohlarning asosiy qismi Xitoy, Rossiya va Yevropa mamlakatlaridan kelgan. Turizm iqtisodiyotiga 800 million dollar qo'shdi.",
    image: "https://picsum.photos/seed/economy2/800/500",
    imageThumb: "https://picsum.photos/seed/economy2/400/250",
    time: "10 soat oldin",
    date: "19 Aprel 2025",
    author: "Kamola Tursunova",
    views: 13450,
    tags: ["Iqtisodiyot", "Turizm", "Samarqand"]
  },
  {
    id: 10,
    category: 'sport',
    title: "Uzbekiston futbol terma jamoasi FIFA reytingida yangi o'ringa ko'tarildi",
    excerpt: "Milliy termamiz 68-o'rindan 55-o'ringa ko'tarildi.",
    body: "FIFA ning oxirgi reytingiga ko'ra O'zbekiston futbol milliy terma jamoasi 13 o'rincha ko'tarildi va 55-o'rinni egalladi. Bu so'nggi 10 yildagi eng yuqori ko'rsatki hisoblanadi. Tahlilchilar bunday o'sishni yosh futbolchilarning professional klublarda o'ynayotgani va milliy tremda aniq taktikaning joriy etilgani bilan bog'lashmoqda.",
    image: "https://picsum.photos/seed/sport2/800/500",
    imageThumb: "https://picsum.photos/seed/sport2/400/250",
    time: "11 soat oldin",
    date: "19 Aprel 2025",
    author: "Javlon Mirzaev",
    views: 24600,
    tags: ["Sport", "Futbol", "FIFA"]
  },
  {
    id: 11,
    category: 'politics',
    title: "O'zbekiston va Xitoy strategik hamkorlik shartnomasini imzoladi",
    excerpt: "Ikki mamlakat o'rtasidagi munosabatlar yangi bosqichga ko'tarildi.",
    body: "Toshkentda O'zbekiston va Xitoy o'rtasida keng qamrovli strategik hamkorlik shartnomasi imzolandi. Hujjatga ko'ra, ikkala mamlakat iqtisodiy, madaniy va siyosiy sohalarda o'zaro aloqalarni yanada chuqurlashtiradi. Shartnoma ayniqsa transport va logistika yo'nalishida muhim hisoblanadi.",
    image: "https://picsum.photos/seed/politics2/800/500",
    imageThumb: "https://picsum.photos/seed/politics2/400/250",
    time: "12 soat oldin",
    date: "19 Aprel 2025",
    author: "Ulmas Sadiqov",
    views: 16300,
    tags: ["Siyosat", "Xitoy", "Hamkorlik"]
  },
  {
    id: 12,
    category: 'culture',
    title: "Navruz bayrami: o'zbek an'analari jahon sahnasida",
    excerpt: "UNESCO tomonidan e'tirofga olingan bayram global miqyosda nishonlanmoqda.",
    body: "UNESCO Navruzni nomoddiy madaniy meros ro'yxatiga kiritganidan buyon bu bayram jahon miqyosida yanada keng nishonlanmoqda. Bu yil 40 dan ortiq mamlakatda Navruz tadbirlari uyushtirildi. O'zbek milliy kiyimlari, milliy taomlari va san'ati xalqaro e'tiborni o'ziga jalb etmoqda.",
    image: "https://picsum.photos/seed/culture2/800/500",
    imageThumb: "https://picsum.photos/seed/culture2/400/250",
    time: "1 kun oldin",
    date: "19 Aprel 2025",
    author: "Feruza Xoliqova",
    views: 10870,
    tags: ["Madaniyat", "Navruz", "An'ana"]
  }
];

const VIDEOS = [
  {
    id: 1,
    title: "Toshkentdagi yangi metro stansiyalari: Batafsil ko'rib chiqamiz",
    thumb: "https://picsum.photos/seed/video1/600/400",
    duration: "12:34",
    views: "156K",
    time: "1 kun oldin"
  },
  {
    id: 2,
    title: "Sun'iy intellekt O'zbekistonda qanday rivojlanmoqda?",
    thumb: "https://picsum.photos/seed/video2/600/400",
    duration: "08:21",
    views: "89K",
    time: "2 kun oldin"
  },
  {
    id: 3,
    title: "Samarqand — dunyoning eng go'zal shahri: Hujjatli film",
    thumb: "https://picsum.photos/seed/video3/600/400",
    duration: "24:05",
    views: "310K",
    time: "3 kun oldin"
  },
  {
    id: 4,
    title: "Milliy jamoamiz g'alabasi: stadion kayfiyati",
    thumb: "https://picsum.photos/seed/video4/600/400",
    duration: "05:47",
    views: "245K",
    time: "4 kun oldin"
  }
];

const TICKER_ITEMS = [
  "Prezident Oliy Majlisda yirik islohotlarni e'lon qildi",
  "Toshkentda yangi ko'prik foydalanishga topshirildi",
  "Dollar kursi: 1 USD = 12,580 so'm",
  "O'zbekiston G20 sammitiga taklif etildi",
  "Milliy futbol terma jamoasi zafar qozondi",
  "Yangi metro liniyasi 2026 yilda ishga tushadi",
  "Toshkent ob-havosi: bugun 24°C, quyoshli",
  "IT-Park rezidentlari soni 1000 dan oshdi",
  "Samarqandda yangi aeroporti qurilishi boshlanadi"
];

const TAGS = [
  "Siyosat", "Iqtisodiyot", "Texnologiya", "Sport", "Madaniyat",
  "Jamiyat", "Dunyo", "Samarqand", "Toshkent", "O'zbekiston",
  "Prezident", "Islohotlar", "Oliy Majlis", "Investitsiya", "Startap",
  "AI", "Futbol", "Kino", "Ta'lim", "Sog'liqni saqlash"
];

// ============================================================
// I18N — TRANSLATIONS
// ============================================================
const I18N = {
  uz: {
    nav_home: "Bosh sahifa", nav_politics: "Siyosat", nav_economy: "Iqtisodiyot",
    nav_tech: "Texnologiya", nav_sport: "Sport", nav_culture: "Madaniyat",
    nav_society: "Jamiyat", nav_world: "Dunyo",
    breaking: "TEZKOR",
    chip_all: "Barchasi", chip_politics: "Siyosat", chip_economy: "Iqtisodiyot",
    chip_tech: "Texnologiya", chip_sport: "Sport", chip_culture: "Madaniyat",
    chip_society: "Jamiyat", chip_world: "Dunyo",
    latest_news: "So'nggi yangiliklar",
    popular: "Mashhur yangiliklar",
    popular_tags: "Teglar",
    newsletter: "Obuna bo'ling",
    newsletter_desc: "So'nggi yangiliklar elektron pochtangizga kelsin",
    subscribe: "Obuna",
    video_news: "Video yangiliklar",
    load_more: "Ko'proq ko'rish"
  },
  ru: {
    nav_home: "Главная", nav_politics: "Политика", nav_economy: "Экономика",
    nav_tech: "Технологии", nav_sport: "Спорт", nav_culture: "Культура",
    nav_society: "Общество", nav_world: "Мировые новости",
    breaking: "СРОЧНО",
    chip_all: "Все", chip_politics: "Политика", chip_economy: "Экономика",
    chip_tech: "Технологии", chip_sport: "Спорт", chip_culture: "Культура",
    chip_society: "Общество", chip_world: "Мир",
    latest_news: "Последние новости",
    popular: "Популярные новости",
    popular_tags: "Теги",
    newsletter: "Подписаться",
    newsletter_desc: "Получайте последние новости на почту",
    subscribe: "Подписаться",
    video_news: "Видеоновости",
    load_more: "Загрузить ещё"
  },
  en: {
    nav_home: "Home", nav_politics: "Politics", nav_economy: "Economy",
    nav_tech: "Technology", nav_sport: "Sports", nav_culture: "Culture",
    nav_society: "Society", nav_world: "World",
    breaking: "BREAKING",
    chip_all: "All", chip_politics: "Politics", chip_economy: "Economy",
    chip_tech: "Technology", chip_sport: "Sports", chip_culture: "Culture",
    chip_society: "Society", chip_world: "World",
    latest_news: "Latest News",
    popular: "Popular News",
    popular_tags: "Tags",
    newsletter: "Subscribe",
    newsletter_desc: "Get the latest news delivered to your inbox",
    subscribe: "Subscribe",
    video_news: "Video News",
    load_more: "Load More"
  }
};

// ============================================================
// STATE
// ============================================================
let currentLang    = 'uz';
let currentCat     = 'all';
let articlesShown  = 6;
let filteredArts   = [];

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initClock();
  initTicker();
  initHero();
  renderNewsGrid();
  renderPopularList();
  renderTagsCloud();
  renderVideoGrid();
  initScrollBehavior();
  initCookieNotice();
  document.getElementById('footer-year').textContent = new Date().getFullYear();
});

// ============================================================
// CLOCK & DATE
// ============================================================
function initClock() {
  const timeEl = document.getElementById('live-time');
  const dateEl = document.getElementById('live-date');
  const days   = ['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'];
  const months = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];

  function update() {
    const now = new Date();
    const h   = String(now.getHours()).padStart(2,'0');
    const m   = String(now.getMinutes()).padStart(2,'0');
    const s   = String(now.getSeconds()).padStart(2,'0');
    timeEl.textContent = `${h}:${m}:${s}`;
    dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }
  update();
  setInterval(update, 1000);
}

// ============================================================
// BREAKING NEWS TICKER
// ============================================================
function initTicker() {
  const track = document.getElementById('ticker-track');
  // Duplicate items for seamless scroll
  const allItems = [...TICKER_ITEMS, ...TICKER_ITEMS];
  track.innerHTML = allItems.map(t =>
    `<span class="ticker-item">${t}</span>`
  ).join('');
}

// ============================================================
// HERO SECTION
// ============================================================
function initHero() {
  const featured = ARTICLES.find(a => a.featured);
  const sideArts = ARTICLES.filter(a => !a.featured).slice(0, 4);

  if (featured) {
    document.getElementById('hero-featured').innerHTML = buildFeaturedCard(featured);
  }

  document.getElementById('hero-sidebar').innerHTML = sideArts.map(buildSideCard).join('');
}

function buildFeaturedCard(art) {
  return `
    <img class="hero-img" src="${art.image}" alt="${art.title}" loading="eager" onerror="this.src='https://picsum.photos/seed/${art.id}/800/500'" />
    <div class="hero-overlay"></div>
    <div class="hero-content" onclick="openArticle(${art.id})">
      <span class="hero-badge">${getCatLabel(art.category)}</span>
      <h1>${art.title}</h1>
      <div class="hero-meta">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${art.time}
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          ${art.author}
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          ${formatViews(art.views)}
        </span>
      </div>
    </div>
  `;
}

function buildSideCard(art) {
  return `
    <div class="hero-side-card" onclick="openArticle(${art.id})">
      <div class="side-img-wrap">
        <img class="side-img" src="${art.imageThumb}" alt="${art.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${art.id}s/400/250'" />
      </div>
      <div class="side-content">
        <div class="cat-pill ${getCatClass(art.category)}">${getCatLabel(art.category)}</div>
        <h3>${art.title}</h3>
        <div class="time-stamp">${art.time}</div>
      </div>
    </div>
  `;
}

// ============================================================
// NEWS GRID
// ============================================================
function renderNewsGrid() {
  filteredArts = currentCat === 'all'
    ? ARTICLES
    : ARTICLES.filter(a => a.category === currentCat);

  const grid = document.getElementById('news-grid');
  const toShow = filteredArts.slice(0, articlesShown);

  grid.innerHTML = toShow.map((art, i) => buildNewsCard(art, i)).join('');

  const btn = document.getElementById('load-more-btn');
  btn.style.display = articlesShown >= filteredArts.length ? 'none' : 'block';
}

function buildNewsCard(art, delay = 0) {
  return `
    <div class="news-card" onclick="openArticle(${art.id})" style="animation-delay: ${delay * 60}ms">
      <div class="card-img-wrap">
        <img class="card-img" src="${art.imageThumb}" alt="${art.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${art.id}n/400/250'" />
        <div class="card-img-overlay"></div>
      </div>
      <div class="card-body">
        <div class="cat-pill ${getCatClass(art.category)}">${getCatLabel(art.category)}</div>
        <h3>${art.title}</h3>
        <p class="card-excerpt">${art.excerpt}</p>
        <div class="card-footer">
          <div class="card-meta">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${art.time}
            </span>
          </div>
          <div class="card-views">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${formatViews(art.views)}
          </div>
        </div>
      </div>
    </div>
  `;
}

function loadMore() {
  articlesShown += 4;
  renderNewsGrid();
  // Scroll to reveal
}

// ============================================================
// CATEGORY FILTER
// ============================================================
function filterCategory(cat, el) {
  currentCat    = cat;
  articlesShown = 6;

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.cat === cat);
  });
  // Update chips
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.cat === cat);
  });

  renderNewsGrid();

  // Update section title
  const catMap = {
    all: "So'nggi yangiliklar", politics: "Siyosat", economy: "Iqtisodiyot",
    tech: "Texnologiya", sport: "Sport", culture: "Madaniyat",
    society: "Jamiyat", world: "Dunyo"
  };
  document.getElementById('section-title').textContent = catMap[cat] || "So'nggi yangiliklar";

  // Smooth scroll
  document.getElementById('news-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// POPULAR LIST
// ============================================================
function renderPopularList() {
  const sorted = [...ARTICLES].sort((a,b) => b.views - a.views).slice(0, 6);
  document.getElementById('popular-list').innerHTML = sorted.map((art, i) => `
    <li class="popular-item" onclick="openArticle(${art.id})">
      <span class="popular-num">${i + 1}</span>
      <div class="popular-content">
        <h4>${art.title}</h4>
        <div class="popular-time">${art.time}</div>
      </div>
    </li>
  `).join('');
}

// ============================================================
// TAGS CLOUD
// ============================================================
function renderTagsCloud() {
  document.getElementById('tags-cloud').innerHTML = TAGS.map(tag =>
    `<span class="tag-item" onclick="searchNews('${tag}')">${tag}</span>`
  ).join('');
}

// ============================================================
// VIDEO GRID
// ============================================================
function renderVideoGrid() {
  document.getElementById('video-grid').innerHTML = VIDEOS.map(v => `
    <div class="video-card" onclick="alert('Video: ${v.title}')">
      <div class="video-thumb">
        <img class="video-thumb-img" src="${v.thumb}" alt="${v.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${v.id}v/600/400'" />
        <div class="video-thumb-overlay">
          <div class="play-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
        </div>
        <span class="video-duration">${v.duration}</span>
      </div>
      <div class="video-info">
        <h4>${v.title}</h4>
        <div class="video-meta">${v.views} ko'rishlar · ${v.time}</div>
      </div>
    </div>
  `).join('');
}

// ============================================================
// ARTICLE MODAL
// ============================================================
function openArticle(id) {
  const art = ARTICLES.find(a => a.id === id);
  if (!art) return;

  document.getElementById('modal-content').innerHTML = `
    <div class="modal-category">
      <span class="cat-pill ${getCatClass(art.category)}">${getCatLabel(art.category)}</span>
    </div>
    <h2 class="modal-title">${art.title}</h2>
    <div class="modal-meta">
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        ${art.author}
      </span>
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        ${art.date}
      </span>
      <span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        ${formatViews(art.views)} ko'rish
      </span>
    </div>
    <img class="modal-img" src="${art.image}" alt="${art.title}" onerror="this.src='https://picsum.photos/seed/${art.id}m/800/500'" />
    <div class="modal-body">
      <p>${art.body}</p>
      <p>Xalqaro ekspertlar mamlakatimizda amalga oshirilayotgan investitsiya islohotlari va raqamli transformatsiya jarayonlarini yuqori baholamoqda. 2025 yilga kelib mazkur sohalarda sezilarli natijalarga erishilishi kutilmoqda.</p>
    </div>
    <div class="modal-tags">
      ${art.tags.map(t => `<span class="tag-item">${t}</span>`).join('')}
    </div>
    <div class="modal-share">
      <span>Ulashing:</span>
      <button class="share-btn tg" onclick="alert('Telegram orqali ulashildi!')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.585l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.978.974z"/></svg>
        Telegram
      </button>
      <button class="share-btn" onclick="copyLink()">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        Havolani nusxalash
      </button>
    </div>
  `;

  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event, force = false) {
  if (!force && event && event.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal(null, true);
});

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    alert("Havola nusxalandi!");
  }).catch(() => {
    alert("Nusxalab bo'lmadi.");
  });
}

// ============================================================
// SEARCH
// ============================================================
function toggleSearch() {
  const bar   = document.getElementById('search-bar');
  const input = document.getElementById('search-input');
  bar.classList.toggle('visible');
  if (bar.classList.contains('visible')) {
    setTimeout(() => input.focus(), 50);
  } else {
    input.value = '';
    document.getElementById('search-results').innerHTML = '';
  }
}

function searchNews(query) {
  const q       = (query || '').toLowerCase().trim();
  const results = document.getElementById('search-results');

  if (!q) { results.innerHTML = ''; return; }

  const matches = ARTICLES.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.excerpt.toLowerCase().includes(q) ||
    a.tags.some(t => t.toLowerCase().includes(q)) ||
    a.category.toLowerCase().includes(q)
  );

  if (!matches.length) {
    results.innerHTML = `<div style="padding:12px;color:var(--text-muted);font-size:13px;">Natija topilmadi</div>`;
    return;
  }

  results.innerHTML = matches.slice(0, 5).map(a => `
    <div class="search-result-item" onclick="openArticle(${a.id}); toggleSearch()">
      <span class="cat-pill ${getCatClass(a.category)}">${getCatLabel(a.category)}</span>
      <h5>${a.title}</h5>
    </div>
  `).join('');
}

// ============================================================
// NEWSLETTER
// ============================================================
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email').value;
  if (email) {
    document.getElementById('newsletter-success').style.display = 'block';
    document.getElementById('newsletter-email').value = '';
    setTimeout(() => {
      document.getElementById('newsletter-success').style.display = 'none';
    }, 4000);
  }
}

// ============================================================
// I18N — LANGUAGE SWITCHER
// ============================================================
function switchLang(lang) {
  currentLang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.id === `lang-${lang}`);
  });

  const t = I18N[lang] || I18N.uz;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
}

// ============================================================
// SCROLL BEHAVIOR
// ============================================================
function initScrollBehavior() {
  const scrollTop = document.getElementById('scroll-top');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    scrollTop.classList.toggle('visible', scrollY > 400);
    lastScrollY = scrollY;
  }, { passive: true });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// COOKIE NOTICE
// ============================================================
function initCookieNotice() {
  if (!localStorage.getItem('xabar_cookies')) {
    document.getElementById('cookie-notice').style.display = 'flex';
  } else {
    document.getElementById('cookie-notice').style.display = 'none';
  }
}

function acceptCookies() {
  localStorage.setItem('xabar_cookies', '1');
  const notice = document.getElementById('cookie-notice');
  notice.style.opacity = '0';
  notice.style.transform = 'translateX(-20px)';
  notice.style.transition = 'opacity 0.3s, transform 0.3s';
  setTimeout(() => notice.remove(), 350);
}

// ============================================================
// MOBILE MENU
// ============================================================
function toggleMobileMenu() {
  const nav  = document.getElementById('main-nav');
  const ham  = document.getElementById('hamburger');
  nav.classList.toggle('open');
  ham.classList.toggle('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', e => {
  const nav  = document.getElementById('main-nav');
  const ham  = document.getElementById('hamburger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !ham.contains(e.target)) {
    nav.classList.remove('open');
    ham.classList.remove('open');
  }
});

// ============================================================
// HELPERS
// ============================================================
function getCatClass(cat) {
  const map = {
    politics: 'cat-politics', economy: 'cat-economy', tech: 'cat-tech',
    sport: 'cat-sport', culture: 'cat-culture', society: 'cat-society',
    world: 'cat-world'
  };
  return map[cat] || 'cat-default';
}

function getCatLabel(cat) {
  const map = {
    politics: 'Siyosat', economy: 'Iqtisodiyot', tech: 'Texnologiya',
    sport: 'Sport', culture: 'Madaniyat', society: 'Jamiyat',
    world: 'Dunyo'
  };
  return map[cat] || cat;
}

function formatViews(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}
