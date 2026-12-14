import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/* ════════════════════════════════════════════════════════════
   TRANSLATIONS: EN / TR / RU
   ════════════════════════════════════════════════════════════ */
const en = {
  nav: { services: 'Services', products: 'Products', process: 'Process', contact: 'Contact', quote: 'Get a quote', contactUs: 'Contact us', menu: 'Toggle navigation' },
  menu: {
    servicesTitle: 'Services', trade: 'Trade', operations: 'Operations',
    productsTitle: 'What we trade', core: 'Core', onRequest: 'On request',
    contactTitle: 'Contact', office: 'Head office', officeText: 'Bakırköy, İstanbul\nŞenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2',
    quoteText: 'Request a quote\nProduct, quantity, destination',
  },
  services: [
    { name: 'Import', desc: 'Machinery and goods brought into Türkiye, customs included' },
    { name: 'Export', desc: 'Turkish-made products supplied to buyers abroad' },
    { name: 'Sourcing & procurement', desc: 'Supplier search, offer comparison, negotiation' },
    { name: 'Logistics coordination', desc: 'Sea, road, rail and air freight' },
    { name: 'Documentation', desc: 'Invoices, packing lists, certificates of origin' },
    { name: 'Quality control', desc: 'Goods checked before they leave the supplier' },
  ],
  products: [
    { name: 'Industrial machinery', desc: 'Production lines, machine tools, packaging equipment' },
    { name: 'Automotive', desc: 'Parts, accessories and equipment for vehicles' },
    { name: 'Spare parts & components', desc: 'Bearings, hydraulics, electrical components' },
    { name: 'Construction materials', desc: 'Building materials, steel products, site equipment' },
    { name: 'Tools & hardware', desc: 'Hand and power tools, fasteners, consumables' },
    { name: 'General goods', desc: 'Food, textiles, household goods and more' },
  ],
  hero: {
    title: 'Trade without borders',
    sub: 'Import, export and general trading between Türkiye and the world',
    cta1: 'Request a quote', cta2: 'Our services',
    row1: ['Machinery', 'Automotive', 'Spare parts', 'Construction', 'Tools', 'General goods'],
    row2: ['Sea freight', 'Road', 'Rail', 'Air cargo', 'Customs', 'Quality control'],
    show: 'Click — build it from particles', hide: 'Click again to release',
  },
  life: {
    title: 'Every step of a <br/>cross-border deal',
    hint: 'Drag the wheel or use the arrows', prev: 'Previous stage', next: 'Next stage', wheel: 'Deal stages',
    stages: [
      { name: 'Inquiry', lead: 'Tell us what you need. Product, quantity and destination are enough to start.',
        features: ['Send a request by email, phone or WhatsApp', 'Share specifications, drawings or samples', 'Agree next steps with one contact person'] },
      { name: 'Sourcing', lead: 'We find suppliers, compare offers and negotiate price and terms.',
        features: ['Search manufacturers in Türkiye and abroad', 'Compare price, lead time and payment terms', 'Negotiate on your behalf'] },
      { name: 'Samples', lead: 'See the product before you commit to the full order.',
        features: ['Request samples, photos or factory videos', 'Compare them against your specification', 'Approve the final product before ordering'] },
      { name: 'Contract', lead: 'Clear terms are agreed before anything ships.',
        features: ['Agree Incoterms, payment and delivery schedule', 'Fix the specification in the contract', 'Issue the proforma invoice and order documents'] },
      { name: 'Payment', lead: 'Payment terms that fit the deal and protect both sides.',
        features: ['Agree prepayment, bank transfer or letter of credit', 'Tie payments to contract milestones', 'Receive invoices and payment documents on time'] },
      { name: 'Production', lead: 'For made-to-order goods, we follow production and keep the schedule visible.',
        features: ['Track production against the agreed timeline', 'Report progress and any delay early', 'Prepare export packing and marking'] },
      { name: 'Quality', lead: 'Goods are checked against the agreed specification before they leave the supplier.',
        features: ['Check quantity, specification and packing', 'Verify marking and labelling', 'Release shipment only after the check'] },
      { name: 'Shipment', lead: 'Sea, road, rail or air freight, with every document in order.',
        features: ['Book freight with reliable carriers', 'Prepare invoice, packing list and certificate of origin', 'Arrange loading and, on request, cargo insurance'] },
      { name: 'Customs', lead: 'Export and import clearance coordinated at both ends.',
        features: ['Prepare declarations and HS codes', 'Coordinate export clearance in Türkiye', 'Support import clearance at destination'] },
      { name: 'Delivery', lead: 'We follow the cargo to its destination and stay in touch until it is received.',
        features: ['Track the cargo along the route', 'Update you at every milestone', 'Close the deal with the full document set'] },
    ],
    chips: { quote: 'Request a quote', services: 'Services', products: 'Products' },
    visual: {
      inquiry: ['product', 'quantity', 'destination', 'deadline', 'your request', 'HESKO'],
      sourcing: ['request', 'supplier A', 'supplier B', 'supplier C', 'price · terms · lead time', 'best offer'],
      samples: ['sample A', 'sample B', 'specification', 'comparison', 'approved for order'],
      contract: ['contract', 'Incoterms', 'payment terms', 'delivery schedule', 'specification', 'proforma invoice'],
      payment: ['payment terms', 'prepayment', 'bank transfer', 'letter of credit', 'invoice', 'payment confirmed'],
      production: ['production', 'materials', 'manufacturing', 'packing', 'ready to ship'],
      quality: ['quality check', 'specification', 'quantity', 'packing', 'marking', 'approved for shipment'],
      shipment: ['shipment', 'sea', 'road', 'rail', 'air', 'invoice', 'packing list', 'certificate of origin', 'customs'],
      customs: ['export clearance', 'import clearance', 'HS code', 'declaration', 'certificate of origin', 'released'],
      delivery: ['İstanbul', 'loaded', 'in transit', 'customs', 'delivered', 'destination'],
    },
  },
  trade: {
    title: 'What we trade',
    text: 'Our core is industrial machinery and automotive. Other goods are supplied on request: tell us what you need.',
    cards: [
      { name: 'machinery', title: 'Industrial machinery and equipment', desc: 'Production lines, machine tools, processing and packaging equipment',
        leaves: ['machine tools', 'production lines', 'processing', 'packaging'] },
      { name: 'automotive', title: 'Automotive parts and equipment', desc: 'Parts, accessories and equipment for passenger and commercial vehicles',
        leaves: ['parts', 'accessories', 'equipment', 'commercial vehicles'] },
      { name: 'general goods', title: 'Industrial and general goods', desc: 'Spare parts, construction materials, tools, hardware and other goods on request',
        leaves: ['spare parts', 'construction', 'tools & hardware', 'on request'] },
    ],
    explore: 'Request a quote',
    groupsTitle: 'Product groups', sendTitle: 'What to send for a quote',
  },
  svc: {
    title: 'Services for the whole trade cycle',
    more: 'Discuss your request', moreMobile: 'Discuss your request',
    prev: 'Previous slide', next: 'Next slide',
    partner: 'One partner from the first inquiry to the final delivery',
    includedTitle: 'What our work includes', freightTitle: 'Freight we coordinate',
    stats: [
      { n: '6', label: 'Product groups we supply' },
      { n: '4', label: 'Freight modes: sea, road, rail, air' },
      { n: '1', label: 'Point of contact for the whole deal' },
    ],
  },
  cta: {
    title: 'Start your next shipment with HESKO',
    text: 'Send us the product, quantity and destination. We will come back with an offer.',
    primary: 'Request a quote', whatsapp: 'Write on WhatsApp', secondary: 'Our services',
    globe: 'Istanbul',
  },
  foot: {
    services: 'Services', products: 'Products', company: 'Company',
    formTitle: 'Request a quote',
    email: 'Your email', need: 'Product, quantity, destination', send: 'Send request',
    noChannel: 'Requests cannot be sent yet: no contact email or phone has been set up for this site.',
    invalid: 'Please enter a valid email and describe what you need.',
    sentEmail: 'Your email app has opened with the request ready to send.',
    sentWa: 'WhatsApp has opened with the request ready to send.',
    subject: 'Inquiry from website',
    reg: 'Trade registry no.', mersis: 'MERSİS no.', tax: 'Tax office / no.', phone: 'Phone', mail: 'Email',
    map: 'Open in Google Maps', location: 'Bakırköy, İstanbul · 40.98°N 28.80°E', top: 'Back to top', rights: 'All rights reserved.',
  },
  pages: {
    crumbs: 'Breadcrumb',
    home: { title: 'HESKO Machinery — Import & Export, General Trading · Istanbul' },
    services: { title: 'Services — HESKO Machinery', name: 'Services', sub: 'Import, export, sourcing, logistics, documents and quality control, handled by one team.' },
    products: { title: 'Products — HESKO Machinery', name: 'Products', sub: 'Industrial machinery and automotive at the core. Other goods are supplied on request.' },
    process: { title: 'How we work — HESKO Machinery', name: 'Process', sub: 'Ten stages from the first inquiry to delivery, with one contact person throughout.' },
    contact: { title: 'Contact — HESKO Machinery', name: 'Contact', sub: 'Head office in Bakırköy, İstanbul. Send a request and we will come back with an offer.' },
  },
  explore: {
    title: 'Explore HESKO', open: 'Open',
    cards: [
      { title: 'Services', desc: 'Import, export, sourcing, logistics, documents and quality control.' },
      { title: 'Products', desc: 'Industrial machinery, automotive and industrial goods.' },
      { title: 'Process', desc: 'Ten stages of a deal, from the first inquiry to delivery.' },
      { title: 'Contact', desc: 'Company details, the head office on the map and a request form.' },
    ],
    contactChips: ['Bakırköy, İstanbul', 'Request form', 'Company details'],
  },
  contact: {
    details: 'Company details', legal: 'Legal name', address: 'Address', phone: 'Phone', email: 'Email',
    formTitle: 'Request a quote', formText: 'Tell us what you need. Product, quantity and destination are enough to start.',
    optional: 'optional',
    f: { name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', product: 'Product', quantity: 'Quantity', destination: 'Destination', message: 'Details' },
    ph: { product: 'e.g. CNC lathe, brake pads, steel profiles', quantity: 'e.g. 2 units, 500 kg, 1 container', destination: 'City, country', message: 'Specifications, deadline, Incoterms…' },
    send: 'Send request',
    invalid: 'Please fill in your name, a valid email and the product.',
    mapTitle: 'HESKO head office on the map',
  },
}

const tr = {
  nav: { services: 'Hizmetler', products: 'Ürünler', process: 'Süreç', contact: 'İletişim', quote: 'Teklif alın', contactUs: 'Bize ulaşın', menu: 'Menüyü aç' },
  menu: {
    servicesTitle: 'Hizmetler', trade: 'Ticaret', operations: 'Operasyon',
    productsTitle: 'Ticaretini yaptığımız ürünler', core: 'Ana alanlar', onRequest: 'Talep üzerine',
    contactTitle: 'İletişim', office: 'Merkez ofis', officeText: 'Bakırköy, İstanbul\nŞenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2',
    quoteText: 'Teklif isteyin\nÜrün, miktar, varış noktası',
  },
  services: [
    { name: 'İthalat', desc: 'Makine ve mallar gümrük dahil Türkiye’ye getirilir' },
    { name: 'İhracat', desc: 'Türk üretimi ürünler yurt dışındaki alıcılara' },
    { name: 'Tedarik ve satın alma', desc: 'Tedarikçi arama, teklif karşılaştırma, müzakere' },
    { name: 'Lojistik koordinasyonu', desc: 'Deniz, kara, demiryolu ve hava taşımacılığı' },
    { name: 'Belgeler', desc: 'Fatura, çeki listesi, menşe şahadetnamesi' },
    { name: 'Kalite kontrol', desc: 'Mallar tedarikçiden çıkmadan kontrol edilir' },
  ],
  products: [
    { name: 'Endüstriyel makineler', desc: 'Üretim hatları, takım tezgâhları, paketleme ekipmanları' },
    { name: 'Otomotiv', desc: 'Araçlar için parça, aksesuar ve ekipman' },
    { name: 'Yedek parça ve komponentler', desc: 'Rulmanlar, hidrolik, elektrik bileşenleri' },
    { name: 'İnşaat malzemeleri', desc: 'Yapı malzemeleri, çelik ürünleri, şantiye ekipmanı' },
    { name: 'El aletleri ve hırdavat', desc: 'El ve elektrikli aletler, bağlantı elemanları, sarf' },
    { name: 'Genel ticari mallar', desc: 'Gıda, tekstil, ev ürünleri ve diğerleri' },
  ],
  hero: {
    title: 'Sınır tanımayan ticaret',
    sub: 'Türkiye ile dünya arasında ithalat, ihracat ve genel ticaret',
    cta1: 'Teklif isteyin', cta2: 'Hizmetlerimiz',
    row1: ['Makine', 'Otomotiv', 'Yedek parça', 'İnşaat', 'El aletleri', 'Genel mallar'],
    row2: ['Deniz yolu', 'Kara yolu', 'Demiryolu', 'Hava kargo', 'Gümrük', 'Kalite kontrol'],
    show: 'Tıklayın — parçacıklardan oluşsun', hide: 'Dağıtmak için tekrar tıklayın',
  },
  life: {
    title: 'Dış ticaretin <br/>tüm adımları tek elden',
    hint: 'Çarkı sürükleyin veya oklarla çevirin', prev: 'Önceki aşama', next: 'Sonraki aşama', wheel: 'İşlem aşamaları',
    stages: [
      { name: 'Talep', lead: 'İhtiyacınızı söyleyin. Başlamak için ürün, miktar ve varış noktası yeterli.',
        features: ['Talebinizi e-posta, telefon veya WhatsApp ile iletin', 'Şartname, çizim veya numuneleri paylaşın', 'Sonraki adımları tek muhatapla netleştirin'] },
      { name: 'Tedarik', lead: 'Tedarikçileri buluruz, teklifleri karşılaştırır, fiyat ve şartları müzakere ederiz.',
        features: ['Türkiye’de ve yurt dışında üretici araştırması', 'Fiyat, teslim süresi ve ödeme şartlarının karşılaştırılması', 'Sizin adınıza müzakere'] },
      { name: 'Numune', lead: 'Tüm siparişi vermeden önce ürünü görün.',
        features: ['Numune, fotoğraf veya fabrika videosu talep edin', 'Şartnamenizle karşılaştırın', 'Siparişten önce nihai ürünü onaylayın'] },
      { name: 'Sözleşme', lead: 'Sevkiyattan önce net şartlar üzerinde anlaşılır.',
        features: ['Incoterms, ödeme ve teslim takvimi netleşir', 'Şartname sözleşmeye yazılır', 'Proforma fatura ve sipariş belgeleri hazırlanır'] },
      { name: 'Ödeme', lead: 'İşleme uygun ve iki tarafı da koruyan ödeme şartları.',
        features: ['Peşin ödeme, havale veya akreditif üzerinde anlaşma', 'Ödemelerin sözleşme aşamalarına bağlanması', 'Fatura ve ödeme belgelerinin zamanında iletilmesi'] },
      { name: 'Üretim', lead: 'Siparişe özel ürünlerde üretimi takip eder, takvimi şeffaf tutarız.',
        features: ['Üretimin kararlaştırılan takvime göre takibi', 'İlerleme ve olası gecikmelerin erken bildirilmesi', 'İhracat ambalajı ve markalamanın hazırlanması'] },
      { name: 'Kalite', lead: 'Mallar, tedarikçiden çıkmadan önce kararlaştırılan şartnameye göre kontrol edilir.',
        features: ['Miktar, şartname ve ambalaj kontrolü', 'Markalama ve etiketlerin doğrulanması', 'Sevkiyat yalnızca kontrolden sonra onaylanır'] },
      { name: 'Sevkiyat', lead: 'Deniz, kara, demiryolu veya hava yolu; tüm belgeler eksiksiz.',
        features: ['Güvenilir taşıyıcılarla rezervasyon', 'Fatura, çeki listesi ve menşe şahadetnamesi', 'Yükleme ve talep halinde kargo sigortası'] },
      { name: 'Gümrük', lead: 'İhracat ve ithalat gümrük işlemleri iki uçta da koordine edilir.',
        features: ['Beyannameler ve GTİP kodlarının hazırlanması', 'Türkiye’de ihracat gümrüğünün koordinasyonu', 'Varış ülkesinde ithalat gümrüğüne destek'] },
      { name: 'Teslimat', lead: 'Yükü varış noktasına kadar takip eder, teslim alınana kadar iletişimde kalırız.',
        features: ['Yükün güzergâh boyunca takibi', 'Her aşamada bilgilendirme', 'Tam belge setiyle işlemin kapanışı'] },
    ],
    chips: { quote: 'Teklif isteyin', services: 'Hizmetler', products: 'Ürünler' },
    visual: {
      inquiry: ['ürün', 'miktar', 'varış noktası', 'termin', 'talebiniz', 'HESKO'],
      sourcing: ['talep', 'tedarikçi A', 'tedarikçi B', 'tedarikçi C', 'fiyat · şartlar · süre', 'en iyi teklif'],
      samples: ['numune A', 'numune B', 'şartname', 'karşılaştırma', 'siparişe onay'],
      contract: ['sözleşme', 'Incoterms', 'ödeme şartları', 'teslim takvimi', 'şartname', 'proforma fatura'],
      payment: ['ödeme şartları', 'peşin ödeme', 'havale', 'akreditif', 'fatura', 'ödeme onaylandı'],
      production: ['üretim', 'hammadde', 'imalat', 'ambalaj', 'sevkiyata hazır'],
      quality: ['kalite kontrol', 'şartname', 'miktar', 'ambalaj', 'markalama', 'sevkiyata onay'],
      shipment: ['sevkiyat', 'deniz', 'kara', 'demiryolu', 'hava', 'fatura', 'çeki listesi', 'menşe şahadetnamesi', 'gümrük'],
      customs: ['ihracat gümrüğü', 'ithalat gümrüğü', 'GTİP kodu', 'beyanname', 'menşe şahadetnamesi', 'serbest'],
      delivery: ['İstanbul', 'yüklendi', 'yolda', 'gümrük', 'teslim edildi', 'varış noktası'],
    },
  },
  trade: {
    title: 'Ticaretini yaptığımız ürünler',
    text: 'Ana alanlarımız endüstriyel makine ve otomotivdir. Diğer ürünler talep üzerine tedarik edilir: ihtiyacınızı yazın.',
    cards: [
      { name: 'makine', title: 'Endüstriyel makine ve ekipman', desc: 'Üretim hatları, takım tezgâhları, işleme ve paketleme ekipmanları',
        leaves: ['takım tezgâhları', 'üretim hatları', 'işleme', 'paketleme'] },
      { name: 'otomotiv', title: 'Otomotiv parça ve ekipmanı', desc: 'Binek ve ticari araçlar için parça, aksesuar ve ekipman',
        leaves: ['parçalar', 'aksesuarlar', 'ekipman', 'ticari araçlar'] },
      { name: 'genel mallar', title: 'Sanayi ve genel ticari mallar', desc: 'Yedek parça, inşaat malzemeleri, el aletleri, hırdavat ve talep üzerine diğer mallar',
        leaves: ['yedek parça', 'inşaat', 'el aletleri', 'talep üzerine'] },
    ],
    explore: 'Teklif isteyin',
    groupsTitle: 'Ürün grupları', sendTitle: 'Teklif için neler gönderilmeli',
  },
  svc: {
    title: 'Ticaretin tüm döngüsü için hizmetler',
    more: 'Talebinizi konuşalım', moreMobile: 'Talebinizi konuşalım',
    prev: 'Önceki', next: 'Sonraki',
    partner: 'İlk talepten son teslimata kadar tek ortak',
    includedTitle: 'Çalışmamız neleri kapsar', freightTitle: 'Koordine ettiğimiz taşımacılık',
    stats: [
      { n: '6', label: 'Tedarik ettiğimiz ürün grubu' },
      { n: '4', label: 'Taşıma türü: deniz, kara, demiryolu, hava' },
      { n: '1', label: 'Tüm süreç için tek muhatap' },
    ],
  },
  cta: {
    title: 'Bir sonraki sevkiyatınıza HESKO ile başlayın',
    text: 'Ürünü, miktarı ve varış noktasını gönderin; size teklifle dönelim.',
    primary: 'Teklif isteyin', whatsapp: 'WhatsApp’tan yazın', secondary: 'Hizmetlerimiz',
    globe: 'İstanbul',
  },
  foot: {
    services: 'Hizmetler', products: 'Ürünler', company: 'Şirket',
    formTitle: 'Teklif isteyin',
    email: 'E-posta adresiniz', need: 'Ürün, miktar, varış noktası', send: 'Talebi gönder',
    noChannel: 'Talep henüz gönderilemiyor: bu site için iletişim e-postası veya telefonu tanımlanmadı.',
    invalid: 'Lütfen geçerli bir e-posta girin ve ihtiyacınızı yazın.',
    sentEmail: 'E-posta uygulamanız hazır bir talep ile açıldı.',
    sentWa: 'WhatsApp hazır bir talep ile açıldı.',
    subject: 'Web sitesinden talep',
    reg: 'Ticaret sicil no.', mersis: 'MERSİS no.', tax: 'Vergi dairesi / no.', phone: 'Telefon', mail: 'E-posta',
    map: 'Google Haritalar’da aç', location: 'Bakırköy, İstanbul · 40.98°K 28.80°D', top: 'Başa dön', rights: 'Tüm hakları saklıdır.',
  },
  pages: {
    crumbs: 'Sayfa yolu',
    home: { title: 'HESKO Machinery — İthalat ve İhracat, Genel Ticaret · İstanbul' },
    services: { title: 'Hizmetler — HESKO Machinery', name: 'Hizmetler', sub: 'İthalat, ihracat, tedarik, lojistik, belgeler ve kalite kontrol tek bir ekipten.' },
    products: { title: 'Ürünler — HESKO Machinery', name: 'Ürünler', sub: 'Odağımız endüstriyel makine ve otomotiv. Diğer ürünler talep üzerine tedarik edilir.' },
    process: { title: 'Nasıl çalışıyoruz — HESKO Machinery', name: 'Süreç', sub: 'İlk talepten teslimata on aşama, baştan sona tek bir muhatap.' },
    contact: { title: 'İletişim — HESKO Machinery', name: 'İletişim', sub: 'Merkez ofisimiz Bakırköy, İstanbul’da. Talebinizi gönderin, size teklifle dönelim.' },
  },
  explore: {
    title: 'HESKO’yu keşfedin', open: 'Aç',
    cards: [
      { title: 'Hizmetler', desc: 'İthalat, ihracat, tedarik, lojistik, belgeler ve kalite kontrol.' },
      { title: 'Ürünler', desc: 'Endüstriyel makine, otomotiv ve endüstriyel ürünler.' },
      { title: 'Süreç', desc: 'İlk talepten teslimata bir anlaşmanın on aşaması.' },
      { title: 'İletişim', desc: 'Şirket bilgileri, haritada merkez ofis ve talep formu.' },
    ],
    contactChips: ['Bakırköy, İstanbul', 'Talep formu', 'Şirket bilgileri'],
  },
  contact: {
    details: 'Şirket bilgileri', legal: 'Ticari unvan', address: 'Adres', phone: 'Telefon', email: 'E-posta',
    formTitle: 'Teklif isteyin', formText: 'Neye ihtiyacınız olduğunu yazın. Başlamak için ürün, miktar ve varış noktası yeterli.',
    optional: 'isteğe bağlı',
    f: { name: 'Ad soyad', company: 'Şirket', email: 'E-posta', phone: 'Telefon', product: 'Ürün', quantity: 'Miktar', destination: 'Varış noktası', message: 'Ayrıntılar' },
    ph: { product: 'ör. CNC torna, fren balatası, çelik profil', quantity: 'ör. 2 adet, 500 kg, 1 konteyner', destination: 'Şehir, ülke', message: 'Teknik özellikler, termin, Incoterms…' },
    send: 'Talebi gönder',
    invalid: 'Lütfen adınızı, geçerli bir e-posta adresini ve ürünü yazın.',
    mapTitle: 'HESKO merkez ofisi haritada',
  },
}

const ru = {
  nav: { services: 'Услуги', products: 'Продукция', process: 'Этапы', contact: 'Контакты', quote: 'Запросить цену', contactUs: 'Связаться', menu: 'Открыть меню' },
  menu: {
    servicesTitle: 'Услуги', trade: 'Торговля', operations: 'Операции',
    productsTitle: 'Чем мы торгуем', core: 'Основное', onRequest: 'По запросу',
    contactTitle: 'Контакты', office: 'Главный офис', officeText: 'Бакыркёй, Стамбул\nŞenlikköy Mah. Yeşilköy Halkalı Cad. No: 93/2',
    quoteText: 'Запросить предложение\nТовар, количество, направление',
  },
  services: [
    { name: 'Импорт', desc: 'Ввоз оборудования и товаров в Турцию, включая таможню' },
    { name: 'Экспорт', desc: 'Поставка турецкой продукции покупателям за рубежом' },
    { name: 'Поиск и закупка', desc: 'Поиск поставщиков, сравнение предложений, переговоры' },
    { name: 'Логистика', desc: 'Морские, авто-, ж/д и авиаперевозки' },
    { name: 'Документы', desc: 'Инвойсы, упаковочные листы, сертификаты происхождения' },
    { name: 'Контроль качества', desc: 'Проверка товара до отгрузки от поставщика' },
  ],
  products: [
    { name: 'Промышленное оборудование', desc: 'Производственные линии, станки, упаковочное оборудование' },
    { name: 'Автомобильная продукция', desc: 'Запчасти, аксессуары и оборудование для транспорта' },
    { name: 'Запчасти и комплектующие', desc: 'Подшипники, гидравлика, электрокомпоненты' },
    { name: 'Строительные материалы', desc: 'Стройматериалы, металлопрокат, оборудование для площадок' },
    { name: 'Инструменты и метизы', desc: 'Ручной и электроинструмент, крепёж, расходники' },
    { name: 'Товары общего назначения', desc: 'Продукты питания, текстиль, товары для дома и другое' },
  ],
  hero: {
    title: 'Торговля без границ',
    sub: 'Импорт, экспорт и генеральная торговля между Турцией и миром',
    cta1: 'Запросить предложение', cta2: 'Наши услуги',
    row1: ['Оборудование', 'Авто', 'Запчасти', 'Стройматериалы', 'Инструменты', 'Товары'],
    row2: ['Море', 'Авто', 'Ж/д', 'Авиа', 'Таможня', 'Контроль качества'],
    show: 'Нажмите — соберём из точек', hide: 'Нажмите ещё раз, чтобы рассыпать',
  },
  life: {
    title: 'Каждый этап <br/>внешнеторговой сделки',
    hint: 'Крутите колесо мышью или стрелками', prev: 'Предыдущий этап', next: 'Следующий этап', wheel: 'Этапы сделки',
    stages: [
      { name: 'Запрос', lead: 'Расскажите, что нужно. Для старта достаточно товара, количества и пункта назначения.',
        features: ['Отправьте запрос по почте, телефону или в WhatsApp', 'Приложите спецификации, чертежи или образцы', 'Согласуйте следующие шаги с одним контактным лицом'] },
      { name: 'Поиск', lead: 'Находим поставщиков, сравниваем предложения и согласуем цену и условия.',
        features: ['Ищем производителей в Турции и за рубежом', 'Сравниваем цену, сроки и условия оплаты', 'Ведём переговоры от вашего имени'] },
      { name: 'Образцы', lead: 'Посмотрите товар до того, как заказывать всю партию.',
        features: ['Запросите образцы, фото или видео с завода', 'Сравните их со своей спецификацией', 'Утвердите финальный продукт до заказа'] },
      { name: 'Контракт', lead: 'Чёткие условия согласуются до любой отгрузки.',
        features: ['Согласуем Incoterms, оплату и график поставки', 'Фиксируем спецификацию в контракте', 'Выставляем проформу и документы заказа'] },
      { name: 'Оплата', lead: 'Условия оплаты под сделку, которые защищают обе стороны.',
        features: ['Согласуем предоплату, банковский перевод или аккредитив', 'Привязываем платежи к этапам контракта', 'Вовремя выставляем инвойсы и платёжные документы'] },
      { name: 'Производство', lead: 'Для товаров под заказ следим за производством и держим график прозрачным.',
        features: ['Отслеживаем производство по согласованному графику', 'Заранее сообщаем о ходе работ и задержках', 'Готовим экспортную упаковку и маркировку'] },
      { name: 'Качество', lead: 'Товар проверяется на соответствие спецификации до отправки от поставщика.',
        features: ['Проверяем количество, спецификацию и упаковку', 'Сверяем маркировку и этикетки', 'Разрешаем отгрузку только после проверки'] },
      { name: 'Отгрузка', lead: 'Море, авто, ж/д или авиа, и все документы в порядке.',
        features: ['Бронируем перевозку у надёжных перевозчиков', 'Готовим инвойс, упаковочный лист и сертификат происхождения', 'Организуем погрузку и, по запросу, страхование груза'] },
      { name: 'Таможня', lead: 'Экспортное и импортное оформление координируем с обеих сторон.',
        features: ['Готовим декларации и коды ТН ВЭД', 'Координируем экспортное оформление в Турции', 'Помогаем с импортным оформлением в стране назначения'] },
      { name: 'Доставка', lead: 'Отслеживаем груз до места назначения и остаёмся на связи до получения.',
        features: ['Следим за грузом по всему маршруту', 'Сообщаем о каждом этапе', 'Закрываем сделку полным пакетом документов'] },
    ],
    chips: { quote: 'Запросить цену', services: 'Услуги', products: 'Продукция' },
    visual: {
      inquiry: ['товар', 'количество', 'направление', 'срок', 'ваш запрос', 'HESKO'],
      sourcing: ['запрос', 'поставщик A', 'поставщик B', 'поставщик C', 'цена · условия · сроки', 'лучшее предложение'],
      samples: ['образец A', 'образец B', 'спецификация', 'сравнение', 'утверждено к заказу'],
      contract: ['контракт', 'Incoterms', 'условия оплаты', 'график поставки', 'спецификация', 'проформа-инвойс'],
      payment: ['условия оплаты', 'предоплата', 'перевод', 'аккредитив', 'инвойс', 'оплата подтверждена'],
      production: ['производство', 'сырьё', 'изготовление', 'упаковка', 'готово к отгрузке'],
      quality: ['контроль качества', 'спецификация', 'количество', 'упаковка', 'маркировка', 'допуск к отгрузке'],
      shipment: ['отгрузка', 'море', 'авто', 'ж/д', 'авиа', 'инвойс', 'упаковочный лист', 'сертификат происхождения', 'таможня'],
      customs: ['экспорт. оформление', 'импорт. оформление', 'код ТН ВЭД', 'декларация', 'сертификат происхождения', 'выпуск'],
      delivery: ['Стамбул', 'погружен', 'в пути', 'таможня', 'доставлен', 'пункт назначения'],
    },
  },
  trade: {
    title: 'Чем мы торгуем',
    text: 'Основные направления: промышленное оборудование и автомобильная отрасль. Другие товары поставляем по запросу: напишите, что нужно.',
    cards: [
      { name: 'оборудование', title: 'Промышленное оборудование', desc: 'Производственные линии, станки, оборудование для переработки и упаковки',
        leaves: ['станки', 'линии', 'переработка', 'упаковка'] },
      { name: 'авто', title: 'Автомобильные запчасти и оборудование', desc: 'Запчасти, аксессуары и оборудование для легкового и коммерческого транспорта',
        leaves: ['запчасти', 'аксессуары', 'оборудование', 'грузовой транспорт'] },
      { name: 'товары', title: 'Промышленные и общие товары', desc: 'Комплектующие, стройматериалы, инструменты, метизы и другие товары по запросу',
        leaves: ['комплектующие', 'стройматериалы', 'инструменты', 'по запросу'] },
    ],
    explore: 'Запросить цену',
    groupsTitle: 'Товарные группы', sendTitle: 'Что прислать для расчёта',
  },
  svc: {
    title: 'Услуги на весь цикл сделки',
    more: 'Обсудить запрос', moreMobile: 'Обсудить запрос',
    prev: 'Назад', next: 'Вперёд',
    partner: 'Один партнёр от первого запроса до доставки',
    includedTitle: 'Что входит в нашу работу', freightTitle: 'Какие перевозки мы организуем',
    stats: [
      { n: '6', label: 'Товарных групп в поставках' },
      { n: '4', label: 'Вида перевозки: море, авто, ж/д, авиа' },
      { n: '1', label: 'Контакт на всю сделку' },
    ],
  },
  cta: {
    title: 'Начните следующую поставку с HESKO',
    text: 'Пришлите товар, количество и пункт назначения, и мы ответим с предложением.',
    primary: 'Запросить предложение', whatsapp: 'Написать в WhatsApp', secondary: 'Наши услуги',
    globe: 'Стамбул',
  },
  foot: {
    services: 'Услуги', products: 'Продукция', company: 'Компания',
    formTitle: 'Запросить предложение',
    email: 'Ваш email', need: 'Товар, количество, направление', send: 'Отправить запрос',
    noChannel: 'Запрос пока нельзя отправить: для сайта не указаны почта или телефон.',
    invalid: 'Укажите корректный email и опишите, что нужно.',
    sentEmail: 'Открылся почтовый клиент с готовым запросом.',
    sentWa: 'Открылся WhatsApp с готовым запросом.',
    subject: 'Запрос с сайта',
    reg: 'Торговый реестр №', mersis: 'MERSİS №', tax: 'Налоговая / ИНН', phone: 'Телефон', mail: 'Эл. почта',
    map: 'Открыть в Google Картах', location: 'Бакыркёй, Стамбул · 40.98° с.ш. 28.80° в.д.', top: 'Наверх', rights: 'Все права защищены.',
  },
  pages: {
    crumbs: 'Навигационная цепочка',
    home: { title: 'HESKO Machinery — импорт, экспорт и генеральная торговля · Стамбул' },
    services: { title: 'Услуги — HESKO Machinery', name: 'Услуги', sub: 'Импорт, экспорт, поиск поставщиков, логистика, документы и контроль качества силами одной команды.' },
    products: { title: 'Продукция — HESKO Machinery', name: 'Продукция', sub: 'Основное направление: промышленное оборудование и автомобильная продукция. Другие товары поставляем по запросу.' },
    process: { title: 'Как мы работаем — HESKO Machinery', name: 'Этапы', sub: 'Десять этапов от первого запроса до доставки и один контакт на всём пути.' },
    contact: { title: 'Контакты — HESKO Machinery', name: 'Контакты', sub: 'Головной офис в Бакыркёй, Стамбул. Отправьте запрос, и мы ответим с предложением.' },
  },
  explore: {
    title: 'Разделы HESKO', open: 'Открыть',
    cards: [
      { title: 'Услуги', desc: 'Импорт, экспорт, поиск поставщиков, логистика, документы и контроль качества.' },
      { title: 'Продукция', desc: 'Промышленное оборудование, автомобильная продукция и промышленные товары.' },
      { title: 'Этапы', desc: 'Десять этапов сделки от первого запроса до доставки.' },
      { title: 'Контакты', desc: 'Реквизиты компании, офис на карте и форма запроса.' },
    ],
    contactChips: ['Бакыркёй, Стамбул', 'Форма запроса', 'Реквизиты'],
  },
  contact: {
    details: 'Реквизиты компании', legal: 'Полное наименование', address: 'Адрес', phone: 'Телефон', email: 'Эл. почта',
    formTitle: 'Запросить предложение', formText: 'Расскажите, что нужно. Для начала достаточно товара, количества и пункта назначения.',
    optional: 'необязательно',
    f: { name: 'Имя', company: 'Компания', email: 'Email', phone: 'Телефон', product: 'Товар', quantity: 'Количество', destination: 'Пункт назначения', message: 'Подробности' },
    ph: { product: 'напр. токарный станок с ЧПУ, тормозные колодки, стальной профиль', quantity: 'напр. 2 шт., 500 кг, 1 контейнер', destination: 'Город, страна', message: 'Характеристики, сроки, Incoterms…' },
    send: 'Отправить запрос',
    invalid: 'Укажите имя, корректный email и товар.',
    mapTitle: 'Офис HESKO на карте',
  },
}

export const DICT = { en, tr, ru }
export const LANGS = ['en', 'tr', 'ru']

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)

const LangContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('hesko-lang')
    if (LANGS.includes(saved)) return saved
  } catch { /* storage blocked */ }
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase()
  return LANGS.includes(nav) ? nav : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const setLang = useCallback((l) => {
    setLangState(l)
    try { localStorage.setItem('hesko-lang', l) } catch { /* storage blocked */ }
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const value = useMemo(() => ({
    lang,
    setLang,
    t: (path) => { const v = get(DICT[lang], path); return v == null ? get(en, path) : v },
  }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
