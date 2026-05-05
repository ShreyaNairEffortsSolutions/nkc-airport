// Copy & data for /alerts, /news, /news/[slug]
// Mirrors the editorial voice of the homepage. EN/FR/AR localised.

const ALERT_BASE = [
  {
    id: 'sandstorm-northern',
    severity: 'critical',
    category: 'flight',
    pinned: true,
    active: true,
    publishedAt: '2026-04-28T08:42:00Z',
    expiresAt: '2026-04-30T23:59:00Z',
  },
  {
    id: 'terminal-1-phase-2',
    severity: 'warning',
    category: 'service',
    pinned: false,
    active: true,
    publishedAt: '2026-04-25T10:00:00Z',
    expiresAt: '2026-05-15T23:59:00Z',
  },
  {
    id: 'evisa-gcc',
    severity: 'info',
    category: 'general',
    pinned: false,
    active: true,
    publishedAt: '2026-04-22T09:00:00Z',
    expiresAt: null,
  },
  {
    id: 'security-checkpoint-c',
    severity: 'warning',
    category: 'security',
    pinned: false,
    active: true,
    publishedAt: '2026-04-19T14:30:00Z',
    expiresAt: '2026-05-05T23:59:00Z',
  },
  {
    id: 'ramadan-schedule',
    severity: 'info',
    category: 'general',
    pinned: false,
    active: false,
    publishedAt: '2026-02-14T07:00:00Z',
    expiresAt: '2026-04-09T23:59:00Z',
  },
];

const ALERT_COPY_EN = {
  'sandstorm-northern': {
    title: 'Sandstorm advisory — northern routes',
    body: 'Inbound flights from Atar and Zouérat may experience visibility-related delays through Wednesday evening. Passengers are advised to monitor flight status updates closely and arrive at the terminal at the originally scheduled time.',
  },
  'terminal-1-phase-2': {
    title: 'Terminal 1, Phase 2 refurbishment',
    body: 'Construction work in Concourse B between gates 14–22. Allow additional time and follow signage to alternate boarding areas. Lounge access redirected via Gate B7.',
  },
  'evisa-gcc': {
    title: 'New e-Visa system for GCC nationals',
    body: 'Streamlined arrival processing now available for travelers from UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman via the official Mauritania e-Visa portal.',
  },
  'security-checkpoint-c': {
    title: 'Enhanced screening at Checkpoint C',
    body: 'Additional security measures during peak hours (06:00–10:00 local). Travelers connecting through Checkpoint C should add 20 minutes to journey time.',
  },
  'ramadan-schedule': {
    title: 'Ramadan schedule — concluded',
    body: 'Adjusted operating hours for retail and dining concessions during Ramadan 2026 have ended. Standard hours resumed.',
  },
};

const ALERT_COPY_FR = {
  'sandstorm-northern': {
    title: 'Avis de tempête de sable — itinéraires du nord',
    body: 'Les vols en provenance d\'Atar et de Zouérat peuvent connaître des retards liés à la visibilité jusqu\'à mercredi soir. Les passagers sont invités à surveiller les mises à jour et à se présenter à l\'aéroport à l\'heure prévue.',
  },
  'terminal-1-phase-2': {
    title: 'Terminal 1, Phase 2 — rénovation',
    body: 'Travaux dans le hall B entre les portes 14–22. Prévoyez du temps supplémentaire et suivez la signalisation. L\'accès aux salons est redirigé via la porte B7.',
  },
  'evisa-gcc': {
    title: 'Nouveau système e-Visa pour les ressortissants du CCG',
    body: 'Procédure d\'arrivée simplifiée pour les voyageurs des EAU, d\'Arabie saoudite, du Qatar, du Koweït, de Bahreïn et d\'Oman via le portail officiel e-Visa de Mauritanie.',
  },
  'security-checkpoint-c': {
    title: 'Contrôle renforcé au point C',
    body: 'Mesures de sécurité supplémentaires aux heures de pointe (06:00–10:00). Prévoyez 20 minutes supplémentaires si vous transitez par le point C.',
  },
  'ramadan-schedule': {
    title: 'Horaires du Ramadan — terminé',
    body: 'Les horaires ajustés des commerces et de la restauration pendant le Ramadan 2026 sont terminés. Les horaires standard sont rétablis.',
  },
};

const ALERT_COPY_AR = {
  'sandstorm-northern': {
    title: 'تنبيه عاصفة رملية — الطرق الشمالية',
    body: 'قد تشهد الرحلات القادمة من أطار وزويرات تأخيرات بسبب الرؤية حتى مساء الأربعاء. ينصح الركاب بمتابعة التحديثات والوصول إلى المطار في الموعد الأصلي.',
  },
  'terminal-1-phase-2': {
    title: 'المبنى 1، المرحلة 2 — أعمال تجديد',
    body: 'أعمال إنشائية في الردهة B بين البوابات 14–22. يرجى احتساب وقت إضافي واتباع الإرشادات. الوصول إلى الصالات معاد توجيهه عبر البوابة B7.',
  },
  'evisa-gcc': {
    title: 'نظام التأشيرة الإلكترونية لمواطني دول الخليج',
    body: 'إجراءات وصول مبسطة للمسافرين من الإمارات والسعودية وقطر والكويت والبحرين وعُمان عبر بوابة التأشيرة الإلكترونية الرسمية لموريتانيا.',
  },
  'security-checkpoint-c': {
    title: 'تشديد الفحص عند نقطة C',
    body: 'إجراءات أمنية إضافية في ساعات الذروة (06:00–10:00). يرجى احتساب 20 دقيقة إضافية للعبور عبر نقطة C.',
  },
  'ramadan-schedule': {
    title: 'جدول رمضان — منتهٍ',
    body: 'انتهت ساعات العمل المعدلة للمحلات والمطاعم خلال رمضان 2026. عادت الساعات إلى وضعها الطبيعي.',
  },
};

export const alertsPageCopy = {
  en: {
    title: 'Alerts & Announcements · NKC Airport',
    hero: {
      kicker: 'Travel advisory',
      title: 'Alerts & ',
      titleEm: 'announcements.',
      body: 'Stay informed about the latest airport updates — operational notices, security advisories, and traveler guidance, published by the operations desk at Nouakchott–Oumtounsy International.',
    },
    filters: {
      kicker: 'Filter the feed',
      categoryLabel: 'Category',
      categories: { all: 'All', flight: 'Flight Disruptions', security: 'Security', service: 'Services', general: 'General' },
      activeOnly: 'Active only',
    },
    pinned: { kicker: 'Critical · pinned', label: 'Critical advisory' },
    list: { kicker: 'All advisories', empty: 'No active alerts at this time.' },
    severities: { critical: 'Critical', warning: 'Warning', info: 'Information', expired: 'Expired' },
    meta: { published: 'Published', expires: 'Expires', noExpiry: 'Effective · permanent', expired: 'Expired' },
    cta: { kicker: 'Need to reach us', title: 'Operational questions, ', titleEm: 'human answers.', body: 'Our 24/7 control desk responds to advisories that affect your travel. We answer in Arabic, French and English.', primary: 'Contact operations', secondary: 'Browse flights' },
    items: ALERT_COPY_EN,
  },
  fr: {
    title: 'Alertes & Annonces · Aéroport NKC',
    hero: { kicker: 'Avis aux voyageurs', title: 'Alertes & ', titleEm: 'annonces.', body: 'Restez informé des dernières mises à jour de l\'aéroport — avis opérationnels, alertes de sécurité et conseils aux voyageurs, publiés par le bureau des opérations de l\'Aéroport International Nouakchott–Oumtounsy.' },
    filters: { kicker: 'Filtrer le flux', categoryLabel: 'Catégorie', categories: { all: 'Toutes', flight: 'Perturbations de vol', security: 'Sécurité', service: 'Services', general: 'Général' }, activeOnly: 'Actives uniquement' },
    pinned: { kicker: 'Critique · épinglé', label: 'Avis critique' },
    list: { kicker: 'Tous les avis', empty: 'Aucune alerte active pour le moment.' },
    severities: { critical: 'Critique', warning: 'Avertissement', info: 'Information', expired: 'Expiré' },
    meta: { published: 'Publié', expires: 'Expire', noExpiry: 'Effectif · permanent', expired: 'Expiré' },
    cta: { kicker: 'Nous joindre', title: 'Questions opérationnelles, ', titleEm: 'réponses humaines.', body: 'Notre desk de contrôle 24/7 répond aux avis qui affectent votre voyage. Nous répondons en arabe, en français et en anglais.', primary: 'Contacter les opérations', secondary: 'Voir les vols' },
    items: ALERT_COPY_FR,
  },
  ar: {
    title: 'التنبيهات والإعلانات · مطار NKC',
    hero: { kicker: 'إرشادات السفر', title: 'التنبيهات و', titleEm: 'الإعلانات.', body: 'ابقَ على اطلاع بآخر مستجدات المطار — إشعارات تشغيلية وتنبيهات أمنية وإرشادات للمسافرين، تنشرها غرفة العمليات في مطار نواكشوط–أم التونسي الدولي.' },
    filters: { kicker: 'تصفية الموجز', categoryLabel: 'الفئة', categories: { all: 'الكل', flight: 'اضطرابات الرحلات', security: 'الأمن', service: 'الخدمات', general: 'عام' }, activeOnly: 'النشطة فقط' },
    pinned: { kicker: 'حرج · مثبت', label: 'إرشاد حرج' },
    list: { kicker: 'جميع الإرشادات', empty: 'لا توجد تنبيهات نشطة في الوقت الحالي.' },
    severities: { critical: 'حرج', warning: 'تحذير', info: 'معلومة', expired: 'منتهٍ' },
    meta: { published: 'نُشر', expires: 'ينتهي', noExpiry: 'ساري · دائم', expired: 'منتهٍ' },
    cta: { kicker: 'تواصل معنا', title: 'أسئلة تشغيلية، ', titleEm: 'إجابات بشرية.', body: 'يستجيب مكتب التحكم لدينا على مدار الساعة للإرشادات التي تؤثر على سفرك. نجيب بالعربية والفرنسية والإنجليزية.', primary: 'الاتصال بالعمليات', secondary: 'تصفّح الرحلات' },
    items: ALERT_COPY_AR,
  },
};

export const ALERTS = ALERT_BASE;

// ───────────────────────── News ─────────────────────────

const NEWS_BASE = [
  {
    slug: 'concourse-expansion-2027',
    image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=1800&q=80',
    category: 'operations',
    publishedAt: '2026-04-22T09:00:00Z',
    readTime: 6,
    featured: true,
  },
  {
    slug: 'emirates-fifth-frequency',
    image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=1400&q=80',
    category: 'partnerships',
    publishedAt: '2026-04-18T09:00:00Z',
    readTime: 3,
    featured: false,
  },
  {
    slug: 'solar-30-percent',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80',
    category: 'operations',
    publishedAt: '2026-04-11T09:00:00Z',
    readTime: 4,
    featured: false,
  },
  {
    slug: 'africa-aviation-excellence',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1400&q=80',
    category: 'events',
    publishedAt: '2026-04-04T09:00:00Z',
    readTime: 2,
    featured: false,
  },
  {
    slug: 'family-fast-track',
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1400&q=80',
    category: 'tips',
    publishedAt: '2026-03-28T09:00:00Z',
    readTime: 5,
    featured: false,
  },
  {
    slug: 'air-france-codeshare',
    image: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1400&q=80',
    category: 'partnerships',
    publishedAt: '2026-03-21T09:00:00Z',
    readTime: 3,
    featured: false,
  },
  {
    slug: 'terminal-art-program',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1400&q=80',
    category: 'events',
    publishedAt: '2026-03-14T09:00:00Z',
    readTime: 4,
    featured: false,
  },
];

const NEWS_EN = {
  'concourse-expansion-2027': {
    title: 'NKC unveils plans for an expanded international concourse — opening 2027.',
    excerpt: 'Terminals Holding Limited has announced a €220M investment to expand passenger capacity, introduce six new wide-body gates, and bring premium retail and a flagship lounge experience to travelers passing through Nouakchott.',
    author: 'Yacoub Traoré', authorRole: 'Senior Editor',
    body: [
      { type: 'h2', text: 'A measured ambition' },
      { type: 'p', text: 'When Terminals Holding Limited took over operations of Nouakchott–Oumtounsy International in 2018, the brief was clear: build the airport that Mauritania deserves, without losing the calm, considered character that travelers remember it for.' },
      { type: 'p', text: 'The 2027 expansion — a €220M investment announced this week — is the most significant capital programme in the airport\'s history. Six new wide-body gates, a doubled-capacity arrivals hall, and a flagship lounge designed by a regional firm will be delivered in two phases.' },
      { type: 'quote', text: 'Growth, for us, is about quality of journey — not raw passenger numbers. We are building for the traveler who notices the small things.', cite: 'Aïssata Diop, Chief Executive' },
      { type: 'h2', text: 'What changes for travelers' },
      { type: 'p', text: 'Phase one, due late 2026, focuses on the airside: new gates, additional jet bridges, and an expanded baggage system. Phase two, opening summer 2027, brings the new lounge, premium retail, and a redesigned arrivals experience with biometric e-gates.' },
      { type: 'p', text: 'Throughout construction, the airport will remain fully operational, with temporary signage and clearly marked alternate routes. We will publish progress notes every quarter.' },
    ],
  },
  'emirates-fifth-frequency': {
    title: 'Emirates adds a fifth weekly flight to Dubai International.',
    excerpt: 'The expanded schedule responds to growing demand from Mauritanian travelers connecting onward to South Asia and Australasia via Dubai.',
    author: 'Mariem Sow', authorRole: 'Aviation Desk',
    body: [
      { type: 'p', text: 'Emirates will add a fifth weekly frequency between Nouakchott and Dubai International from June 2026, increasing total capacity on the route by 25 per cent.' },
      { type: 'p', text: 'The additional flight, EK761, departs NKC on Thursdays at 14:30, complementing the existing Sunday, Tuesday, Wednesday and Friday services. Onward connectivity from Dubai gives Mauritanian travelers same-day options to Karachi, Mumbai, Bangkok and Sydney.' },
      { type: 'h2', text: 'Wide-body service' },
      { type: 'p', text: 'All five frequencies will be operated by Boeing 777-300ER aircraft in a three-class configuration, with First, Business and Economy cabins.' },
    ],
  },
  'solar-30-percent': {
    title: 'Solar initiative now powers 30% of terminal operations.',
    excerpt: 'A 12 MW rooftop and ground-mount installation, completed this quarter, has reduced the airport\'s grid demand by nearly a third.',
    author: 'Ibrahim Ould', authorRole: 'Sustainability',
    body: [
      { type: 'p', text: 'The first phase of NKC\'s solar programme is complete. A combined rooftop and ground-mount installation, totalling 12 MW of nameplate capacity, now supplies an average of 30 per cent of the airport\'s electricity demand.' },
      { type: 'p', text: 'Phase two, scheduled for 2027, will bring battery storage online and target a 55 per cent share by 2028.' },
    ],
  },
  'africa-aviation-excellence': {
    title: 'NKC recognized at Africa Aviation Excellence 2026.',
    excerpt: 'The airport received the regional jury\'s award for "Most Improved Passenger Experience" — its second category win in three years.',
    author: 'Editorial', authorRole: 'Newsroom',
    body: [
      { type: 'p', text: 'Nouakchott–Oumtounsy International was named "Most Improved Passenger Experience" at the 2026 Africa Aviation Excellence awards in Kigali this week.' },
      { type: 'p', text: 'The jury cited the airport\'s investments in wayfinding, biometric immigration, and the introduction of a 24/7 traveler-care desk staffed in three languages.' },
    ],
  },
  'family-fast-track': {
    title: 'A new family fast-track lane opens at Departures.',
    excerpt: 'Designed for families travelling with children under twelve, the dedicated lane shaves an average of 14 minutes from the security journey.',
    author: 'Hawa Bâ', authorRole: 'Travel Tips',
    body: [
      { type: 'p', text: 'A new fast-track lane for families travelling with children under twelve opens this month at the Departures security checkpoint.' },
      { type: 'p', text: 'The lane operates daily from 04:00 to 23:00 and is available without booking. Look for the gold family-icon signage near the main checkpoint.' },
    ],
  },
  'air-france-codeshare': {
    title: 'Air France and Mauritania Airlines deepen codeshare partnership.',
    excerpt: 'Eight new codeshare destinations across Europe become bookable on a single ticket from Nouakchott.',
    author: 'Mariem Sow', authorRole: 'Aviation Desk',
    body: [
      { type: 'p', text: 'Air France and Mauritania Airlines have expanded their codeshare arrangement to cover eight new European destinations beyond Paris, including Lyon, Marseille, Toulouse, Nice, Bordeaux, Nantes, Strasbourg and Montpellier.' },
      { type: 'p', text: 'Travelers can now book single-ticket itineraries from Nouakchott to any of these cities through either airline.' },
    ],
  },
  'terminal-art-program': {
    title: 'A permanent collection of Mauritanian art comes to Terminal 1.',
    excerpt: 'Twelve commissioned works by contemporary Mauritanian artists now line the departures concourse — a quiet welcome and farewell to travelers.',
    author: 'Editorial', authorRole: 'Newsroom',
    body: [
      { type: 'p', text: 'A permanent installation of contemporary Mauritanian art has been unveiled along the Terminal 1 departures concourse.' },
      { type: 'p', text: 'The twelve commissioned works — paintings, woven textiles, and one sculptural piece — were selected by a curatorial committee chaired by the National Museum of Mauritania.' },
    ],
  },
};

const NEWS_FR = {
  'concourse-expansion-2027': { title: 'NKC dévoile son projet d\'extension du hall international — ouverture 2027.', excerpt: 'Terminals Holding Limited a annoncé un investissement de 220 M€ pour augmenter la capacité, ajouter six portes gros porteurs et offrir une expérience salon haut de gamme aux voyageurs passant par Nouakchott.', author: 'Yacoub Traoré', authorRole: 'Rédacteur en chef', body: [{ type: 'p', text: 'Lorsque Terminals Holding Limited a repris l\'exploitation de l\'aéroport en 2018, le mandat était clair : bâtir l\'aéroport que mérite la Mauritanie sans perdre le caractère calme et soigné qui en fait sa réputation.' }, { type: 'p', text: 'L\'extension 2027 — un investissement de 220 M€ annoncé cette semaine — est le programme d\'investissement le plus important de l\'histoire de l\'aéroport.' }] },
  'emirates-fifth-frequency': { title: 'Emirates ajoute une cinquième fréquence hebdomadaire vers Dubaï.', excerpt: 'Le nouvel horaire répond à la demande croissante des voyageurs mauritaniens vers l\'Asie du Sud et l\'Océanie via Dubaï.', author: 'Mariem Sow', authorRole: 'Aviation', body: [{ type: 'p', text: 'Emirates ajoutera une cinquième fréquence hebdomadaire entre Nouakchott et Dubaï à partir de juin 2026, augmentant la capacité totale sur la ligne de 25 %.' }] },
  'solar-30-percent': { title: 'L\'initiative solaire alimente désormais 30 % des opérations du terminal.', excerpt: 'Une installation de 12 MW, achevée ce trimestre, a réduit la demande sur le réseau de près d\'un tiers.', author: 'Ibrahim Ould', authorRole: 'Durabilité', body: [{ type: 'p', text: 'La première phase du programme solaire de NKC est terminée — 12 MW alimentant en moyenne 30 % de la demande électrique de l\'aéroport.' }] },
  'africa-aviation-excellence': { title: 'NKC distingué à Africa Aviation Excellence 2026.', excerpt: 'L\'aéroport a reçu le prix régional de la "Meilleure progression de l\'expérience passager".', author: 'Rédaction', authorRole: 'Salle de presse', body: [{ type: 'p', text: 'Nouakchott–Oumtounsy International a été nommé "Meilleure progression de l\'expérience passager" lors des Africa Aviation Excellence 2026 à Kigali.' }] },
  'family-fast-track': { title: 'Une nouvelle file famille ouvre au départ.', excerpt: 'Conçue pour les familles voyageant avec des enfants de moins de douze ans, la file dédiée fait gagner en moyenne 14 minutes.', author: 'Hawa Bâ', authorRole: 'Conseils', body: [{ type: 'p', text: 'Une nouvelle file rapide pour les familles voyageant avec des enfants de moins de douze ans ouvre ce mois-ci au point de contrôle de sécurité des départs.' }] },
  'air-france-codeshare': { title: 'Air France et Mauritania Airlines approfondissent leur partenariat.', excerpt: 'Huit nouvelles destinations en Europe sont désormais réservables en un seul billet depuis Nouakchott.', author: 'Mariem Sow', authorRole: 'Aviation', body: [{ type: 'p', text: 'Air France et Mauritania Airlines ont élargi leur accord de partage de code à huit nouvelles destinations européennes au-delà de Paris.' }] },
  'terminal-art-program': { title: 'Une collection permanente d\'art mauritanien au Terminal 1.', excerpt: 'Douze œuvres commandées à des artistes contemporains accueillent désormais les voyageurs.', author: 'Rédaction', authorRole: 'Salle de presse', body: [{ type: 'p', text: 'Une installation permanente d\'art mauritanien contemporain a été dévoilée le long du hall de départ du Terminal 1.' }] },
};

const NEWS_AR = {
  'concourse-expansion-2027': { title: 'NKC تكشف عن خطط توسعة الردهة الدولية — افتتاح 2027.', excerpt: 'أعلنت Terminals Holding Limited عن استثمار بقيمة 220 مليون يورو لزيادة سعة الركاب وإضافة ست بوابات للطائرات العريضة وتقديم تجربة صالة فاخرة.', author: 'يعقوب طرواري', authorRole: 'كبير المحررين', body: [{ type: 'p', text: 'حين تولّت Terminals Holding Limited تشغيل المطار عام 2018، كان التوجيه واضحًا: بناء المطار الذي تستحقه موريتانيا دون فقدان الطابع الهادئ المتميز.' }] },
  'emirates-fifth-frequency': { title: 'طيران الإمارات يضيف رحلة أسبوعية خامسة إلى دبي.', excerpt: 'تأتي الزيادة استجابةً للطلب المتنامي من المسافرين الموريتانيين عبر دبي.', author: 'مريم صو', authorRole: 'قسم الطيران', body: [{ type: 'p', text: 'سيضيف طيران الإمارات رحلة أسبوعية خامسة بين نواكشوط ودبي اعتبارًا من يونيو 2026، ما يزيد إجمالي السعة على هذا الخط بنسبة 25 في المئة.' }] },
  'solar-30-percent': { title: 'مبادرة الطاقة الشمسية تغذي الآن 30٪ من عمليات المبنى.', excerpt: 'تركيب بقدرة 12 ميغاواط أنجز هذا الفصل قلّص الطلب على الشبكة بنحو الثلث.', author: 'إبراهيم ولد', authorRole: 'الاستدامة', body: [{ type: 'p', text: 'اكتملت المرحلة الأولى من برنامج NKC للطاقة الشمسية، وتغذّي الآن نحو 30 في المئة من احتياجات الكهرباء في المطار.' }] },
  'africa-aviation-excellence': { title: 'NKC يُكرَّم في Africa Aviation Excellence 2026.', excerpt: 'فاز المطار بجائزة "أفضل تحسّن في تجربة الركاب" — ثاني فوز له خلال ثلاث سنوات.', author: 'هيئة التحرير', authorRole: 'غرفة الأخبار', body: [{ type: 'p', text: 'تم تسمية مطار نواكشوط–أم التونسي الدولي "أفضل تحسّن في تجربة الركاب" خلال جوائز Africa Aviation Excellence 2026 في كيغالي.' }] },
  'family-fast-track': { title: 'افتتاح ممر سريع للعائلات في صالة المغادرة.', excerpt: 'مصمم للعائلات المسافرة مع أطفال دون الثانية عشرة، يوفّر الممر 14 دقيقة في المتوسط.', author: 'حواء با', authorRole: 'نصائح السفر', body: [{ type: 'p', text: 'يفتتح هذا الشهر ممر سريع جديد للعائلات المسافرة مع أطفال دون الثانية عشرة عند نقطة التفتيش الأمني للمغادرة.' }] },
  'air-france-codeshare': { title: 'إير فرانس وموريتانيا للطيران توسّعان شراكة الرمز المشترك.', excerpt: 'ثماني وجهات أوروبية جديدة قابلة للحجز بتذكرة واحدة من نواكشوط.', author: 'مريم صو', authorRole: 'قسم الطيران', body: [{ type: 'p', text: 'وسّعت إير فرانس وموريتانيا للطيران اتفاقية الرمز المشترك لتشمل ثماني وجهات أوروبية جديدة غير باريس.' }] },
  'terminal-art-program': { title: 'مجموعة فنية موريتانية دائمة في المبنى 1.', excerpt: 'اثنا عشر عملاً فنيًا لفنانين موريتانيين معاصرين تزيّن الآن ردهة المغادرة.', author: 'هيئة التحرير', authorRole: 'غرفة الأخبار', body: [{ type: 'p', text: 'تم الكشف عن تركيب دائم للفن الموريتاني المعاصر على طول ردهة المغادرة في المبنى 1.' }] },
};

export const newsPageCopy = {
  en: {
    title: 'News & Updates · NKC Airport',
    hero: { kicker: 'Newsroom', title: 'Stories from ', titleEm: 'the airport floor.', body: 'Editorial reporting, partnership announcements, and milestones from the heart of Mauritanian aviation — written by our newsroom team.' },
    search: { placeholder: 'Search articles…' },
    categories: { all: 'All', operations: 'Airport Operations', tips: 'Travel Tips', partnerships: 'Partnerships', events: 'Events' },
    featured: { label: 'Featured' },
    meta: { readTime: 'min read', loadMore: 'Load more', noResults: 'No articles match your search.' },
    detail: { breadcrumbHome: 'Home', breadcrumbNews: 'News', readTime: 'min read', publishedOn: 'Published', back: 'Back to news', related: { kicker: 'Related reading', title: 'More from ', titleEm: 'the newsroom.' } },
    items: NEWS_EN,
  },
  fr: {
    title: 'Actualités & Mises à jour · Aéroport NKC',
    hero: { kicker: 'Salle de presse', title: 'Histoires depuis ', titleEm: 'le terminal.', body: 'Reportages éditoriaux, annonces de partenariats et étapes clés au cœur de l\'aviation mauritanienne — par notre équipe rédactionnelle.' },
    search: { placeholder: 'Rechercher un article…' },
    categories: { all: 'Tout', operations: 'Opérations', tips: 'Conseils', partnerships: 'Partenariats', events: 'Événements' },
    featured: { label: 'À la une' },
    meta: { readTime: 'min de lecture', loadMore: 'Voir plus', noResults: 'Aucun article ne correspond à votre recherche.' },
    detail: { breadcrumbHome: 'Accueil', breadcrumbNews: 'Actualités', readTime: 'min de lecture', publishedOn: 'Publié', back: 'Retour aux actualités', related: { kicker: 'Lecture associée', title: 'Plus depuis ', titleEm: 'la salle de presse.' } },
    items: NEWS_FR,
  },
  ar: {
    title: 'الأخبار والمستجدات · مطار NKC',
    hero: { kicker: 'غرفة الأخبار', title: 'قصص من ', titleEm: 'أرض المطار.', body: 'تغطية تحريرية، إعلانات شراكات، ومحطات بارزة من قلب الطيران الموريتاني — بأقلام فريق غرفة الأخبار.' },
    search: { placeholder: 'ابحث عن مقال…' },
    categories: { all: 'الكل', operations: 'عمليات المطار', tips: 'نصائح السفر', partnerships: 'الشراكات', events: 'الفعاليات' },
    featured: { label: 'مميز' },
    meta: { readTime: 'دقيقة قراءة', loadMore: 'عرض المزيد', noResults: 'لا توجد مقالات تطابق بحثك.' },
    detail: { breadcrumbHome: 'الرئيسية', breadcrumbNews: 'الأخبار', readTime: 'دقيقة قراءة', publishedOn: 'نُشر', back: 'العودة إلى الأخبار', related: { kicker: 'قراءات ذات صلة', title: 'المزيد من ', titleEm: 'غرفة الأخبار.' } },
    items: NEWS_AR,
  },
};

export const NEWS = NEWS_BASE;

export function getArticle(slug) {
  return NEWS_BASE.find((a) => a.slug === slug) || null;
}

export function relatedArticles(slug, limit = 3) {
  const current = NEWS_BASE.find((a) => a.slug === slug);
  if (!current) return [];
  return NEWS_BASE
    .filter((a) => a.slug !== slug)
    .sort((a, b) => (a.category === current.category ? -1 : 1) - (b.category === current.category ? -1 : 1))
    .slice(0, limit);
}
