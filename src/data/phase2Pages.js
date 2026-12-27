// Phase 2 tools: spare-parts finder, bilingual barista care guides, and the
// machine warranty / maintenance tracker. Shared by React pages and prerender.

export const PARTS_CATEGORY_PATH = '/category/parts-spares';
export const CLEANING_CATEGORY_PATH = '/category/cleaning-supplies';
export const ACCESSORIES_PARTS_PATH = '/category/accessories?subcategory=Parts%20%26%20Spares';
export const ACCESSORIES_CLEANING_PATH = '/category/accessories?subcategory=Cleaning%20Supplies';

export const PHASE2_PAGES = {
  parts: {
    path: '/spare-parts-finder',
    file: 'spare-parts-finder.html',
    title: 'Espresso Spare Parts Finder Pakistan',
    description: 'Find commercial espresso machine spare parts in Pakistan by model. Match gaskets, portafilters, burrs and cleaners, then WhatsApp a quote.',
    h1: 'Commercial Espresso Machine Spare Parts Finder for Pakistan',
    intro: 'Search a commercial espresso machine or grinder from the live Coffee Machines Hub catalog, then see compatible maintenance items. Listings stay Price on Request. Send the model and selected parts on WhatsApp +92 310 4811011 for a written quote.',
  },
  guides: {
    path: '/barista-care-guides',
    file: 'barista-care-guides.html',
    title: 'Barista Care Guides English and Urdu',
    description: 'English and Urdu barista care guides for commercial espresso machines: daily backflush, grinder burrs, steam wands and café troubleshooting.',
    h1: 'Barista Care and Troubleshooting Guides in English and Urdu',
    intro: 'Practical commercial café workflows for daily backflush, grinder burr care, steam wand and boiler care, and quick troubleshooting. Switch between English and Urdu, then book a technician or find spare parts when the bar needs more than a closing clean.',
  },
  tracker: {
    path: '/machine-care-tracker',
    file: 'machine-care-tracker.html',
    title: 'Machine Warranty and Care Tracker',
    description: 'Track commercial machine warranty, daily café maintenance and service reminders on your phone. Book a technician on WhatsApp +92 310 4811011.',
    h1: 'Machine Warranty and Maintenance Tracker for Café Bars',
    intro: 'Add a commercial espresso machine or grinder, save it on this device, and track the 6 months service warranty plus daily, weekly and monthly care. Install Coffee Machines Hub on your home screen for quicker access during service.',
  },
};

export const PARTS_FAQS = [
  { question: 'Where can I buy commercial espresso machine spare parts in Pakistan?', answer: 'Coffee Machines Hub supplies commercial spare parts and maintenance items for café machines and grinders from the Lahore Showroom and Islamabad Showroom. Use this finder to match a catalog model, then send the selected parts on WhatsApp +92 310 4811011 for a written quote.' },
  { question: 'Which spare parts should a café keep on site?', answer: 'Most commercial bars keep a spare group gasket plan, a portafilter or basket, backflush tablets, a group brush and a descaler. Grinder bars also plan burr replacement by confirmed burr size, such as 73mm or 83mm. Confirm the exact fit for your model before you order.' },
  { question: 'Are spare parts prices listed on this page?', answer: 'No. Matching listings are Price on Request so the quote follows current stock and the machine or grinder model. WhatsApp +92 310 4811011 with the model name and the parts you selected.' },
];

export const GUIDES_FAQS = [
  { question: 'How often should a commercial espresso machine be backflushed?', answer: 'Water-backflush group heads through the day and run a chemical backflush with a blind basket at close. Brush the gasket and shower area so grounds do not bake onto the group. Follow the daily checklist on this page.' },
  { question: 'When should a café call a technician instead of troubleshooting?', answer: 'Call a technician for a leak at the group or boiler, a pump that will not build pressure, a steam wand that stays blocked after a soak, electrical faults, or a grinder that stalls. Coffee Machines Hub books commercial service on WhatsApp +92 310 4811011.' },
  { question: 'Are these care guides available in Urdu?', answer: 'Yes. Use the English / Urdu toggle on this page. The Urdu copy covers the same daily backflush, grinder, steam and troubleshooting steps for café teams in Pakistan.' },
];

export const TRACKER_FAQS = [
  { question: 'Where is machine tracker data stored?', answer: 'The tracker saves machines, serial numbers, installation dates and checklist ticks in this browser on your device. It does not create an online account. Clearing site data removes the saved list.' },
  { question: 'How is the 6 months service warranty calculated?', answer: 'Coffee Machines Hub provides a 6 months service warranty for commercial machines. Enter the installation date and the tracker shows the warranty expiry date and whether cover is still active.' },
  { question: 'Can I book a technician for a saved machine?', answer: 'Yes. Each saved machine has WhatsApp buttons to book a technician or order parts for that exact model. Messages go to +92 310 4811011.' },
];

export const FEATURED_MODEL_IDS = [
  'la-cimbali-m34-2-group',
  'la-cimbali-m39-dosatron-2-group',
  'la-cimbali-m100-2-group',
  'la-cimbali-m27-re-2-group',
  'nuova-simonelli-appia-2-group',
  'nuova-simonelli-appia-ii-2-group',
  'nuova-simonelli-appia-life',
  'nuova-simonelli-appia-life-2-group-black',
  'rancilio-classe-6-2-group',
  'casadio-undici-wd-2-group',
  'promac-green-plus-2-group',
  'fiorenzato-f64e',
  'mazzer-83mm-on-demand',
  'mazzer-83mm-electronic-doser',
  'ceado-83mm-on-demand',
  'ditting-83mm',
  'compak-73mm-on-demand',
  'anfim-73mm-on-demand',
];

const groupCount = (p) => {
  const blob = [p.title, p.subtitle, ...(p.tags || []), ...((p.specs || []).map((s) => s.value))].join(' ').toLowerCase();
  if (/\b3[-\s]?group\b/.test(blob)) return 3;
  if (/\b1[-\s]?group\b/.test(blob)) return 1;
  if (/\b2[-\s]?group\b/.test(blob)) return 2;
  return 0;
};

export const burrSizeOf = (p) => {
  const spec = (p.specs || []).find((s) => /burr/i.test(s.label));
  const blob = [spec && spec.value, p.title, p.subtitle, ...(p.tags || [])].join(' ');
  if (/83\s*mm/i.test(blob)) return 83;
  if (/73\s*mm/i.test(blob)) return 73;
  if (/64\s*mm/i.test(blob)) return 64;
  if (/f64/i.test(blob)) return 64;
  return 0;
};

export const isFinderMachine = (p) =>
  !!p && !p.isDemo && (p.category === 'Machines' || p.category === 'Pre-Owned') && !/tamper/i.test(p.title || '');

export const isFinderGrinder = (p) =>
  !!p && !p.isDemo && p.category === 'Grinders' && !/tamper/i.test(p.title || '');

export const catalogModels = (products) =>
  (products || [])
    .filter((p) => isFinderMachine(p) || isFinderGrinder(p))
    .map((p) => ({
      id: p.id,
      title: p.title,
      brand: p.brand || 'Commercial',
      kind: isFinderGrinder(p) ? 'grinder' : 'machine',
      burrSize: isFinderGrinder(p) ? burrSizeOf(p) : 0,
      groups: isFinderMachine(p) ? groupCount(p) : 0,
      image: p.image,
      preOwned: p.category === 'Pre-Owned',
    }))
    .sort((a, b) => {
      const ai = FEATURED_MODEL_IDS.indexOf(a.id);
      const bi = FEATURED_MODEL_IDS.indexOf(b.id);
      if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
      return a.title.localeCompare(b.title);
    });

export const MACHINE_SPARES = [
  {
    id: 'gasket',
    name: 'Group head gasket',
    summary: 'Replace a hardened or leaking group gasket so the portafilter locks cleanly.',
    productIds: [],
    categoryPath: PARTS_CATEGORY_PATH,
    quoteOnly: true,
  },
  {
    id: 'shower',
    name: 'Shower screen',
    summary: 'A clean shower screen keeps water spread even. Confirm the screen size for this group on WhatsApp. A puck screen is a separate accessory, not a shower screen.',
    productIds: [],
    categoryPath: PARTS_CATEGORY_PATH,
    quoteOnly: true,
  },
  {
    id: 'portafilter',
    name: 'Portafilter and basket',
    summary: 'Commercial 58mm portafilters and spare double baskets for café group heads.',
    productIds: ['58mm-bottomless-commercial-portafilter', '58mm-commercial-double-filter-basket'],
    categoryPath: PARTS_CATEGORY_PATH,
    quoteOnly: false,
  },
  {
    id: 'steam-seal',
    name: 'Steam wand seals',
    summary: 'Wand seals and related steam-circuit spares. Confirm the wand type for this model.',
    productIds: [],
    categoryPath: PARTS_CATEGORY_PATH,
    quoteOnly: true,
  },
  {
    id: 'backflush',
    name: 'Backflush cleaning tablets',
    summary: 'Chemical backflush tablets plus a brush and blind basket kit for closing clean-down.',
    productIds: ['espresso-machine-cleaning-tablets', 'backflush-brush-and-blind-basket-kit'],
    categoryPath: CLEANING_CATEGORY_PATH,
    quoteOnly: false,
  },
  {
    id: 'descaler',
    name: 'Descaler',
    summary: 'Descaler for commercial boilers and water paths. Confirm the product for this machine.',
    productIds: ['espresso-machine-descaler'],
    categoryPath: CLEANING_CATEGORY_PATH,
    quoteOnly: false,
  },
];

export const grinderSpares = (model) => {
  const size = model && model.burrSize ? model.burrSize + 'mm' : 'confirmed';
  return [
    {
      id: 'burrs',
      name: size + ' replacement burrs',
      summary: 'Replacement burrs matched to this commercial grinder. Confirm burr size and set on WhatsApp.',
      productIds: [],
      categoryPath: PARTS_CATEGORY_PATH,
      quoteOnly: true,
    },
    {
      id: 'grinder-clean',
      name: 'Grinder cleaning supplies',
      summary: 'Keep the grind chamber and chute clear so dose weight stays stable through service.',
      productIds: ['espresso-machine-cleaning-tablets'],
      categoryPath: CLEANING_CATEGORY_PATH,
      quoteOnly: false,
    },
  ];
};

export const sparesForModel = (model) => {
  if (!model) return [];
  return model.kind === 'grinder' ? grinderSpares(model) : MACHINE_SPARES;
};

export const findLiveProducts = (products, ids) =>
  (ids || []).map((id) => (products || []).find((p) => p.id === id)).filter(Boolean);

export const CARE_SECTIONS = [
  {
    id: 'backflush',
    en: {
      title: 'Daily Backflush and Group Head Cleaning Checklist',
      intro: 'Close every commercial group the same way so oils and grounds do not bake onto the gasket and shower screen.',
      steps: [
        'Knock spent pucks, rinse the portafilter and wipe the basket dry.',
        'Brush the group gasket and shower area with the group brush.',
        'Water-backflush each group with a blind basket between rushes if the bar is busy.',
        'At close, lock a blind basket, add a cleaning tablet, and run short pump cycles until the water runs clear.',
        'Remove the blind basket, rinse it, then water-backflush again so cleaner does not stay in the group.',
        'Wipe the drip tray, splash panel and group faces. Leave portafilters out of the groups overnight unless your machine maker says otherwise.',
      ],
    },
    ur: {
      title: 'روزانہ بیک فلش اور گروپ ہیڈ صفائی کی فہرست',
      intro: 'ہر کمرشل گروپ کو ایک ہی طریقے سے بند کریں تاکہ تیل اور گراؤنڈز گاسکٹ اور شاور اسکرین پر جم نہ جائیں۔',
      steps: [
        'استعمال شدہ پک نکالیں، پورٹا فلٹر دھوئیں اور باسکٹ خشک کریں۔',
        'گروپ برش سے گاسکٹ اور شاور والا حصہ صاف کریں۔',
        'اگر بار مصروف ہو تو وقفوں میں بلائنڈ باسکٹ لگا کر ہر گروپ کا واٹر بیک فلش کریں۔',
        'بند کرتے وقت بلائنڈ باسکٹ لگائیں، کلیننگ ٹیبلٹ ڈالیں، اور پانی صاف آنے تک مختصر پمپ سائیکل چلائیں۔',
        'بلائنڈ باسکٹ نکال کر دھوئیں، پھر دوبارہ واٹر بیک فلش کریں تاکہ کلینر گروپ میں نہ رہے۔',
        'ڈرپ ٹرے، اسپلش پینل اور گروپ کی سطحیں پونچھیں۔ رات بھر پورٹا فلٹر گروپ میں نہ چھوڑیں، الا یہ کہ مشین بنانے والے نے ایسا کہا ہو۔',
      ],
    },
  },
  {
    id: 'burrs',
    en: {
      title: 'Commercial Grinder Burr Care and Adjustment Basics',
      intro: 'Stable espresso starts at the grinder. Keep burrs clean, change grind in small steps, and confirm 73mm or 83mm burr size before you order spares.',
      steps: [
        'Brush the chute and dosing area through the day so old grounds do not mix into the next dose.',
        'Change grind finer or coarser in small steps, then pull a test shot and time it.',
        'If shots run fast and taste thin, go slightly finer. If shots choke or run very slow, go slightly coarser.',
        'Listen for a strained motor or a sudden jump in grind time. Stop and book a technician if the burrs clash or the motor stalls.',
        'Plan burr replacement by confirmed size: 64mm on compact grinders such as Fiorenzato F64E, 73mm on Anfim and Compak, 83mm on Mazzer, Ceado and Ditting.',
        'After a burr change, reset the grind, purge a few doses, and dial in before service.',
      ],
    },
    ur: {
      title: 'کمرشل گرائنڈر برز کی دیکھ بھال اور ایڈجسٹمنٹ',
      intro: 'مستحکم ایسپریسو گرائنڈر سے شروع ہوتا ہے۔ برز صاف رکھیں، گرائنڈ چھوٹے قدموں میں بدلیں، اور اسپیئر آرڈر سے پہلے 73 ملی میٹر یا 83 ملی میٹر سائز کنفرم کریں۔',
      steps: [
        'دن بھر شوٹ اور ڈوزنگ والا حصہ برش کریں تاکہ پرانے گراؤنڈز اگلی ڈوز میں نہ ملیں۔',
        'گرائنڈ کو باریک یا موٹا چھوٹے قدموں میں بدلیں، پھر ٹیسٹ شاٹ نکال کر وقت نوٹ کریں۔',
        'اگر شاٹ تیز نکلے اور ذائقہ پتلا ہو تو تھوڑا باریک کریں۔ اگر شاٹ رکے یا بہت سست ہو تو تھوڑا موٹا کریں۔',
        'اگر موٹر پر زور پڑے یا گرائنڈ کا وقت اچانک بڑھ جائے تو رک جائیں۔ برز ٹکرائیں یا موٹر بند ہو تو ٹیکنیشن بک کریں۔',
        'برز کی تبدیلی کنفرم سائز سے پلان کریں: Fiorenzato F64E جیسے کمپیکٹ گرائنڈر پر 64 ملی میٹر، Anfim اور Compak پر 73 ملی میٹر، Mazzer، Ceado اور Ditting پر 83 ملی میٹر۔',
        'برز بدلنے کے بعد گرائنڈ ری سیٹ کریں، چند ڈوز ضائع کریں، اور سروس سے پہلے ڈائل اِن کریں۔',
      ],
    },
  },
  {
    id: 'steam',
    en: {
      title: 'Steam Wand and Boiler Care',
      intro: 'Milk residue blocks steam tips quickly. A short purge after every drink keeps steam power steady through the shift.',
      steps: [
        'Purge the steam wand before and after every milk drink.',
        'Wipe the wand with a dedicated damp cloth immediately after steaming.',
        'If the tip holes block, soak the tip in hot water and clear the holes with a pin. Do not force a blocked wand.',
        'Keep the steam lever or knob moving freely. A stiff valve needs a technician, not extra force.',
        'Watch boiler pressure on the gauge. A sudden drop, a leaking wand, or no steam at all is a service call.',
        'Descale on the schedule that matches your water and machine. Confirm the correct descaler before you start.',
      ],
    },
    ur: {
      title: 'اسٹیم وانڈ اور بوائلر کی دیکھ بھال',
      intro: 'دودھ کا باقی ماندہ حصہ اسٹیم ٹپ کو جلد بند کر دیتا ہے۔ ہر ڈرنک کے بعد مختصر پرَج شفٹ بھر اسٹیم کو مستحکم رکھتا ہے۔',
      steps: [
        'ہر ملک ڈرنک سے پہلے اور بعد اسٹیم وانڈ پرَج کریں۔',
        'اسٹیمنگ کے فوراً بعد وانڈ کو الگ گیلے کپڑے سے پونچھیں۔',
        'اگر ٹپ کے سوراخ بند ہوں تو ٹپ کو گرم پانی میں بھگوئیں اور پن سے سوراخ کھولیں۔ بند وانڈ پر زور نہ لگائیں۔',
        'اسٹیم لیور یا ناب آسانی سے گھومنی چاہیے۔ سخت والو کے لیے ٹیکنیشن چاہیے، زیادہ زور نہیں۔',
        'گیج پر بوائلر پریشر دیکھیں۔ اچانک کمی، لیک وانڈ، یا بالکل اسٹیم نہ آنا سروس کال ہے۔',
        'پانی اور مشین کے مطابق ڈیسکیل کریں۔ شروع کرنے سے پہلے صحیح ڈیسکیلر کنفرم کریں۔',
      ],
    },
  },
  {
    id: 'troubleshoot',
    en: {
      title: 'Quick Troubleshooting and When to Call a Technician',
      intro: 'Use these checks first. If the fault stays, stop service on that group or grinder and book a technician.',
      steps: [
        'Low brew pressure: confirm the machine is heated, the portafilter is locked, and the group is not blocked. If the pump runs and pressure stays low, call a technician.',
        'Inconsistent shot time: check dose, grind and tamp first. If those are stable and time still swings, inspect the shower screen and gasket, then book service.',
        'Weak steam: purge and clean the tip. If steam stays weak after cleaning, or the boiler gauge is abnormal, call a technician.',
        'Grinder clumping: brush the chute, check for a worn or dirty burr set, and keep the hopper dry. Persistent clumps after a clean need a burr inspection.',
        'Call a technician immediately for leaks, burning smells, tripped power, a seized group handle, or a grinder that will not start.',
        'Book service on WhatsApp +92 310 4811011 or the service booking page. Lahore Showroom and Islamabad Showroom are open daily 11:00 AM – 11:00 PM.',
      ],
    },
    ur: {
      title: 'فوری خرابی تلاش اور ٹیکنیشن کو کب بلائیں',
      intro: 'پہلے یہ چیک کریں۔ اگر خرابی رہے تو اس گروپ یا گرائنڈر پر سروس روکیں اور ٹیکنیشن بک کریں۔',
      steps: [
        'کم بریو پریشر: تصدیق کریں کہ مشین گرم ہے، پورٹا فلٹر لاک ہے، اور گروپ بند نہیں۔ اگر پمپ چلے اور پریشر کم رہے تو ٹیکنیشن بلائیں۔',
        'شاٹ کا وقت بدلنا: پہلے ڈوز، گرائنڈ اور ٹیمپ چیک کریں۔ اگر یہ مستحکم ہوں اور وقت پھر بھی بدلے تو شاور اسکرین اور گاسکٹ دیکھیں، پھر سروس بک کریں۔',
        'کمزور اسٹیم: ٹپ صاف اور پرَج کریں۔ صفائی کے بعد بھی اسٹیم کمزور رہے، یا بوائلر گیج غیر معمولی ہو، تو ٹیکنیشن بلائیں۔',
        'گرائنڈر میں گانٹھیں: شوٹ برش کریں، گھسے یا گندے برز چیک کریں، اور ہاپر خشک رکھیں۔ صفائی کے بعد بھی گانٹھیں رہیں تو برز کا معائنہ کروائیں۔',
        'لیک، جلنے کی بو، بجلی ٹرپ، جام گروپ ہینڈل، یا گرائنڈر کا نہ چلنا ہو تو فوراً ٹیکنیشن بلائیں۔',
        'واٹس ایپ +92 310 4811011 یا سروس بکنگ پیج پر سروس بک کریں۔ لاہور شوروم اور اسلام آباد شوروم روزانہ صبح 11 بجے سے رات 11 بجے تک کھلے ہیں۔',
      ],
    },
  },
];

export const TRACKER_CHECKS = [
  { id: 'daily-backflush', cadence: 'daily', label: 'Daily backflush and group clean', ur: 'روزانہ بیک فلش اور گروپ صفائی' },
  { id: 'daily-wand', cadence: 'daily', label: 'Steam wand purge and wipe', ur: 'اسٹیم وانڈ پرَج اور صفائی' },
  { id: 'weekly-gasket', cadence: 'weekly', label: 'Group gasket inspection', ur: 'گروپ گاسکٹ کا معائنہ' },
  { id: 'weekly-shower', cadence: 'weekly', label: 'Shower screen check', ur: 'شاور اسکرین چیک' },
  { id: 'monthly-burr', cadence: 'monthly', label: 'Grinder burr check', ur: 'گرائنڈر برز چیک' },
  { id: 'monthly-service', cadence: 'monthly', label: 'Technician service reminder', ur: 'ٹیکنیشن سروس یاددہانی' },
];

export const TRACKER_STORAGE_KEY = 'cmh-machine-care-tracker';

export const addMonths = (isoDate, months) => {
  if (!isoDate) return '';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return '';
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0);
  return d.toISOString().slice(0, 10);
};

export const warrantyStatus = (installDate, today = new Date()) => {
  if (!installDate) return { state: 'unknown', expiry: '', label: 'Add an installation date to calculate the 6 months service warranty.' };
  const expiry = addMonths(installDate, 6);
  if (!expiry) return { state: 'unknown', expiry: '', label: 'Installation date is not valid.' };
  const end = new Date(expiry + 'T23:59:59');
  const active = today.getTime() <= end.getTime();
  return {
    state: active ? 'active' : 'expired',
    expiry,
    label: active
      ? '6 months service warranty is active until ' + expiry + '.'
      : '6 months service warranty ended on ' + expiry + '. Book a technician for paid service.',
  };
};

export const partsQuoteMessage = (model, selectedNames) => {
  const lines = [
    'Hello Coffee Machines Hub, I need spare parts for a commercial machine.',
    '',
    'Model: ' + (model ? model.title : 'To confirm'),
    'Type: ' + (model ? (model.kind === 'grinder' ? 'Commercial grinder' : 'Commercial espresso machine') : 'To confirm'),
    'Parts: ' + (selectedNames && selectedNames.length ? selectedNames.join(', ') : 'Please advise compatible spares'),
    '',
    'Please share a written quote.',
    '',
    'Ref: spare-parts-finder | Quote',
  ];
  return lines.join('\n');
};

export const trackerServiceMessage = (machine) =>
  [
    'Hello Coffee Machines Hub, I need a technician for this commercial equipment.',
    '',
    'Model: ' + (machine.modelName || 'To confirm'),
    'Type: ' + (machine.kind === 'grinder' ? 'Commercial grinder' : 'Commercial espresso machine'),
    'Serial: ' + (machine.serial || 'Not recorded'),
    'Installation date: ' + (machine.installDate || 'Not recorded'),
    '',
    'Ref: machine-care-tracker | Service',
  ].join('\n');

export const trackerPartsMessage = (machine) =>
  [
    'Hello Coffee Machines Hub, I need spare parts for this commercial equipment.',
    '',
    'Model: ' + (machine.modelName || 'To confirm'),
    'Type: ' + (machine.kind === 'grinder' ? 'Commercial grinder' : 'Commercial espresso machine'),
    'Serial: ' + (machine.serial || 'Not recorded'),
    '',
    'Please share compatible parts and a written quote.',
    '',
    'Ref: machine-care-tracker | Parts',
  ].join('\n');
