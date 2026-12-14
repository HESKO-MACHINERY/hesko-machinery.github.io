/* ════════════════════════════════════════════════════════════
   COMPANY DATA: fill in these fields.
   Empty fields stay hidden on the site.
   ════════════════════════════════════════════════════════════ */
const COMPANY = {
  registryNo: "",   // Ticaret Sicil No.,  e.g. "123456-5"
  mersisNo:   "",   // MERSİS No.,         e.g. "0123456789000001"
  taxOffice:  "",   // Vergi Dairesi,      e.g. "Bakırköy"
  taxNo:      "",   // Vergi No.,          e.g. "1234567890"
  phone:      "",   // Phone / WhatsApp,   e.g. "+90 5xx xxx xx xx"
  email:      "",   // Email for inquiries, e.g. "info@hesko.com.tr"
  telegram:   true, // show the Telegram button (uses the phone number)
  whatsapp:   true  // show the WhatsApp button (uses the phone number)
};

/* ════════════════════════════════════════════════════════════
   TRANSLATIONS
   ════════════════════════════════════════════════════════════ */
const I18N = {
  en: {
    "nav.about": "About", "nav.services": "Services", "nav.products": "Products", "nav.process": "Process", "nav.contact": "Contact", "nav.cta": "Get a quote",
    "hero.title": "General trading between <em>Türkiye</em> and the world.",
    "hero.lead": "HESKO Machinery sources, buys and ships industrial machinery, automotive products and general goods. We handle suppliers, paperwork and logistics, so your cargo arrives as agreed.",
    "hero.cta1": "Request a quote", "hero.cta2": "Our services",
    "hero.k1": "Head office", "hero.v1": "Bakırköy, İstanbul",
    "hero.k2": "Focus", "hero.v2": "Machinery · Automotive · Industry",
    "hero.k3": "Activity", "hero.v3": "Import · Export · Trade",
    "map.eu": "EUROPE", "map.bs": "BLACK SEA", "map.asia": "ASIA", "map.me": "MIDDLE EAST", "map.af": "AFRICA",
    "strip": "IMPORT · EXPORT · MACHINERY · AUTOMOTIVE · SPARE PARTS · INDUSTRIAL GOODS · LOGISTICS ·",
    "about.label": "About", "about.title": "A trading partner based in Istanbul",
    "about.p1": "HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş. is a general trading company headquartered in Bakırköy, Istanbul. We work in both directions: bringing equipment and goods into Türkiye, and supplying Turkish-made products to buyers abroad.",
    "about.p2": "Istanbul sits where Europe, Asia, the Middle East and the Black Sea region meet. From here we connect manufacturers and buyers and take care of everything in between: supplier selection, negotiation, quality checks, documentation and transport.",
    "about.pt1": "One point of contact for the whole deal", "about.pt2": "Clear terms and complete documentation", "about.pt3": "Supplier checks before shipment",
    "info.title": "Company details", "info.legal": "Legal name", "info.type": "Company type", "info.typeVal": "Anonim Şirket (Joint Stock Company)",
    "info.reg": "Trade registry no.", "info.mersis": "MERSİS no.", "info.tax": "Tax office / Tax no.", "info.hq": "Registered address",
    "info.phone": "Phone", "info.email": "Email", "info.scope": "Trade scope", "info.scopeVal": "Import · Export · General Trading",
    "svc.label": "Services", "svc.title": "Every step of a cross-border deal",
    "svc.lead": "From finding the product to delivery at your warehouse, one company is responsible for each stage.",
    "svc.1t": "Import", "svc.1d": "We source machinery, components and goods abroad and bring them into Türkiye, coordinating customs clearance.",
    "svc.2t": "Export", "svc.2d": "We supply products from Turkish manufacturers to buyers in other countries, from the first sample to the final shipment.",
    "svc.3t": "Sourcing & procurement", "svc.3d": "Tell us what you need. We find suppliers, compare offers and negotiate price and terms.",
    "svc.4t": "Logistics coordination", "svc.4d": "Sea, road, rail and air freight arranged door-to-door or port-to-port.",
    "svc.5t": "Documentation", "svc.5d": "Invoices, packing lists, certificates of origin and other papers, prepared correctly and on time.",
    "svc.6t": "Quality control", "svc.6d": "Goods are checked against the agreed specification before they leave the supplier.",
    "prod.label": "Products", "prod.title": "What we trade", "prod.lead": "Our core is machinery and automotive. Other goods are supplied on request.",
    "prod.1": "Industrial machinery", "prod.1d": "Production lines, machine tools, processing and packaging equipment.",
    "prod.2": "Automotive", "prod.2d": "Parts, accessories and equipment for passenger and commercial vehicles.",
    "prod.3": "Spare parts & components", "prod.3d": "Original and aftermarket parts, bearings, hydraulics, electrical components.",
    "prod.4": "Construction materials", "prod.4d": "Building materials, steel products and site equipment.",
    "prod.5": "Tools & hardware", "prod.5d": "Hand and power tools, fasteners, industrial consumables.",
    "prod.6": "General goods", "prod.6d": "Food, textiles, household and other goods on request.",
    "proc.label": "Process", "proc.title": "Five steps from inquiry to delivery",
    "proc.1t": "Inquiry", "proc.1d": "Send us the product, quantity and destination.",
    "proc.2t": "Offer", "proc.2d": "We find suppliers and send an offer with price, terms and lead time.",
    "proc.3t": "Contract", "proc.3d": "We agree delivery terms, payment and Incoterms.",
    "proc.4t": "Shipment", "proc.4d": "Production check, loading and preparation of documents.",
    "proc.5t": "Delivery", "proc.5d": "We follow the cargo to its destination and stay in touch until it is received.",
    "contact.label": "Contact", "contact.title": "Let's talk about your next shipment",
    "contact.lead": "Tell us the product, quantity and destination, and we'll come back with an offer.",
    "contact.addrk": "Address", "contact.mapLink": "Open in Google Maps",
    "f.name": "Name", "f.company": "Company", "f.email": "Email", "f.phone": "Phone", "f.msg": "Message",
    "f.msgph": "Product, quantity, destination country…", "f.send": "Send inquiry",
    "f.note": "Your email app will open with the message ready to send.",
    "f.noteWa": "WhatsApp will open with your message ready to send.",
    "f.noemail": "Inquiries can't be sent yet: no contact email or phone has been set up for this site.",
    "f.invalid": "Please fill in your name, a valid email and a message.",
    "f.subject": "Inquiry from website",
    "nav.home": "Home", "foot.pages": "Pages",
    "page.home.title": "HESKO Machinery — Import & Export, General Trading · Istanbul",
    "page.about.title": "About — HESKO Machinery", "page.services.title": "Services — HESKO Machinery",
    "page.products.title": "Products — HESKO Machinery", "page.process.title": "How we work — HESKO Machinery",
    "page.contact.title": "Contact — HESKO Machinery",
    "page.about.lead": "A general trading company headquartered in Bakırköy, Istanbul, working with machinery, automotive and industrial goods.",
    "page.process.lead": "One contact person from the first message to the delivered cargo.",
    "home.title": "Explore HESKO", "home.open": "Open",
    "home.about": "Who we are, where we are based and our company details.",
    "home.services": "Import, export, sourcing, logistics, documents and quality control.",
    "home.products": "Machinery and automotive at the core, other goods on request.",
    "home.process": "Five steps from the first inquiry to delivery.",
    "home.contact": "Address, map and a request form.",
    "foot.rights": "All rights reserved."
  },

  tr: {
    "nav.about": "Hakkımızda", "nav.services": "Hizmetler", "nav.products": "Ürünler", "nav.process": "Süreç", "nav.contact": "İletişim", "nav.cta": "Teklif alın",
    "hero.title": "Türkiye ile dünya arasında <em>genel ticaret.</em>",
    "hero.lead": "HESKO Machinery; endüstriyel makine, otomotiv ürünleri ve genel ticari mallar için tedarik, satın alma ve sevkiyatı üstlenir. Tedarikçi, evrak ve lojistik süreçlerini biz yönetiriz; yükünüz kararlaştırıldığı gibi teslim edilir.",
    "hero.cta1": "Teklif isteyin", "hero.cta2": "Hizmetlerimiz",
    "hero.k1": "Merkez ofis", "hero.v1": "Bakırköy, İstanbul",
    "hero.k2": "Odak", "hero.v2": "Makine · Otomotiv · Sanayi",
    "hero.k3": "Faaliyet", "hero.v3": "İthalat · İhracat · Ticaret",
    "map.eu": "AVRUPA", "map.bs": "KARADENİZ", "map.asia": "ASYA", "map.me": "ORTA DOĞU", "map.af": "AFRİKA",
    "strip": "İTHALAT · İHRACAT · MAKİNE · OTOMOTİV · YEDEK PARÇA · SANAYİ ÜRÜNLERİ · LOJİSTİK ·",
    "about.label": "Hakkımızda", "about.title": "İstanbul merkezli ticaret ortağınız",
    "about.p1": "HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş., merkezi İstanbul Bakırköy'de bulunan bir genel ticaret şirketidir. İki yönde çalışıyoruz: ekipman ve malları Türkiye'ye getiriyor, Türk üretimi ürünleri yurt dışındaki alıcılara tedarik ediyoruz.",
    "about.p2": "İstanbul; Avrupa, Asya, Orta Doğu ve Karadeniz bölgesinin buluştuğu noktadadır. Buradan üreticileri ve alıcıları buluşturuyor, aradaki tüm adımları üstleniyoruz: tedarikçi seçimi, müzakere, kalite kontrol, belgeler ve taşıma.",
    "about.pt1": "Tüm süreç için tek muhatap", "about.pt2": "Şeffaf şartlar ve eksiksiz belgeler", "about.pt3": "Sevkiyat öncesi tedarikçi kontrolü",
    "info.title": "Şirket bilgileri", "info.legal": "Ticari unvan", "info.type": "Şirket türü", "info.typeVal": "Anonim Şirket",
    "info.reg": "Ticaret sicil no.", "info.mersis": "MERSİS no.", "info.tax": "Vergi dairesi / Vergi no.", "info.hq": "Adres",
    "info.phone": "Telefon", "info.email": "E-posta", "info.scope": "Faaliyet alanı", "info.scopeVal": "İthalat · İhracat · Genel Ticaret",
    "svc.label": "Hizmetler", "svc.title": "Dış ticaretin tüm adımları tek elden",
    "svc.lead": "Ürünün bulunmasından deponuza teslimata kadar her aşamanın sorumluluğu tek bir şirkette.",
    "svc.1t": "İthalat", "svc.1d": "Yurt dışından makine, ekipman ve malları bulur, gümrük işlemlerini koordine ederek Türkiye'ye getiririz.",
    "svc.2t": "İhracat", "svc.2d": "Türk üreticilerin ürünlerini yurt dışındaki alıcılara, ilk numuneden son sevkiyata kadar tedarik ederiz.",
    "svc.3t": "Tedarik ve satın alma", "svc.3d": "İhtiyacınızı söyleyin: tedarikçileri buluruz, teklifleri karşılaştırır, fiyat ve şartları müzakere ederiz.",
    "svc.4t": "Lojistik koordinasyonu", "svc.4d": "Deniz, kara, demiryolu ve hava taşımacılığını kapıdan kapıya veya limandan limana organize ederiz.",
    "svc.5t": "Belgeler", "svc.5d": "Fatura, çeki listesi, menşe şahadetnamesi ve diğer belgeler eksiksiz ve zamanında hazırlanır.",
    "svc.6t": "Kalite kontrol", "svc.6d": "Mallar, tedarikçiden çıkmadan önce kararlaştırılan şartnameye göre kontrol edilir.",
    "prod.label": "Ürünler", "prod.title": "Ticaretini yaptığımız ürünler", "prod.lead": "Ana alanlarımız makine ve otomotivdir. Diğer ürünler talep üzerine tedarik edilir.",
    "prod.1": "Endüstriyel makineler", "prod.1d": "Üretim hatları, takım tezgâhları, işleme ve paketleme ekipmanları.",
    "prod.2": "Otomotiv", "prod.2d": "Binek ve ticari araçlar için parça, aksesuar ve ekipman.",
    "prod.3": "Yedek parça ve komponentler", "prod.3d": "Orijinal ve muadil parçalar, rulmanlar, hidrolik ve elektrik bileşenleri.",
    "prod.4": "İnşaat malzemeleri", "prod.4d": "Yapı malzemeleri, çelik ürünleri ve şantiye ekipmanları.",
    "prod.5": "El aletleri ve hırdavat", "prod.5d": "El ve elektrikli aletler, bağlantı elemanları, endüstriyel sarf malzemeleri.",
    "prod.6": "Genel ticari mallar", "prod.6d": "Gıda, tekstil, ev ürünleri ve diğer mallar talep üzerine.",
    "proc.label": "Süreç", "proc.title": "Talepten teslimata beş adım",
    "proc.1t": "Talep", "proc.1d": "Ürünü, miktarı ve varış noktasını bize iletin.",
    "proc.2t": "Teklif", "proc.2d": "Tedarikçileri belirler; fiyat, şartlar ve teslim süresiyle teklif göndeririz.",
    "proc.3t": "Sözleşme", "proc.3d": "Teslim şartlarını, ödemeyi ve Incoterms'i netleştiririz.",
    "proc.4t": "Sevkiyat", "proc.4d": "Üretim kontrolü, yükleme ve belgelerin hazırlanması.",
    "proc.5t": "Teslimat", "proc.5d": "Yükü varış noktasına kadar takip eder, teslim alınana kadar iletişimde kalırız.",
    "contact.label": "İletişim", "contact.title": "Bir sonraki sevkiyatınızı konuşalım",
    "contact.lead": "Ürünü, miktarı ve varış yerini yazın; size teklifle dönelim.",
    "contact.addrk": "Adres", "contact.mapLink": "Google Haritalar'da aç",
    "f.name": "Ad Soyad", "f.company": "Şirket", "f.email": "E-posta", "f.phone": "Telefon", "f.msg": "Mesaj",
    "f.msgph": "Ürün, miktar, varış ülkesi…", "f.send": "Talebi gönder",
    "f.note": "E-posta uygulamanız hazır bir mesajla açılacaktır.",
    "f.noteWa": "WhatsApp, mesajınız hazır şekilde açılacaktır.",
    "f.noemail": "Talep henüz gönderilemiyor: bu site için iletişim e-postası veya telefonu tanımlanmadı.",
    "f.invalid": "Lütfen adınızı, geçerli bir e-posta adresini ve mesajınızı girin.",
    "f.subject": "Web sitesinden talep",
    "nav.home": "Ana sayfa", "foot.pages": "Sayfalar",
    "page.home.title": "HESKO Machinery — İthalat ve İhracat, Genel Ticaret · İstanbul",
    "page.about.title": "Hakkımızda — HESKO Machinery", "page.services.title": "Hizmetler — HESKO Machinery",
    "page.products.title": "Ürünler — HESKO Machinery", "page.process.title": "Süreç — HESKO Machinery",
    "page.contact.title": "İletişim — HESKO Machinery",
    "page.about.lead": "Merkezi İstanbul Bakırköy'de bulunan; makine, otomotiv ve sanayi ürünleri alanında çalışan bir genel ticaret şirketi.",
    "page.process.lead": "İlk mesajdan teslim edilen yüke kadar tek bir muhatap.",
    "home.title": "HESKO'yu keşfedin", "home.open": "Aç",
    "home.about": "Kim olduğumuz, nerede bulunduğumuz ve şirket bilgilerimiz.",
    "home.services": "İthalat, ihracat, tedarik, lojistik, belgeler ve kalite kontrol.",
    "home.products": "Odağımız makine ve otomotiv; diğer ürünler talep üzerine.",
    "home.process": "İlk talepten teslimata beş adım.",
    "home.contact": "Adres, harita ve talep formu.",
    "foot.rights": "Tüm hakları saklıdır."
  },

  ru: {
    "nav.about": "О компании", "nav.services": "Услуги", "nav.products": "Продукция", "nav.process": "Как мы работаем", "nav.contact": "Контакты", "nav.cta": "Запросить цену",
    "hero.title": "Генеральная торговля между <em>Турцией</em> и миром.",
    "hero.lead": "HESKO Machinery находит, закупает и отправляет промышленное оборудование, автомобильную продукцию и товары общего назначения. Мы берём на себя поставщиков, документы и логистику, и груз приходит так, как договорились.",
    "hero.cta1": "Запросить предложение", "hero.cta2": "Наши услуги",
    "hero.k1": "Главный офис", "hero.v1": "Бакыркёй, Стамбул",
    "hero.k2": "Направления", "hero.v2": "Оборудование · Авто · Промышленность",
    "hero.k3": "Деятельность", "hero.v3": "Импорт · Экспорт · Торговля",
    "map.eu": "ЕВРОПА", "map.bs": "ЧЁРНОЕ МОРЕ", "map.asia": "АЗИЯ", "map.me": "БЛИЖНИЙ ВОСТОК", "map.af": "АФРИКА",
    "strip": "ИМПОРТ · ЭКСПОРТ · ОБОРУДОВАНИЕ · АВТОМОБИЛЬНАЯ ОТРАСЛЬ · ЗАПЧАСТИ · ПРОМЫШЛЕННЫЕ ТОВАРЫ · ЛОГИСТИКА ·",
    "about.label": "О компании", "about.title": "Торговый партнёр со штаб-квартирой в Стамбуле",
    "about.p1": "HESKO MACHİNERY SANAYİ OTOMOTİV TİCARET A.Ş. — генеральная торговая компания с главным офисом в районе Бакыркёй, Стамбул. Мы работаем в обоих направлениях: ввозим оборудование и товары в Турцию и поставляем турецкую продукцию покупателям за рубежом.",
    "about.p2": "Стамбул находится на пересечении Европы, Азии, Ближнего Востока и Черноморского региона. Отсюда мы связываем производителей и покупателей и берём на себя всё, что между ними: выбор поставщика, переговоры, контроль качества, документы и перевозку.",
    "about.pt1": "Один контакт на всю сделку", "about.pt2": "Прозрачные условия и полный пакет документов", "about.pt3": "Проверка поставщика до отгрузки",
    "info.title": "Реквизиты компании", "info.legal": "Юридическое наименование", "info.type": "Форма компании", "info.typeVal": "Anonim Şirket (акционерное общество)",
    "info.reg": "Торговый реестр №", "info.mersis": "MERSİS №", "info.tax": "Налоговая / ИНН", "info.hq": "Юридический адрес",
    "info.phone": "Телефон", "info.email": "Эл. почта", "info.scope": "Деятельность", "info.scopeVal": "Импорт · Экспорт · Генеральная торговля",
    "svc.label": "Услуги", "svc.title": "Полный цикл внешнеторговой сделки",
    "svc.lead": "От поиска товара до доставки на ваш склад: за каждый этап отвечает одна компания.",
    "svc.1t": "Импорт", "svc.1d": "Находим оборудование, комплектующие и товары за рубежом и ввозим их в Турцию, координируя таможенное оформление.",
    "svc.2t": "Экспорт", "svc.2d": "Поставляем продукцию турецких производителей покупателям в других странах, от первого образца до финальной отгрузки.",
    "svc.3t": "Поиск и закупка", "svc.3d": "Расскажите, что нужно: мы найдём поставщиков, сравним предложения и согласуем цену и условия.",
    "svc.4t": "Логистика", "svc.4d": "Организуем морские, автомобильные, железнодорожные и авиаперевозки до двери или до порта.",
    "svc.5t": "Документы", "svc.5d": "Инвойсы, упаковочные листы, сертификаты происхождения и другие документы, оформленные правильно и в срок.",
    "svc.6t": "Контроль качества", "svc.6d": "Проверяем товар на соответствие согласованной спецификации до отправки от поставщика.",
    "prod.label": "Продукция", "prod.title": "Чем мы торгуем", "prod.lead": "Основные направления: оборудование и автомобильная отрасль. Другие товары поставляем по запросу.",
    "prod.1": "Промышленное оборудование", "prod.1d": "Производственные линии, станки, оборудование для переработки и упаковки.",
    "prod.2": "Автомобильная продукция", "prod.2d": "Запчасти, аксессуары и оборудование для легкового и коммерческого транспорта.",
    "prod.3": "Запчасти и комплектующие", "prod.3d": "Оригинальные и аналоговые детали, подшипники, гидравлика, электрокомпоненты.",
    "prod.4": "Строительные материалы", "prod.4d": "Стройматериалы, металлопрокат и оборудование для строительных площадок.",
    "prod.5": "Инструменты и метизы", "prod.5d": "Ручной и электроинструмент, крепёж, промышленные расходные материалы.",
    "prod.6": "Товары общего назначения", "prod.6d": "Продукты питания, текстиль, товары для дома и другое по запросу.",
    "proc.label": "Как мы работаем", "proc.title": "Пять шагов от запроса до доставки",
    "proc.1t": "Запрос", "proc.1d": "Сообщите товар, количество и пункт назначения.",
    "proc.2t": "Предложение", "proc.2d": "Подбираем поставщиков и присылаем предложение: цена, условия, сроки.",
    "proc.3t": "Контракт", "proc.3d": "Согласовываем условия поставки, оплату и Incoterms.",
    "proc.4t": "Отгрузка", "proc.4d": "Проверка производства, погрузка и оформление документов.",
    "proc.5t": "Доставка", "proc.5d": "Отслеживаем груз до места назначения и остаёмся на связи до получения.",
    "contact.label": "Контакты", "contact.title": "Обсудим вашу следующую поставку",
    "contact.lead": "Опишите товар, объём и направление, и мы ответим с предложением.",
    "contact.addrk": "Адрес", "contact.mapLink": "Открыть в Google Картах",
    "f.name": "Имя", "f.company": "Компания", "f.email": "Эл. почта", "f.phone": "Телефон", "f.msg": "Сообщение",
    "f.msgph": "Товар, количество, страна назначения…", "f.send": "Отправить запрос",
    "f.note": "Откроется ваш почтовый клиент с готовым письмом.",
    "f.noteWa": "Откроется WhatsApp с готовым сообщением.",
    "f.noemail": "Запрос пока нельзя отправить: для сайта не указаны почта или телефон.",
    "f.invalid": "Укажите имя, корректный email и сообщение.",
    "f.subject": "Запрос с сайта",
    "nav.home": "Главная", "foot.pages": "Разделы",
    "page.home.title": "HESKO Machinery — импорт, экспорт и генеральная торговля · Стамбул",
    "page.about.title": "О компании — HESKO Machinery", "page.services.title": "Услуги — HESKO Machinery",
    "page.products.title": "Продукция — HESKO Machinery", "page.process.title": "Как мы работаем — HESKO Machinery",
    "page.contact.title": "Контакты — HESKO Machinery",
    "page.about.lead": "Генеральная торговая компания с главным офисом в Бакыркёй, Стамбул: оборудование, автомобильная продукция и промышленные товары.",
    "page.process.lead": "Один контакт от первого сообщения до доставленного груза.",
    "home.title": "Разделы HESKO", "home.open": "Открыть",
    "home.about": "Кто мы, где находимся и реквизиты компании.",
    "home.services": "Импорт, экспорт, поиск поставщиков, логистика, документы и контроль качества.",
    "home.products": "Основа — оборудование и автомобильная продукция, остальное по запросу.",
    "home.process": "Пять шагов от первого запроса до доставки.",
    "home.contact": "Адрес, карта и форма запроса.",
    "foot.rights": "Все права защищены."
  }
};

/* ════════════════════════════════════════════════════════════ */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const digits = (s) => String(s || "").replace(/[^\d]/g, "");

  /* Company data */
  const data = Object.assign({}, COMPANY, {
    taxLine: COMPANY.taxNo ? (COMPANY.taxOffice ? COMPANY.taxOffice + " / " + COMPANY.taxNo : COMPANY.taxNo) : ""
  });
  const phoneDigits = digits(COMPANY.phone);
  const hrefs = {
    tel: phoneDigits ? "tel:+" + phoneDigits : "",
    mailto: COMPANY.email ? "mailto:" + COMPANY.email : "",
    wa: phoneDigits && COMPANY.whatsapp ? "https://wa.me/" + phoneDigits : "",
    tg: phoneDigits && COMPANY.telegram ? "https://t.me/+" + phoneDigits : ""
  };

  $$("[data-if]").forEach((el) => { el.hidden = !String(data[el.dataset.if] || "").trim(); });
  $$("[data-company]").forEach((el) => { el.textContent = data[el.dataset.company] || ""; });
  $$("[data-href]").forEach((el) => {
    const h = hrefs[el.dataset.href];
    if (h) el.setAttribute("href", h); else el.hidden = true;
  });

  /* Language */
  const langs = Object.keys(I18N);
  let lang = "en";
  try { lang = localStorage.getItem("hesko-lang") || ""; } catch (e) {}
  if (!langs.includes(lang)) {
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    lang = langs.includes(nav) ? nav : "en";
  }

  function setLang(l) {
    lang = l;
    const dict = I18N[l];
    const t = (k) => (dict[k] != null ? dict[k] : I18N.en[k]);
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = t(el.dataset.i18nHtml); if (v != null) el.innerHTML = v; });
    $$("[data-i18n-ph]").forEach((el) => { const v = t(el.dataset.i18nPh); if (v != null) el.placeholder = v; });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    const title = t("page." + (document.body.dataset.page || "home") + ".title");
    if (title) document.title = title;
    updateFormNote();
    try { localStorage.setItem("hesko-lang", l); } catch (e) {}
  }
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* Mobile nav */
  const burger = $(".burger"), nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false"); nav.classList.remove("open");
  }));

  /* Form (contact page only): email if set, otherwise WhatsApp */
  const form = $("#inquiry"), note = $("#formNote");
  const channel = COMPANY.email ? "email" : (hrefs.wa ? "wa" : "");

  function updateFormNote(errKey) {
    if (!note) return;
    const d = I18N[lang];
    note.classList.toggle("is-error", Boolean(errKey) || !channel);
    if (errKey) note.textContent = d[errKey];
    else note.textContent = channel === "email" ? d["f.note"] : channel === "wa" ? d["f.noteWa"] : d["f.noemail"];
  }

  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    let ok = true;
    ["name", "email", "message"].forEach((n) => {
      const bad = !f[n].value.trim() || (n === "email" && !f[n].checkValidity());
      f[n].classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) { updateFormNote("f.invalid"); return; }
    if (!channel) { updateFormNote(); return; }
    updateFormNote();

    const d = I18N[lang];
    const body = [
      d["f.name"] + ": " + f.name.value.trim(),
      d["f.company"] + ": " + f.company.value.trim(),
      d["f.email"] + ": " + f.email.value.trim(),
      d["f.phone"] + ": " + f.phone.value.trim(),
      "",
      f.message.value.trim()
    ].join("\n");

    if (channel === "email") {
      location.href = "mailto:" + COMPANY.email + "?subject=" + encodeURIComponent(d["f.subject"] + " — " + f.name.value.trim()) + "&body=" + encodeURIComponent(body);
    } else {
      window.open(hrefs.wa + "?text=" + encodeURIComponent(d["f.subject"] + "\n\n" + body), "_blank", "noopener");
    }
  });
  if (form) form.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));

  /* Reveal on scroll */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  $("#year").textContent = new Date().getFullYear();
  setLang(lang);
})();
