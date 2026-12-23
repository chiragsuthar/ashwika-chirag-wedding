// All copy in three languages: [Gujarati, Hindi, English]. Details follow the bride's family's printed card.
export type Lang = "gu" | "hi" | "en";
export type Tri = readonly [string, string, string];
export const LANGS: { code: Lang; label: string }[] = [
  { code: "gu", label: "ગુજરાતી" },
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "English" },
];
export const IX: Record<Lang, 0 | 1 | 2> = { gu: 0, hi: 1, en: 2 };

const DIGITS: Record<Lang, string> = { gu: "૦૧૨૩૪૫૬૭૮૯", hi: "०१२३४५६७८९", en: "0123456789" };
export const toDigits = (v: string | number, l: Lang) =>
  String(v).replace(/[0-9]/g, (c) => DIGITS[l][+c]);

export const WADI_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Panchal+Samaj+Vadi%2C+New+Vadaj%2C+Ahmedabad&query_place_id=ChIJ9XRcnXeDXjkR9cMsuVWt2t4";
export const LAWN_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Navrang+Party+Plot%2C+Supercity+Road%2C+Bhadaj%2C+Ahmedabad";
// Hasta Melap: 24 Jan 2027, 18:20 IST
export const WEDDING_UTC = Date.UTC(2027, 0, 24, 12, 50);

export const T = {
  mantra: ["॥ શ્રી ગણેશાય નમઃ ॥", "॥ श्री गणेशाय नमः ॥", "॥ Shri Ganeshaya Namah ॥"],
  bride: ["આશ્વિકા", "आश्विका", "Ashwika"],
  groom: ["ચિરાગ", "चिराग", "Chirag"],
  brideFull: ["ચિ. આશ્વિકા", "चि. आश्विका", "Ashwika"],
  groomFull: ["ચિ. ચિરાગકુમાર", "चि. चिरागकुमार", "Chiragkumar"],
  welcome: ["", "स्वागत है", "Welcome"],
  gateSub: ["આપને સહપરિવાર ભાવભર્યું આમંત્રણ", "आपको सपरिवार भावभरा आमंत्रण", "You and your family are warmly invited"],
  gateOpen: ["આમંત્રણ ખોલો", "निमंत्रण खोलें", "Open the invitation"],
  shubh: ["શુભ વિવાહ", "शुभ विवाह", "Shubh Vivah"],
  tapNames: ["નામ પર ટૅપ કરો", "नाम पर टैप कीजिए", "Tap the names"],
  month: ["જાન્યુઆરી ૨૦૨૭", "जनवरी २०२७", "January 2027"],
  sat: ["શનિવાર", "शनिवार", "Saturday"],
  sun: ["રવિવાર", "रविवार", "Sunday"],
  day1Note: ["સગાઈ · મંડપ મુહૂર્ત · રાસ ગરબા", "सगाई · मंडप मुहूर्त · रास गरबा", "Sagai · Mandap Muhurat · Raas Garba"],
  day2Note: ["મામેરૂ · જાન આગમન · હસ્ત મેળાપ", "मामेरा · बारात आगमन · हस्त मिलाप", "Mameru · Jaan Aagman · Hasta Melap"],
  heroPlace: ["નવરંગ પાર્ટી લોન, ભાડજ, અમદાવાદ", "नवरंग पार्टी लॉन, भाडज, अहमदाबाद", "Navrang Party Lawn, Bhadaj, Ahmedabad"],
  countLabel: ["શુભ ઘડીને બાકી", "शुभ घड़ी में बाकी", "Until the big day"],
  cDays: ["દિવસ", "दिन", "days"],
  cHours: ["કલાક", "घंटे", "hours"],
  cMins: ["મિનિટ", "मिनट", "min"],
  cSecs: ["સેકન્ડ", "सेकंड", "sec"],
  countDone: ["લગ્ન સંપન્ન! નવદંપતીને આશીર્વાદ આપો", "विवाह संपन्न! नवदंपति को आशीर्वाद दें", "They're married! Send your blessings"],
  letterTitle: ["મંગલ પરિણય", "मंगल परिणय", "Mangal Parinay"],
  dear: ["સ્નેહી સ્વજન શ્રી,", "स्नेही स्वजन श्री,", "Dear family and friends,"],
  p1: [
    "સહર્ષ જણાવવાનું કે કુળદેવી શ્રી લિંબજ માતાજી તથા ઈષ્ટદેવ ત્રિકમજી ભગવાનની અસીમ કૃપાથી",
    "सहर्ष सूचित करते हैं कि कुलदेवी श्री लिंबज माताजी तथा इष्टदेव त्रिकमजी भगवान की असीम कृपा से",
    "By the boundless grace of our family goddess Shri Limbaj Mataji and our Ishtadev Trikamji Bhagwan, we joyfully announce a wedding in our family.",
  ],
  brideFrom: ["ઉણ (હાલ-અમદાવાદ) નિવાસી", "ऊण (वर्तमान अहमदाबाद) निवासी", "From Un (now Ahmedabad),"],
  brideParents: [
    "અ.સૌ. નીતાબેન તથા શ્રી હસમુખભાઈ જયંતિભાઈ દરજી ની સુપુત્રી",
    "अ.सौ. नीताबेन तथा श्री हसमुखभाई जयंतिभाई दरजी की सुपुत्री",
    "daughter of Smt. Nitaben and Shri Hasmukhbhai Jayantibhai Darji",
  ],
  weds: ["ના શુભ લગ્ન", "का शुभ विवाह", "with"],
  groomFrom: ["વઘાડા (હાલ-અમદાવાદ) નિવાસી", "वघाडा (वर्तमान अहमदाबाद) निवासी", "from Vaghada (now Ahmedabad),"],
  groomParents: [
    "અ.સૌ. વર્ષાબેન તથા શ્રી વિષ્ણુભાઈ લલ્લુભાઈ પાટડીયા (સુથાર) ના સુપુત્ર સાથે",
    "अ.सौ. वर्षाबेन तथा श्री विष्णुभाई लल्लुभाई पाटडीया (सुथार) के सुपुत्र के साथ",
    "son of Smt. Varshaben and Shri Vishnubhai Lallubhai Patadiya (Suthar).",
  ],
  p2: [
    "સંવત ૨૦૮૩ પોષ વદ બીજ ને રવિવાર તા. ૨૪-૦૧-૨૦૨૭ ના રોજ નિરધારેલ છે. તો આ શુભ પ્રસંગે નવદંપતિને આશીર્વાદ આપવા આપ સર્વે પધારી અમારા મંગલ અવસરને દિપાવશો.",
    "संवत २०८३ पौष वद दूज, रविवार, दिनांक २४-०१-२०२७ को निर्धारित हुआ है। इस शुभ प्रसंग पर नवदंपति को आशीर्वाद देने आप सभी पधारकर हमारे मंगल अवसर की शोभा बढ़ाएँ।",
    "The wedding will take place on Sunday, 24 January 2027 (Vikram Samvat 2083, Posh Vad 2). Please join us to bless the newlyweds and brighten this joyful occasion.",
  ],
  galleryKicker: ["અમારી ઝલક", "हमारी झलक", "A little glimpse"],
  galleryTitle: ["સાથે સાથે", "साथ साथ", "Together"],
  galleryHint: ["ફોટા પર ટૅપ કરી મોટો જુઓ", "फ़ोटो पर टैप करके बड़ा देखिए", "Tap a photo to see it larger"],
  eventsKicker: ["બે દિવસ · અગિયાર પ્રસંગો", "दो दिन · ग्यारह कार्यक्रम", "Two days · Eleven ceremonies"],
  eventsTitle: ["માંગલિક પ્રસંગો", "मांगलिक कार्यक्रम", "The Celebrations"],
  addCal: ["કૅલેન્ડરમાં ઉમેરો", "कैलेंडर में जोड़ें", "Add to calendar"],
  next: ["આગામી", "अगला", "Up next"],
  addrKicker: ["સરનામાં", "पते", "Addresses"],
  addrTitle: ["રસ્તો શોધો", "रास्ता खोजिए", "Find your way"],
  scanHint: ["ફોનથી QR સ્કેન કરો અને રસ્તો મેળવો", "फ़ोन से QR स्कैन कीजिए और रास्ता पाइए", "Scan the QR with your phone for directions"],
  wadiLabel: ["શુભ સ્થળ", "शुभ स्थल", "Saturday's venue"],
  wadiName: ["શ્રી અડા આઠમ પંચાલ વાડી", "श्री अडा आठम पंचाल वाडी", "Shri Ada Atham Panchal Wadi"],
  wadiAddr: [
    "નવજ્યોત હાઈસ્કુલની બાજુમાં, હરિઓમ એપાર્ટમેન્ટની સામે, નવા વાડજ, અમદાવાદ–૩૮૦૦૧૩",
    "नवज्योत हाईस्कूल के पास, हरिओम अपार्टमेंट के सामने, नवा वाडज, अहमदाबाद–३८००१३",
    "Beside Navjyot High School, opposite Hariom Apartment, Nava Vadaj, Ahmedabad – 380013",
  ],
  lawnLabel: ["શુભ લગ્ન સ્થળ", "शुभ विवाह स्थल", "Wedding venue"],
  lawnName: ["નવરંગ પાર્ટી લોન", "नवरंग पार्टी लॉन", "Navrang Party Lawn"],
  lawnAddr: ["સુપરસિટી રોડ, ભાડજ, અમદાવાદ", "सुपरसिटी रोड, भाडज, अहमदाबाद", "Supercity Road, Bhadaj, Ahmedabad"],
  openMaps: ["નકશામાં જુઓ", "नक्शे में देखें", "Open in Google Maps"],
  hostTitle: ["નિમંત્રક", "निमंत्रक", "Your hosts"],
  host1: ["શ્રી હસમુખભાઈ જયંતિભાઈ દરજી", "श्री हसमुखभाई जयंतिभाई दरजी", "Shri Hasmukhbhai Jayantibhai Darji"],
  host2: ["અ.સૌ. નીતાબેન હસમુખભાઈ દરજી", "अ.सौ. नीताबेन हसमुखभाई दरजी", "Smt. Nitaben Hasmukhbhai Darji"],
  firmTitle: ["ફર્મ", "फर्म", "Family firms"],
  mobile: ["મો.", "मो.", "Mobile"],
  tabDays: ["{n} દિવસ બાકી · આશ્વિકા ♥ ચિરાગ", "{n} दिन बाकी · आश्विका ♥ चिराग", "{n} days to go · Ashwika ♥ Chirag"],
  musicOn: ["સંગીત બંધ કરો", "संगीत बंद करें", "Turn music off"],
  musicOff: ["સંગીત ચાલુ કરો", "संगीत चालू करें", "Turn music on"],
} as const satisfies Record<string, Tri>;

export const FIRMS: { name: Tri; addr: Tri; phones: { who: Tri; no: string }[] }[] = [
  {
    name: ["જામશો ટેલરીંગ", "जामशो टेलरिंग", "Jamsho Tailoring"],
    addr: ["ઉમિયા હોલની બાજુમાં, ઘાટલોડીયા, અમદાવાદ", "उमिया हॉल के पास, घाटलोडिया, अहमदाबाद", "Beside Umiya Hall, Ghatlodiya, Ahmedabad"],
    phones: [{ who: ["હસમુખભાઈ", "हसमुखभाई", "Hasmukhbhai"], no: "84859 81244" }],
  },
  {
    name: ["ઓમેક્સ ટેલર્સ", "ओमेक्स टेलर्स", "Omex Tailors"],
    addr: ["ગાયત્રી મંદિરની બાજુમાં, પામોલ (પરામાં)", "गायत्री मंदिर के पास, पामोल (परा में)", "Beside Gayatri Mandir, Pamol (Para)"],
    phones: [
      { who: ["વિનોદભાઈ", "विनोदभाई", "Vinodbhai"], no: "98252 66967" },
      { who: ["મનહરભાઈ", "मनहरभाई", "Manharbhai"], no: "99246 69586" },
    ],
  },
];

export const MANTRAS: Tri[] = [
  ["શ્રી લિંબજા માતાય નમઃ", "श्री लिंबजा माताय नमः", "Shri Limbaja Mataye Namah"],
  ["શ્રી બુટભવાની માતાય નમઃ", "श्री बुटभवानी माताय नमः", "Shri Butbhavani Mataye Namah"],
  ["શ્રી મોગલ માતાય નમઃ", "श्री मोगल माताय नमः", "Shri Mogal Mataye Namah"],
  ["શ્રી ત્રિકમજી ભગવાન નમઃ", "श्री त्रिकमजी भगवान नमः", "Shri Trikamji Bhagwan Namah"],
];

/** `dur` is minutes. `end`: "range" shows start–end, "start" only the start, "open" has no fixed end. */
export type Ev = { day: 1 | 2; h: number; m: number; dur: number; end: "range" | "start" | "open"; t: Tri; x: Tri; more?: Tri[] };
export const EVENTS: Ev[] = [
  { day: 1, h: 7, m: 30, dur: 180, end: "range",
    t: ["સગાઈ", "सगाई", "Sagai"],
    x: ["બે પરિવારોના સ્નેહભર્યા સંબંધની શુભ શરૂઆત.", "दो परिवारों के स्नेह भरे रिश्ते की शुभ शुरुआत।", "The engagement, where two families become one."] },
  { day: 1, h: 7, m: 30, dur: 180, end: "range",
    t: ["લગ્ન લખવાનું મુહૂર્ત", "लग्न लिखने का मुहूर्त", "Lagna Lakhvanu Muhurat"],
    x: ["વડીલોના આશીર્વાદ સાથે લગ્ન લખવાની પવિત્ર વિધિ.", "बड़ों के आशीर्वाद के साथ लग्न लिखने की पावन विधि।", "The wedding is formally written, with the elders' blessings."] },
  { day: 1, h: 14, m: 15, dur: 75, end: "range",
    t: ["ગણેશ સ્થાપના", "गणेश स्थापना", "Ganesh Sthapana"],
    x: ["વિઘ્નહર્તા ગણપતિજીની મંગલ સ્થાપના.", "विघ्नहर्ता गणपति जी की मंगल स्थापना।", "Inviting Lord Ganesha, remover of obstacles."] },
  { day: 1, h: 14, m: 15, dur: 75, end: "range",
    t: ["મંડપ મુહૂર્ત", "मंडप मुहूर्त", "Mandap Muhurat"],
    x: ["લગ્નમંડપ રોપવાની શુભ ઘડી.", "विवाह मंडप स्थापित करने की शुभ घड़ी।", "The auspicious hour to raise the wedding mandap."] },
  { day: 1, h: 20, m: 0, dur: 210, end: "range",
    t: ["રાસ ગરબા", "रास गरबा", "Raas Garba"],
    x: ["ઢોલના તાલે રાસ-ગરબાની રમઝટ.", "ढोल की ताल पर रास-गरबा की धूम।", "Dandiya and garba to the beat of the dhol."] },
  { day: 2, h: 7, m: 0, dur: 180, end: "range",
    t: ["ગ્રહશાંતિ", "ग्रहशांति", "Grah Shanti"],
    x: ["નવગ્રહ પૂજન સાથે લગ્નદિનની શુભ શરૂઆત.", "नवग्रह पूजन से विवाह दिवस की शुभ शुरुआत।", "Prayers to the nine planets for a blessed start to the wedding day."] },
  { day: 2, h: 10, m: 0, dur: 120, end: "range",
    t: ["મામેરૂ", "मामेरा", "Mameru"],
    x: ["મામેરા પક્ષ (એરવાડા) તરફથી પ્રેમભર્યું મામેરૂ.", "मामेरा पक्ष (एरवाडा) की ओर से स्नेह भरा मामेरा।", "The maternal family from Ervada arrives with gifts and blessings."],
    more: [
      ["સુથાર ભગવાનભાઈ ગાંડાભાઈ", "सुथार भगवानभाई गांडाभाई", "Suthar Bhagwanbhai Gandabhai"],
      ["અ.સૌ. સુથાર શકરીબેન ભગવાનભાઈ", "अ.सौ. सुथार शकरीबेन भगवानभाई", "Smt. Suthar Shakriben Bhagwanbhai"],
      ["સુથાર નરેશકુમાર ભગવાનભાઈ", "सुथार नरेशकुमार भगवानभाई", "Suthar Nareshkumar Bhagwanbhai"],
      ["અ.સૌ. વીણાબેન નરેશકુમાર", "अ.सौ. वीणाबेन नरेशकुमार", "Smt. Vinaben Nareshkumar"],
      ["સુથાર પાર્થ નરેશકુમાર", "सुथार पार्थ नरेशकुमार", "Suthar Parth Nareshkumar"],
    ] },
  { day: 2, h: 14, m: 30, dur: 60, end: "start",
    t: ["જાન આગમન", "बारात आगमन", "Jaan Aagman"],
    x: ["ઢોલ-શરણાઈ સાથે જાનનું ભાવભર્યું સ્વાગત.", "ढोल-शहनाई के साथ बारात का भावभरा स्वागत।", "Welcoming the groom's procession with dhol and shehnai."] },
  { day: 2, h: 18, m: 20, dur: 100, end: "range",
    t: ["હસ્ત મેળાપ", "हस्त मिलाप", "Hasta Melap"],
    x: ["વર-કન્યાના હસ્તમેળાપની પાવન ઘડી.", "वर-वधू के हस्त मिलाप की पावन घड़ी।", "The sacred joining of hands."] },
  { day: 2, h: 18, m: 30, dur: 180, end: "open",
    t: ["ભોજન સમારંભ", "भोजन समारोह", "Dinner"],
    x: ["સૌ સાથે મળીને પ્રેમભર્યું ભોજન.", "सब मिलकर प्रेम भरा भोजन।", "Dinner together with family and friends."] },
  { day: 2, h: 21, m: 30, dur: 45, end: "range",
    t: ["કન્યા વિદાય", "कन्या विदाई", "Kanya Viday"],
    x: ["વ્હાલસોયી દીકરીને આશીર્વાદ સાથે વિદાય.", "लाडली बेटी को आशीर्वाद के साथ विदाई।", "A loving farewell to our daughter, with every blessing."] },
];
export const evStart = (e: Ev) => new Date(Date.UTC(2027, 0, 22 + e.day, e.h, e.m) - 330 * 60000);

export const DAYS: Record<1 | 2, { full: Tri; venue: "wadiName" | "lawnName"; loc: string }> = {
  1: { full: ["સંવત ૨૦૮૩, પોષ વદ એકમ · શનિવાર, ૨૩-૦૧-૨૦૨૭", "संवत २०८३, पौष वद एकम · शनिवार, २३-०१-२०२७", "Vikram Samvat 2083, Posh Vad 1 · Saturday, 23 January 2027"],
       venue: "wadiName", loc: "Shri Ada Atham Panchal Wadi, beside Navjyot High School, Nava Vadaj, Ahmedabad 380013" },
  2: { full: ["સંવત ૨૦૮૩, પોષ વદ બીજ · રવિવાર, ૨૪-૦૧-૨૦૨૭", "संवत २०८३, पौष वद दूज · रविवार, २४-०१-२०२७", "Vikram Samvat 2083, Posh Vad 2 · Sunday, 24 January 2027"],
       venue: "lawnName", loc: "Navrang Party Plot, Supercity Road, Bhadaj, Ahmedabad" },
};

/** Times written the way the card writes them, e.g. "સવારે ૭:૩૦ થી ૧૦:૩૦ કલાકે". */
export function fmtEvent(e: Ev, l: Lang) {
  const clock = (mins: number) => toDigits(`${Math.floor(mins / 60) % 12 || 12}:${String(mins % 60).padStart(2, "0")}`, l);
  const a = e.h * 60 + e.m, b = a + e.dur;
  if (l === "en") {
    const ap = (x: number) => (x < 720 ? "AM" : "PM");
    if (e.end === "start") return `${clock(a)} ${ap(a)}`;
    if (e.end === "open") return `${clock(a)} ${ap(a)} onwards`;
    return ap(a) === ap(b) ? `${clock(a)} – ${clock(b)} ${ap(b)}` : `${clock(a)} ${ap(a)} – ${clock(b)} ${ap(b)}`;
  }
  const per = e.h < 12 ? 0 : e.h < 16 ? 1 : e.h < 21 ? 2 : 3;
  const [P, to, at, open] = l === "gu"
    ? [["સવારે", "બપોરે", "સાંજે", "રાત્રે"], "થી", "કલાકે", "થી આપના આગમન સુધી"] as const
    : [["सुबह", "दोपहर", "शाम", "रात"], "से", "बजे", "से आपके आगमन तक"] as const;
  if (e.end === "start") return `${P[per]} ${clock(a)} ${at}`;
  if (e.end === "open") return `${P[per]} ${clock(a)} ${open}`;
  return `${P[per]} ${clock(a)} ${to} ${clock(b)} ${at}`;
}

export function gcalUrl(title: string, start: Date, mins: number, loc = "", details = "") {
  const f = (t: Date) => t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + mins * 60000);
  const p = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${f(start)}/${f(end)}`, details, location: loc, ctz: "Asia/Kolkata" });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}
