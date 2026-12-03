/* ============================================================
   SETTINGS — fill these in. Empty links are hidden on the page.
   ============================================================ */
const LINKS = {
  fiverr:   "https://www.fiverr.com/sarvvaar",
  telegram: "https://t.me/sarvvaar",
  email:    "mailto:sarvarabduraxmonov2007@gmail.com",
  github:   "https://github.com/sarvvaar",
  linkedin: "https://www.linkedin.com/in/sarvar-abduraxmonov-64346a38a",
};
const PHOTO = "images/sarvar.jpg";  // e.g. "images/me.jpg" — leave empty to show initials

/* ============================================================
   Translations (English text lives in index.html)
   ============================================================ */
const I18N = {
  ru: {
    _title: "Сарвар — Python-разработчик: Telegram-боты и сайты",
    _desc: "Python-разработчик. Создаю Telegram-ботов, современные многоязычные сайты и бэкенды на Django.",
    nav_about: "Обо мне", nav_services: "Услуги", nav_projects: "Проекты", nav_skills: "Навыки", nav_contact: "Контакты",
    hero_badge: "Открыт для новых проектов",
    hero_hi: "Привет, я",
    hero_role: "Python-разработчик · Telegram-боты · Сайты",
    hero_lead: "Создаю Telegram-ботов, современные многоязычные сайты и бэкенды на Django, которые помогают малому бизнесу работать быстрее и выглядеть профессионально.",
    hero_cta1: "Мои работы", hero_cta2: "Связаться",
    about_eyebrow: "Обо мне",
    about_title: "Разработчик и студент Computer Science",
    about_p1: "Я студент направления Computer Science в Inha University в Ташкенте и фриланс Python-разработчик. Делаю практичные инструменты для малого бизнеса: ботов для заказов и бронирований, сайты на языке клиента и бэкенды, которые держат данные в порядке.",
    about_p2: "Пишу чистый, структурированный код, объясняю всё простыми словами и держу клиента в курсе на каждом этапе.",
    fact1: "языка: английский, русский, узбекский", fact2: "проектов сделано", fact3: "боты работают без выходных",
    srv_eyebrow: "Чем я занимаюсь", srv_title: "Услуги",
    s1_t: "Telegram-боты", s1_d: "Боты для заказов и бронирований, каталоги с кнопками, уведомления админу, рассылки и хранение данных в базе — на Python и aiogram.",
    s2_t: "Сайты для бизнеса", s2_d: "Быстрые адаптивные сайты с переключателем языков, галереей, картой, кнопками связи и базовым SEO — опубликованные и готовые к работе.",
    s3_t: "Бэкенды на Django", s3_d: "Бэкенды и админ-панели на Django и PostgreSQL: товары, заказы, пользователи и аккуратные модели данных.",
    s4_t: "Автоматизация", s4_d: "Python-скрипты, которые берут на себя рутину: обработка файлов, сбор данных и связка сервисов.",
    pr_eyebrow: "Избранные работы", pr_title: "Проекты",
    p1_tag: "Сайт · Работает", p1_t: "Многоязычный сайт для агроэкспортёра",
    p1_d: "Сайт компании Nargiz Sarvar, которая выращивает и экспортирует ферулу (асафетиду). Контент взят из PDF-каталога, переведён на три языка и превращён в быстрый сайт для телефонов с галереей, картой, WhatsApp, скачиваемым каталогом, SEO и превью ссылок.",
    visit: "Открыть сайт",
    code: "Код на GitHub",
    p2_tag: "Telegram-бот · Open source", p2_t: "Погодный бот для Узбекистана",
    p2_d: "Погода для любого района или города Узбекистана по названию или геолокации: почасовой прогноз, ежедневная рассылка в выбранное время и вечерние предупреждения об опасной погоде. Разворачивается на Linux-сервере как systemd-сервис.",
    p3_tag: "Бэкенд", p3_t: "Бэкенд интернет-магазина",
    p3_d: "Бэкенд интернет-магазина с товарами, заказами и пользователями на Django и PostgreSQL.",
    p4_tag: "Симуляция", p4_t: "Симуляция дорожного движения",
    p4_d: "Симуляция движения на C++: машины проезжают перекрёсток со светофорами.",
    sk_eyebrow: "Инструменты", sk_title: "Навыки",
    sk1: "Языки", sk2: "Фреймворки и инструменты", sk3: "Что для меня важно",
    c1: "Чистый код", c2: "Адаптивный дизайн", c3: "Многоязычность", c4: "Понятная коммуникация",
    ct_eyebrow: "Контакты", ct_title: "Есть идея проекта?",
    ct_lead: "Расскажите, что нужно — бот, сайт или бэкенд. Обычно отвечаю в течение нескольких часов.",
    ft_made: "Сделано вручную на HTML, CSS и JavaScript",
  },
  uz: {
    _title: "Sarvar — Python dasturchi: Telegram botlar va saytlar",
    _desc: "Python dasturchi. Telegram botlar, zamonaviy ko'p tilli saytlar va Django backendlar yarataman.",
    nav_about: "Men haqimda", nav_services: "Xizmatlar", nav_projects: "Loyihalar", nav_skills: "Ko'nikmalar", nav_contact: "Aloqa",
    hero_badge: "Yangi loyihalarga ochiqman",
    hero_hi: "Salom, men",
    hero_role: "Python dasturchi · Telegram botlar · Saytlar",
    hero_lead: "Kichik bizneslar tezroq ishlashi va internetda professional ko'rinishi uchun Telegram botlar, zamonaviy ko'p tilli saytlar va Django backendlar yarataman.",
    hero_cta1: "Ishlarimni ko'rish", hero_cta2: "Bog'lanish",
    about_eyebrow: "Men haqimda",
    about_title: "Dasturchi va Computer Science talabasi",
    about_p1: "Men Toshkentdagi Inha universitetida Computer Science yo'nalishida o'qiyman va frilanser Python dasturchiman. Kichik bizneslar uchun amaliy vositalar yarataman: buyurtma va bron qabul qiladigan botlar, mijoz o'z tilida o'qiy oladigan saytlar va ma'lumotlarni tartibda saqlaydigan backendlar.",
    about_p2: "Toza va tushunarli kod yozaman, hamma narsani sodda tilda tushuntiraman va har bir bosqichda mijozni xabardor qilib turaman.",
    fact1: "til: ingliz, rus, o'zbek", fact2: "loyiha bajarilgan", fact3: "dam olmaydigan botlar",
    srv_eyebrow: "Nima qilaman", srv_title: "Xizmatlar",
    s1_t: "Telegram botlar", s1_d: "Buyurtma va bron botlari, tugmali kataloglar, adminga xabarnomalar, ommaviy xabarlar va bazada saqlash — Python va aiogram'da.",
    s2_t: "Biznes saytlar", s2_d: "Til almashtirgich, galereya, xarita, aloqa tugmalari va SEO asoslari bilan tez va moslashuvchan saytlar — internetga joylangan holda.",
    s3_t: "Django backendlar", s3_d: "Django va PostgreSQL'da backend va admin panellar: mahsulotlar, buyurtmalar, foydalanuvchilar va tartibli ma'lumotlar modeli.",
    s4_t: "Avtomatlashtirish", s4_d: "Takroriy ishlarni bajaradigan Python skriptlar: fayllarni qayta ishlash, ma'lumot yig'ish va xizmatlarni bog'lash.",
    pr_eyebrow: "Tanlangan ishlar", pr_title: "Loyihalar",
    p1_tag: "Sayt · Ishlab turibdi", p1_t: "Qishloq xo'jaligi eksportyori uchun ko'p tilli sayt",
    p1_d: "Kovrak (asafetida) yetishtiradigan va eksport qiladigan Nargiz Sarvar korxonasi sayti. Kontent PDF katalogdan olinib, uch tilga o'girildi va galereya, xarita, WhatsApp, yuklab olinadigan katalog, SEO va havola kartochkasi bilan telefonbop tez saytga aylantirildi.",
    visit: "Saytni ochish",
    code: "GitHub'dagi kod",
    p2_tag: "Telegram bot · Open source", p2_t: "O'zbekiston uchun ob-havo boti",
    p2_d: "O'zbekistonning istalgan tumani yoki shahri uchun nomi yoki joylashuv bo'yicha ob-havo: soatma-soat prognoz, tanlangan vaqtda kundalik obuna va xavfli ob-havo haqida kechki ogohlantirishlar. Linux serverga systemd xizmati sifatida o'rnatiladi.",
    p3_tag: "Backend", p3_t: "Internet-do'kon backendi",
    p3_d: "Mahsulotlar, buyurtmalar va foydalanuvchilarga ega internet-do'kon backendi, Django va PostgreSQL'da.",
    p4_tag: "Simulyatsiya", p4_t: "Yo'l harakati simulyatsiyasi",
    p4_d: "C++ da yozilgan yo'l harakati simulyatsiyasi: svetofor boshqaradigan chorrahadan mashinalar o'tadi.",
    sk_eyebrow: "Vositalar", sk_title: "Ko'nikmalar",
    sk1: "Dasturlash tillari", sk2: "Freymvorklar va vositalar", sk3: "Men uchun muhim",
    c1: "Toza kod", c2: "Moslashuvchan dizayn", c3: "Ko'p tillilik", c4: "Tushunarli muloqot",
    ct_eyebrow: "Aloqa", ct_title: "Loyiha g'oyangiz bormi?",
    ct_lead: "Nima kerakligini yozing — bot, sayt yoki backend. Odatda bir necha soat ichida javob beraman.",
    ft_made: "HTML, CSS va JavaScript'da qo'lda yasalgan",
  },
};

/* ---------- Language ---------- */
const en = { _title: document.title, _desc: document.querySelector('meta[name=description]').content };
document.querySelectorAll('[data-i18n]').forEach(el => { en[el.dataset.i18n] ??= el.textContent; });
I18N.en = en;

function setLang(lang) {
  const d = I18N[lang] || en;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = d[el.dataset.i18n] ?? en[el.dataset.i18n]; });
  document.title = d._title;
  document.querySelector('meta[name=description]').content = d._desc;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  try { localStorage.setItem('sp-lang', lang); } catch (e) {}
}
let startLang = new URLSearchParams(location.search).get('lang');
if (!I18N[startLang]) { try { startLang = localStorage.getItem('sp-lang'); } catch (e) { startLang = null; } }
if (!I18N[startLang]) startLang = 'en';
setLang(startLang);
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

/* ---------- Theme ---------- */
document.querySelector('.theme-btn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('sp-theme', t); } catch (e) {}
});

/* ---------- Links & photo ---------- */
document.querySelectorAll('[data-link]').forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url; else a.hidden = true;
});
if (PHOTO) {
  const av = document.querySelector('.avatar');
  av.style.backgroundImage = `url('${PHOTO}')`;
  av.classList.add('has-photo');
}

/* ---------- Mobile menu ---------- */
const menu = document.getElementById('menu'), mBtn = document.querySelector('.menu-btn');
mBtn.addEventListener('click', () => { const o = menu.classList.toggle('open'); mBtn.setAttribute('aria-expanded', o); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); mBtn.setAttribute('aria-expanded', false); }));

document.getElementById('year').textContent = new Date().getFullYear();
