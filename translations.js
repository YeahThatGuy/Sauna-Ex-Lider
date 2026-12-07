/*
 * Sauna Ex-Lider site copy and language switcher.
 * Facts follow the 999.md listing. Booking/contact link stays on the listing
 * because no phone number was available in the public listing text.
 */
(function () {
  const translations = {
    ro: {
      "brand.name": "Sauna Ex-Lider",
      "nav.experience": "Experiență",
      "nav.amenities": "Facilități",
      "nav.prices": "Prețuri",
      "nav.location": "Locație",
      "hero.eyebrow": "Saună finlandeză · Chișinău, sectorul Rîșcani",
      "hero.title": "Răgazul tău cald,<br>în inima Chișinăului.",
      "hero.description": "Bucură-te de saună finlandeză, bazin cu apă rece și o cameră de odihnă primitoare. Un loc potrivit pentru seri relaxante și întâlniri frumoase cu cei dragi.",
      "hero.cta": "Rezervează sauna",
      "hero.secondary": "Vezi facilitățile",
      "hero.note": "Lângă McDonald’s · Bulevardul Moscova 1/3",
      "experience.kicker": "Timp pentru tine",
      "experience.title": "Încetinește ritmul. Lasă căldura să-și facă efectul.",
      "experience.body": "Încălzește-te în sauna finlandeză, apoi răcorește-te în bazin sau cu căldarea de contrast. Continuă seara în camera de odihnă, cu Wi‑Fi la îndemână.",
      "amenities.kicker": "Tot ce-ți trebuie pentru o pauză bună",
      "amenities.title": "Facilități",
      "amenity.sauna.title": "Saună finlandeză",
      "amenity.sauna.body": "Aburi și căldură pentru o pauză adevărată.",
      "amenity.pool.title": "Bazin cu apă rece",
      "amenity.pool.body": "Răcorește-te după saună și schimbă ritmul.",
      "amenity.bucket.title": "Căldare de contrast",
      "amenity.bucket.body": "Un duș rece revigorant după sesiunea de saună.",
      "amenity.lounge.title": "Cameră de odihnă și Wi‑Fi",
      "amenity.lounge.body": "Relaxează-te și petrece timpul în voie.",
      "amenity.billiards.title": "Biliard",
      "amenity.billiards.body": "Adaugă o partidă de biliard serii tale.",
      "events.kicker": "Împreună e mai frumos",
      "events.title": "Un loc pentru momente de sărbătoare",
      "events.body": "Organizăm zile de naștere, seri între prieteni și întâlniri corporative. Alege ocazia, noi îți oferim cadrul pentru o seară relaxantă.",
      "events.cta": "Întreabă despre rezervare",
      "prices.kicker": "Simplu și transparent",
      "prices.title": "Prețuri",
      "prices.base.label": "Sauna · până la 6 persoane",
      "prices.base.value": "400 MDL / oră",
      "prices.extra.label": "Pentru fiecare persoană suplimentară",
      "prices.extra.value": "+50 MDL",
      "prices.billiards.label": "Biliard",
      "prices.billiards.value": "100 MDL / oră",
      "prices.note": "Prețurile sunt cele publicate în anunț. Pentru disponibilitate și rezervare, contactează-ne prin anunț.",
      "location.kicker": "Chișinău · sectorul Rîșcani",
      "location.title": "Aproape de tine",
      "location.address": "Bulevardul Moscova 1/3, Chișinău",
      "location.nearby": "În centrul cartierului Rîșcani, lângă McDonald’s.",
      "location.cta": "Deschide anunțul și contactează-ne",
      "gallery.title": "Spațiul nostru",
      "gallery.note": "Fotografii din locație",
      "footer.tagline": "Căldură, relaxare și timp petrecut frumos.",
      "footer.source": "Detalii și rezervări prin anunțul 999.md",
      "nav.facilities": "Facilități",
      "nav.gallery": "Galerie",
      "nav.book": "Rezervează",
      "hero.copy": "Bucură-te de saună finlandeză, bazin cu apă rece și o cameră de odihnă primitoare. Un loc potrivit pentru seri relaxante și întâlniri frumoase cu cei dragi.",
      "hero.scroll": "Descoperă sauna",
      "intro.kicker": "Timp pentru tine",
      "intro.title": "Încetinește ritmul. Lasă căldura să-și facă efectul.",
      "intro.copy": "Încălzește-te în sauna finlandeză, apoi răcorește-te în bazin sau cu căldarea de contrast. Continuă seara în camera de odihnă, cu Wi‑Fi la îndemână.",
      "intro.link": "Descoperă facilitățile",
      "stats.price": "400 MDL",
      "stats.guests": "până la 6 persoane",
      "stats.booking": "pe oră",
      "amenities.sauna": "Saună finlandeză",
      "amenities.saunaCopy": "Aburi și căldură pentru o pauză adevărată.",
      "amenities.pool": "Bazin cu apă rece",
      "amenities.poolCopy": "Răcorește-te după saună și schimbă ritmul.",
      "amenities.bucket": "Căldare de contrast",
      "amenities.bucketCopy": "Un duș rece revigorant după sesiunea de saună.",
      "amenities.lounge": "Cameră de odihnă și Wi‑Fi",
      "amenities.loungeCopy": "Relaxează-te și petrece timpul în voie.",
      "amenities.billiards": "Biliard",
      "amenities.billiardsCopy": "Adaugă o partidă de biliard serii tale.",
      "amenities.occasions": "Zile de naștere, seri cu prietenii și întâlniri corporative.",
      "amenities.occasionsCopy": "Sărbătorește împreună într-un cadru relaxant.",
      "gallery.kicker": "Vezi spațiul",
      "gallery.more": "Mai multe fotografii în anunț",
      "gallery.photo1": "Sauna Ex-Lider",
      "gallery.photo2": "Bazin și zonă de răcorire",
      "gallery.photo3": "Cameră de odihnă",
      "gallery.photo4": "Facilitățile saunei",
      "gallery.source": "Fotografii din anunțul 999.md",
      "booking.kicker": "Planifică-ți vizita",
      "booking.title": "Rezervă-ți timpul de relaxare",
      "booking.copy": "Verifică disponibilitatea și contactează-ne prin anunțul nostru.",
      "booking.rate": "Tarif de bază",
      "booking.perHour": "400 MDL / oră · până la 6 persoane",
      "booking.included": "Inclus: saună, bazin, căldare de contrast, cameră de odihnă și Wi‑Fi.",
      "booking.extra": "+50 MDL pentru fiecare persoană suplimentară · Biliard: 100 MDL / oră",
      "booking.call": "Deschide anunțul pentru rezervare",
      "booking.phoneNote": "Rezervări prin anunțul 999.md",
      "location.hint": "Bulevardul Moscova 1/3, centrul cartierului Rîșcani, lângă McDonald’s.",
      "footer.note": "Căldură, relaxare și timp petrecut frumos.",
      "meta.title": "Sauna Ex-Lider — saună finlandeză în Chișinău, sectorul Rîșcani",
      "meta.description": "Saună finlandeză în Chișinău, sectorul Rîșcani: bazin, căldare de contrast, cameră de odihnă, Wi‑Fi și biliard. 400 MDL/oră pentru până la 6 persoane."
      ,"nav.experience": "Experiență"
      ,"nav.book": "Rezervează"
      ,"hero.title": "Ritmul încetinește. Starea se schimbă."
      ,"hero.copy": "Saună finlandeză, bazin răcoritor și timp bun cu oamenii tăi, în Chișinău, sectorul Rîșcani."
      ,"hero.secondary": "Vezi galeria"
      ,"hero.scroll": "Derulează"
      ,"intro.title": "Căldură bună. Companie și mai bună."
      ,"intro.link": "Explorează facilitățile"
      ,"stats.price": "pe oră · până la 6 persoane"
      ,"stats.guests": "loc pentru gașca ta"
      ,"stats.booking": "rezervă prin 999.md"
      ,"amenities.sauna": "Saună finlandeză"
      ,"amenities.saunaCopy": "Abur fierbinte și pauză de la ritmul zilnic."
      ,"amenities.pool": "Bazin contrastant"
      ,"amenities.poolCopy": "Răcorește-te după saună și revino la energie."
      ,"amenities.bucket": "Căldare pentru contrast"
      ,"amenities.bucketCopy": "Un duș rece memorabil după sesiunea fierbinte."
      ,"amenities.lounge": "Cameră de odihnă"
      ,"amenities.loungeCopy": "Relaxează-te, stai la povești și bucură-te de Wi‑Fi."
      ,"amenities.billiards": "Biliard"
      ,"amenities.billiardsCopy": "Completează seara cu o partidă — 100 MDL/oră."
      ,"amenities.occasions": "Ocazii speciale"
      ,"amenities.occasionsCopy": "Zile de naștere, seri cu prietenii și întâlniri de echipă."
      ,"gallery.kicker": "Vezi. Simte. Rezervă."
      ,"gallery.more": "Vezi anunțul complet"
      ,"gallery.photo1": "Sauna finlandeză"
      ,"gallery.photo2": "Bazin pentru contrast"
      ,"gallery.photo3": "Cameră de odihnă"
      ,"gallery.photo4": "Biliard"
      ,"gallery.source": "Fotografii din spațiul Ex-Lider · Vezi galeria completă în anunț."
      ,"booking.kicker": "Următoarea ta pauză începe aici"
      ,"booking.title": "Fă loc pentru o seară bună."
      ,"booking.copy": "Verifică disponibilitatea și contactează-ne prin anunțul nostru."
      ,"booking.rate": "Tarif de bază"
      ,"booking.perHour": "/ oră · până la 6 persoane"
      ,"booking.included": "Saună, bazin, căldare de contrast, cameră de odihnă și Wi‑Fi."
      ,"booking.extra": "Fiecare persoană în plus · biliard 100 MDL/oră"
      ,"booking.call": "Deschide anunțul pentru rezervare"
      ,"booking.phoneNote": "Contactează-ne prin anunțul 999.md."
      ,"location.kicker": "Ușor de găsit"
      ,"location.title": "În inima Chișinăului."
      ,"location.hint": "Lângă McDonald’s · Bd. Moscova 1/3"
      ,"location.map": "Google Maps"
      ,"footer.note": "Căldură, relaxare și timp petrecut frumos."
      ,"section.photos": "Sauna Ex-Lider în imagini"
      ,"feature.sauna": "Saună finlandeză"
      ,"feature.pool": "Bazin contrastant"
      ,"feature.bucket": "Căldare de contrast"
      ,"feature.lounge": "Cameră de odihnă și Wi‑Fi"
      ,"feature.billiards": "Biliard · 100 MDL/oră"
      ,"pricing.title": "Prețuri clare, fără surprize"
      ,"pricing.base": "400 MDL / oră"
      ,"pricing.baseLabel": "Până la 6 persoane"
      ,"pricing.extra": "+50 MDL / persoană"
      ,"pricing.extraLabel": "Pentru fiecare persoană suplimentară"
      ,"pricing.billiards": "100 MDL / oră"
      ,"pricing.billiardsLabel": "Biliard"
      ,"reviews.kicker": "PĂRERILE OAMENILOR"
      ,"reviews.source": "Recenzii publicate pe Google"
      ,"reviews.title": "O seară bine petrecută."
      ,"location.eyebrow": "03 / CHIȘINĂU · RÎȘCANI"
      ,"section.features": "01 / EX-LIDER"
      ,"section.pricing": "02 / TARIFE"
      ,"phone.label": "Rezervează la telefon"
    },
    ru: {
      "brand.name": "Sauna Ex-Lider",
      "nav.experience": "Отдых",
      "nav.amenities": "Удобства",
      "nav.prices": "Цены",
      "nav.location": "Адрес",
      "hero.eyebrow": "Финская сауна · Кишинёв, район Рышкановка",
      "hero.title": "Тёплая пауза<br>в сердце Кишинёва.",
      "hero.description": "Финская сауна, бассейн с холодной водой и уютная комната отдыха — всё для спокойного вечера и приятной встречи с близкими.",
      "hero.cta": "Заказать сауну",
      "hero.secondary": "Удобства",
      "hero.note": "Рядом с McDonald’s · Московский проспект, 1/3",
      "experience.kicker": "Время для себя",
      "experience.title": "Замедлитесь и позвольте теплу расслабить вас.",
      "experience.body": "Согрейтесь в финской сауне, затем охладитесь в бассейне или контрастным обливным ведром. Продолжите вечер в комнате отдыха — Wi‑Fi доступен.",
      "amenities.kicker": "Всё для хорошего отдыха",
      "amenities.title": "Удобства",
      "amenity.sauna.title": "Финская сауна",
      "amenity.sauna.body": "Пар и тепло для полноценного отдыха.",
      "amenity.pool.title": "Бассейн с холодной водой",
      "amenity.pool.body": "Освежитесь после сауны и смените темп.",
      "amenity.bucket.title": "Контрастное обливное ведро",
      "amenity.bucket.body": "Бодрящее холодное обливание после сауны.",
      "amenity.lounge.title": "Комната отдыха и Wi‑Fi",
      "amenity.lounge.body": "Расслабляйтесь и проводите время в своё удовольствие.",
      "amenity.billiards.title": "Бильярд",
      "amenity.billiards.body": "Добавьте партию в бильярд к своему вечеру.",
      "events.kicker": "Вместе веселее",
      "events.title": "Место для особенных встреч",
      "events.body": "Можно провести день рождения, встречу с друзьями или корпоративное мероприятие. Выберите повод — мы предоставим место для приятного вечера.",
      "events.cta": "Уточнить бронирование",
      "prices.kicker": "Понятные цены",
      "prices.title": "Цены",
      "prices.base.label": "Сауна · до 6 человек",
      "prices.base.value": "400 MDL / час",
      "prices.extra.label": "За каждого дополнительного гостя",
      "prices.extra.value": "+50 MDL",
      "prices.billiards.label": "Бильярд",
      "prices.billiards.value": "100 MDL / час",
      "prices.note": "Указаны цены из объявления. Наличие свободного времени и бронирование уточняйте через объявление.",
      "location.kicker": "Кишинёв · район Рышкановка",
      "location.title": "Удобное расположение",
      "location.address": "Московский проспект, 1/3, Кишинёв",
      "location.nearby": "В центре Рышкановки, рядом с McDonald’s.",
      "location.cta": "Открыть объявление и связаться",
      "gallery.title": "Наша сауна",
      "gallery.note": "Фотографии помещения",
      "footer.tagline": "Тепло, отдых и приятное время вместе.",
      "footer.source": "Информация и бронирование через объявление на 999.md",
      "nav.facilities": "Удобства",
      "nav.gallery": "Галерея",
      "nav.book": "Заказать",
      "hero.copy": "Финская сауна, бассейн с холодной водой и уютная комната отдыха — всё для спокойного вечера и приятной встречи с близкими.",
      "hero.scroll": "Откройте для себя сауну",
      "intro.kicker": "Время для себя",
      "intro.title": "Замедлитесь и позвольте теплу расслабить вас.",
      "intro.copy": "Согрейтесь в финской сауне, затем охладитесь в бассейне или контрастным обливным ведром. Продолжите вечер в комнате отдыха — Wi‑Fi доступен.",
      "intro.link": "Удобства сауны",
      "stats.price": "400 MDL",
      "stats.guests": "до 6 человек",
      "stats.booking": "за час",
      "amenities.sauna": "Финская сауна",
      "amenities.saunaCopy": "Пар и тепло для полноценного отдыха.",
      "amenities.pool": "Бассейн с холодной водой",
      "amenities.poolCopy": "Освежитесь после сауны и смените темп.",
      "amenities.bucket": "Контрастное обливное ведро",
      "amenities.bucketCopy": "Бодрящее холодное обливание после сауны.",
      "amenities.lounge": "Комната отдыха и Wi‑Fi",
      "amenities.loungeCopy": "Расслабляйтесь и проводите время в своё удовольствие.",
      "amenities.billiards": "Бильярд",
      "amenities.billiardsCopy": "Добавьте партию в бильярд к своему вечеру.",
      "amenities.occasions": "Дни рождения, встречи с друзьями и корпоративные мероприятия.",
      "amenities.occasionsCopy": "Отмечайте события в спокойной и уютной обстановке.",
      "gallery.kicker": "Загляните внутрь",
      "gallery.more": "Больше фотографий в объявлении",
      "gallery.photo1": "Sauna Ex-Lider",
      "gallery.photo2": "Бассейн и зона охлаждения",
      "gallery.photo3": "Комната отдыха",
      "gallery.photo4": "Удобства сауны",
      "gallery.source": "Фотографии из объявления на 999.md",
      "booking.kicker": "Запланируйте визит",
      "booking.title": "Забронируйте время для отдыха",
      "booking.copy": "Уточните свободное время и свяжитесь с нами через объявление.",
      "booking.rate": "Базовый тариф",
      "booking.perHour": "400 MDL / час · до 6 человек",
      "booking.included": "Включено: сауна, бассейн, контрастное ведро, комната отдыха и Wi‑Fi.",
      "booking.extra": "+50 MDL за каждого дополнительного гостя · Бильярд: 100 MDL / час",
      "booking.call": "Открыть объявление для бронирования",
      "booking.phoneNote": "Бронирование через объявление на 999.md",
      "location.hint": "Московский проспект, 1/3, центр Рышкановки, рядом с McDonald’s.",
      "footer.note": "Тепло, отдых и приятное время вместе.",
      "meta.title": "Sauna Ex-Lider — финская сауна на Рышкановке, Кишинёв",
      "meta.description": "Финская сауна на Рышкановке в Кишинёве: бассейн, обливное ведро, комната отдыха, Wi‑Fi и бильярд. 400 MDL/час до 6 человек."
      ,"nav.experience": "Отдых"
      ,"nav.book": "Заказать"
      ,"hero.title": "Замедлитесь. Почувствуйте тепло."
      ,"hero.copy": "Финская сауна, прохладный бассейн и приятное время с близкими — в Кишинёве, район Рышкановка."
      ,"hero.secondary": "Фотогалерея"
      ,"hero.scroll": "Листайте вниз"
      ,"intro.title": "Тепло и отличная компания."
      ,"intro.link": "Удобства сауны"
      ,"stats.price": "в час · до 6 человек"
      ,"stats.guests": "место для вашей компании"
      ,"stats.booking": "бронирование через 999.md"
      ,"amenities.sauna": "Финская сауна"
      ,"amenities.saunaCopy": "Жаркий пар и пауза от ежедневной суеты."
      ,"amenities.pool": "Бассейн для контраста"
      ,"amenities.poolCopy": "Освежитесь после сауны и зарядитесь энергией."
      ,"amenities.bucket": "Контрастное ведро"
      ,"amenities.bucketCopy": "Бодрящее холодное обливание после парной."
      ,"amenities.lounge": "Комната отдыха"
      ,"amenities.loungeCopy": "Отдыхайте, общайтесь и пользуйтесь Wi‑Fi."
      ,"amenities.billiards": "Бильярд"
      ,"amenities.billiardsCopy": "Добавьте партию в бильярд — 100 MDL/час."
      ,"amenities.occasions": "Особые поводы"
      ,"amenities.occasionsCopy": "Дни рождения, встречи с друзьями и корпоративы."
      ,"gallery.kicker": "Посмотрите. Почувствуйте. Забронируйте."
      ,"gallery.more": "Все фото в объявлении"
      ,"gallery.photo1": "Финская сауна"
      ,"gallery.photo2": "Бассейн для контраста"
      ,"gallery.photo3": "Комната отдыха"
      ,"gallery.photo4": "Бильярд"
      ,"gallery.source": "Фотографии Ex-Lider · Полная галерея в объявлении."
      ,"booking.kicker": "Ваш отдых начинается здесь"
      ,"booking.title": "Время для хорошего вечера."
      ,"booking.copy": "Уточните наличие мест и свяжитесь с нами через объявление."
      ,"booking.rate": "Базовый тариф"
      ,"booking.perHour": "/ час · до 6 человек"
      ,"booking.included": "Сауна, бассейн, контрастное ведро, комната отдыха и Wi‑Fi."
      ,"booking.extra": "Каждый дополнительный гость · бильярд 100 MDL/час"
      ,"booking.call": "Открыть объявление для бронирования"
      ,"booking.phoneNote": "Свяжитесь с нами через объявление на 999.md."
      ,"location.kicker": "Нас легко найти"
      ,"location.title": "В сердце Кишинёва."
      ,"location.hint": "Рядом с McDonald’s · Московский проспект, 1/3"
      ,"location.map": "Google Maps"
      ,"footer.note": "Тепло, отдых и приятное время вместе."
      ,"section.photos": "Sauna Ex-Lider в фотографиях"
      ,"feature.sauna": "Финская сауна"
      ,"feature.pool": "Бассейн для контраста"
      ,"feature.bucket": "Контрастное ведро"
      ,"feature.lounge": "Комната отдыха и Wi‑Fi"
      ,"feature.billiards": "Бильярд · 100 MDL/час"
      ,"pricing.title": "Понятные цены без сюрпризов"
      ,"pricing.base": "400 MDL / час"
      ,"pricing.baseLabel": "До 6 человек"
      ,"pricing.extra": "+50 MDL / гость"
      ,"pricing.extraLabel": "За каждого дополнительного гостя"
      ,"pricing.billiards": "100 MDL / час"
      ,"pricing.billiardsLabel": "Бильярд"
      ,"reviews.kicker": "ОТЗЫВЫ ГОСТЕЙ"
      ,"reviews.source": "Отзывы опубликованы в Google"
      ,"reviews.title": "Вечер, проведённый с удовольствием."
      ,"location.eyebrow": "03 / КИШИНЁВ · РЫШКАНОВКА"
      ,"section.features": "01 / EX-LIDER"
      ,"section.pricing": "02 / ТАРИФЫ"
      ,"phone.label": "Закажите по телефону"
    },
    en: {
      "brand.name": "Sauna Ex-Lider",
      "nav.experience": "Experience",
      "nav.amenities": "Amenities",
      "nav.prices": "Prices",
      "nav.location": "Location",
      "hero.eyebrow": "Finnish sauna · Chișinău",
      "hero.title": "A warm pause<br>in the heart of Chișinău.",
      "hero.description": "Enjoy a Finnish sauna, a cool-water pool and a welcoming lounge. A lovely setting for a relaxing evening or time together with friends and family.",
      "hero.cta": "Book the sauna",
      "hero.secondary": "Explore amenities",
      "hero.note": "Near McDonald’s · 1/3 Moscova Boulevard",
      "experience.kicker": "Time for yourself",
      "experience.title": "Slow down and let the warmth do its work.",
      "experience.body": "Warm up in the Finnish sauna, then cool off in the pool or with the contrast bucket. Unwind in the lounge afterwards, with Wi‑Fi available.",
      "amenities.kicker": "Everything for a restorative break",
      "amenities.title": "Amenities",
      "amenity.sauna.title": "Finnish sauna",
      "amenity.sauna.body": "Steam and warmth for a proper reset.",
      "amenity.pool.title": "Cool-water pool",
      "amenity.pool.body": "Refresh yourself after the sauna and change the pace.",
      "amenity.bucket.title": "Contrast bucket",
      "amenity.bucket.body": "A bracing cold-water rinse after your sauna session.",
      "amenity.lounge.title": "Lounge and Wi‑Fi",
      "amenity.lounge.body": "Relax and enjoy your time at your own pace.",
      "amenity.billiards.title": "Billiards",
      "amenity.billiards.body": "Add a game of billiards to your evening.",
      "events.kicker": "Better together",
      "events.title": "A place for special occasions",
      "events.body": "Host a birthday, an evening with friends or a corporate gathering. Choose the occasion and enjoy a relaxed place to spend it.",
      "events.cta": "Ask about booking",
      "prices.kicker": "Clear and simple",
      "prices.title": "Prices",
      "prices.base.label": "Sauna · up to 6 people",
      "prices.base.value": "400 MDL / hour",
      "prices.extra.label": "Each additional guest",
      "prices.extra.value": "+50 MDL",
      "prices.billiards.label": "Billiards",
      "prices.billiards.value": "100 MDL / hour",
      "prices.note": "Prices are as listed in the advertisement. Check availability and make a booking through the listing.",
      "location.kicker": "Chișinău",
      "location.title": "Easy to find",
      "location.address": "1/3 Moscova Boulevard, Chișinău",
      "location.nearby": "In central Rîșcani, near McDonald’s.",
      "location.cta": "Open the listing to contact us",
      "gallery.title": "Our sauna",
      "gallery.note": "Photos of the venue",
      "footer.tagline": "Warmth, relaxation and good times together.",
      "footer.source": "Details and bookings through our 999.md listing",
      "nav.facilities": "Amenities",
      "nav.gallery": "Gallery",
      "nav.book": "Book",
      "hero.copy": "Enjoy a Finnish sauna, a cool-water pool and a welcoming lounge. A lovely setting for a relaxing evening or time together with friends and family.",
      "hero.scroll": "Explore the sauna",
      "intro.kicker": "Time for yourself",
      "intro.title": "Slow down and let the warmth do its work.",
      "intro.copy": "Warm up in the Finnish sauna, then cool off in the pool or with the contrast bucket. Unwind in the lounge afterwards, with Wi‑Fi available.",
      "intro.link": "Explore the amenities",
      "stats.price": "400 MDL",
      "stats.guests": "up to 6 people",
      "stats.booking": "per hour",
      "amenities.sauna": "Finnish sauna",
      "amenities.saunaCopy": "Steam and warmth for a proper reset.",
      "amenities.pool": "Cool-water pool",
      "amenities.poolCopy": "Refresh yourself after the sauna and change the pace.",
      "amenities.bucket": "Contrast bucket",
      "amenities.bucketCopy": "A bracing cold-water rinse after your sauna session.",
      "amenities.lounge": "Lounge and Wi‑Fi",
      "amenities.loungeCopy": "Relax and enjoy your time at your own pace.",
      "amenities.billiards": "Billiards",
      "amenities.billiardsCopy": "Add a game of billiards to your evening.",
      "amenities.occasions": "Birthdays, evenings with friends and corporate gatherings.",
      "amenities.occasionsCopy": "Celebrate together in a relaxed setting.",
      "gallery.kicker": "Take a look inside",
      "gallery.more": "More photos in the listing",
      "gallery.photo1": "Sauna Ex-Lider",
      "gallery.photo2": "Pool and cool-down area",
      "gallery.photo3": "Lounge",
      "gallery.photo4": "Sauna amenities",
      "gallery.source": "Photos from the 999.md listing",
      "booking.kicker": "Plan your visit",
      "booking.title": "Book some time to unwind",
      "booking.copy": "Check availability and contact us through our listing.",
      "booking.rate": "Base rate",
      "booking.perHour": "400 MDL / hour · up to 6 people",
      "booking.included": "Included: sauna, pool, contrast bucket, lounge and Wi‑Fi.",
      "booking.extra": "+50 MDL for each additional guest · Billiards: 100 MDL / hour",
      "booking.call": "Open the listing to book",
      "booking.phoneNote": "Bookings through our 999.md listing",
      "location.hint": "1/3 Moscova Boulevard, near McDonald’s.",
      "footer.note": "Warmth, relaxation and good times together.",
      "meta.title": "Sauna Ex-Lider — Finnish sauna in Chișinău",
      "meta.description": "Finnish sauna in Chișinău with a pool, contrast bucket, lounge, Wi‑Fi and billiards. 400 MDL/hour for up to 6 people."
      ,"nav.experience": "Experience"
      ,"nav.book": "Book"
      ,"hero.title": "Slow down. Feel the warmth."
      ,"hero.copy": "Finnish sauna, a refreshing pool and good times together in Chișinău."
      ,"hero.secondary": "View the gallery"
      ,"hero.scroll": "Scroll to explore"
      ,"intro.title": "Good warmth. Even better company."
      ,"intro.link": "Explore the amenities"
      ,"stats.price": "per hour · up to 6 guests"
      ,"stats.guests": "room for your group"
      ,"stats.booking": "book through 999.md"
      ,"amenities.sauna": "Finnish sauna"
      ,"amenities.saunaCopy": "Steamy warmth and a pause from the daily rush."
      ,"amenities.pool": "Cool-down pool"
      ,"amenities.poolCopy": "Refresh after the sauna and get your energy back."
      ,"amenities.bucket": "Contrast bucket"
      ,"amenities.bucketCopy": "A bracing cold rinse after a hot session."
      ,"amenities.lounge": "Rest lounge"
      ,"amenities.loungeCopy": "Unwind, catch up and enjoy Wi‑Fi."
      ,"amenities.billiards": "Billiards"
      ,"amenities.billiardsCopy": "Add a game to your evening — 100 MDL/hour."
      ,"amenities.occasions": "Special occasions"
      ,"amenities.occasionsCopy": "Birthdays, evenings with friends and team gatherings."
      ,"gallery.kicker": "See it. Feel it. Book it."
      ,"gallery.more": "See the full listing"
      ,"gallery.photo1": "Finnish sauna"
      ,"gallery.photo2": "Cool-down pool"
      ,"gallery.photo3": "Rest lounge"
      ,"gallery.photo4": "Billiards"
      ,"gallery.source": "Photos of Ex-Lider · See the full gallery in the listing."
      ,"booking.kicker": "Your next pause starts here"
      ,"booking.title": "Make room for a good evening."
      ,"booking.copy": "Check availability and contact us through our listing."
      ,"booking.rate": "Base rate"
      ,"booking.perHour": "/ hour · up to 6 guests"
      ,"booking.included": "Sauna, pool, contrast bucket, lounge and Wi‑Fi."
      ,"booking.extra": "Each extra guest · billiards 100 MDL/hour"
      ,"booking.call": "Open the listing to book"
      ,"booking.phoneNote": "Contact us through the 999.md listing."
      ,"location.kicker": "Easy to find"
      ,"location.title": "In the heart of Chișinău."
      ,"location.hint": "Near McDonald’s · 1/3 Moscova Boulevard"
      ,"location.map": "Google Maps"
      ,"footer.note": "Warmth, relaxation and good times together."
      ,"section.photos": "Sauna Ex-Lider in photos"
      ,"feature.sauna": "Finnish sauna"
      ,"feature.pool": "Cool-down pool"
      ,"feature.bucket": "Contrast bucket"
      ,"feature.lounge": "Rest lounge and Wi‑Fi"
      ,"feature.billiards": "Billiards · 100 MDL/hour"
      ,"pricing.title": "Clear prices, no surprises"
      ,"pricing.base": "400 MDL / hour"
      ,"pricing.baseLabel": "Up to 6 guests"
      ,"pricing.extra": "+50 MDL / guest"
      ,"pricing.extraLabel": "For each additional guest"
      ,"pricing.billiards": "100 MDL / hour"
      ,"pricing.billiardsLabel": "Billiards"
      ,"reviews.kicker": "GUEST REVIEWS"
      ,"reviews.source": "Reviews posted on Google"
      ,"reviews.title": "A great evening, well spent."
      ,"location.eyebrow": "03 / CHIȘINĂU"
      ,"section.features": "01 / EX-LIDER"
      ,"section.pricing": "02 / PRICES"
      ,"phone.label": "Book on the phone"
    }
  };

  const supported = Object.keys(translations);
  function setLanguage(lang) {
    const active = supported.includes(lang) ? lang : "ro";
    const copy = translations[active];
    document.documentElement.lang = active;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = copy[node.dataset.i18n];
      if (value !== undefined) node.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
      node.dataset.i18nAttr.split(",").forEach((entry) => {
        const [attribute, key] = entry.split(":");
        if (attribute && key && copy[key] !== undefined) node.setAttribute(attribute, copy[key]);
      });
    });
    document.querySelectorAll("[data-lang]").forEach((button) => {
      const selected = button.dataset.lang === active;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    const title = document.querySelector("title[data-i18n]");
    if (title && copy[title.dataset.i18n]) document.title = copy[title.dataset.i18n];
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = copy["meta.description"];
    try { localStorage.setItem("sauna-exlider-language", active); } catch (_) {}
  }

  window.SAUNA_TRANSLATIONS = translations;
  window.setLanguage = setLanguage;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
    let saved = "ro";
    try { saved = localStorage.getItem("sauna-exlider-language") || "ro"; } catch (_) {}
    setLanguage(saved);
  });
})();
