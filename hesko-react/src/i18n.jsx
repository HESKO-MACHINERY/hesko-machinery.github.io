import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/* ════════════════════════════════════════════════════════════
   TRANSLATIONS: EN / TR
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
    mapTitle: 'The whole deal at a glance', resultsTitle: 'What each phase ends with',
    phases: ['Request and sourcing', 'Agreement and payment', 'Production and control', 'Shipment and delivery'],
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
    reachTitle: 'How to reach HESKO', nextTitle: 'What happens after your request',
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
    mapTitle: 'Tüm süreç tek bakışta', resultsTitle: 'Her aşama neyle sonuçlanır',
    phases: ['Talep ve tedarik', 'Sözleşme ve ödeme', 'Üretim ve kontrol', 'Sevkiyat ve teslimat'],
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
    reachTitle: 'HESKO’ya nasıl ulaşılır', nextTitle: 'Talebinizden sonra neler olur',
    formTitle: 'Teklif isteyin', formText: 'Neye ihtiyacınız olduğunu yazın. Başlamak için ürün, miktar ve varış noktası yeterli.',
    optional: 'isteğe bağlı',
    f: { name: 'Ad soyad', company: 'Şirket', email: 'E-posta', phone: 'Telefon', product: 'Ürün', quantity: 'Miktar', destination: 'Varış noktası', message: 'Ayrıntılar' },
    ph: { product: 'ör. CNC torna, fren balatası, çelik profil', quantity: 'ör. 2 adet, 500 kg, 1 konteyner', destination: 'Şehir, ülke', message: 'Teknik özellikler, termin, Incoterms…' },
    send: 'Talebi gönder',
    invalid: 'Lütfen adınızı, geçerli bir e-posta adresini ve ürünü yazın.',
    mapTitle: 'HESKO merkez ofisi haritada',
  },
}

export const DICT = { en, tr }
export const LANGS = ['en', 'tr']

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj)

const LangContext = createContext(null)

// Each language has its own pages (English at the root, Turkish in tr/), and the page says which one it is.
const PAGE_LANG = typeof document !== 'undefined' ? document.getElementById('root')?.dataset.lang : ''

function initialLang() {
  if (LANGS.includes(PAGE_LANG)) return PAGE_LANG
  try {
    const saved = localStorage.getItem('hesko-lang')
    if (LANGS.includes(saved)) return saved
  } catch { /* storage blocked */ }
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase()
  return LANGS.includes(nav) ? nav : 'en'
}

/* The same page in the other language: tr/<file> from an English page, ../<file> from a Turkish one. */
export function pageIn(l) {
  const file = location.pathname.split('/').pop() + location.hash
  return l === 'en' ? '../' + file : 'tr/' + file
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const setLang = useCallback((l) => {
    try { localStorage.setItem('hesko-lang', l) } catch { /* storage blocked */ }
    if (LANGS.includes(PAGE_LANG) && l !== PAGE_LANG) { location.assign(pageIn(l)); return }
    setLangState(l)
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
