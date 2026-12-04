export const contact = {
  phone: '918 84 123',
  phoneHref: 'tel:+4791884123',
  mainLine: '91 88 41 23',
  email: 'kjelsberg@norva24.no',
  invoiceEmail: 'faktura.kjelsberg@norva24.no',
  address: 'Åsvegen 164',
  postal: '7224 Melhus',
  orgnr: '925 704 458',
  company: 'Kjelsberg Transport AS',
  department: 'Norva24 Kjelsberg Transport avd Melhus',
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  text: string;
  image: string;
  icon: string;
};

export const categories: Category[] = [
  {
    slug: 'tommetjenester',
    name: 'Tømmetjenester',
    short: 'Sandfang, septik, fett- og oljeutskillere',
    text: 'Vi har utstyr og maskiner for de fleste oppdrag, og tømmer alt fra sandfang og farlig avfall til septiktanker.',
    image: 'tommetjenester',
    icon: 'tank',
  },
  {
    slug: 'spyletjenester',
    name: 'Spyletjenester',
    short: 'Høytrykkspyling og tette avløp',
    text: 'Vi tilbyr høytrykkspyling for de fleste flater, alt fra innvendig til utvendig rengjøring, til spyling av tette rør og avløp.',
    image: 'spyletjenester',
    icon: 'spray',
  },
  {
    slug: 'havbruk',
    name: 'Havbruk',
    short: 'Spesialtjenester for oppdrettsanlegg',
    text: 'Norva24 tilbyr et omfattende spekter av spesialtjenester for oppdrettsanlegg, tilpasset de spesifikke behovene i havbrukssektoren.',
    image: 'havbruk',
    icon: 'wave',
  },
  {
    slug: 'rortjenester',
    name: 'Rørtjenester',
    short: 'Rørinspeksjon og feilsøking',
    text: 'Sliter du med vond lukt, eller stadig tette rør? Gamle rør har begrenset levetid. Vi finner årsaken til problemene, og hjelper deg å fikse det.',
    image: 'rortjenester',
    icon: 'pipe',
  },
  {
    slug: 'farlig-avfall',
    name: 'Farlig avfall',
    short: 'Tankrens og forurensede masser',
    text: 'Regelmessig og profesjonell rensing av tanken er viktig for kvaliteten på drivstoffet, vi renser slik at både sikkerhet og miljø ivaretas.',
    image: 'farlig-avfall',
    icon: 'hazard',
  },
  {
    slug: 'industritjenester',
    name: 'Industritjenester',
    short: 'Feiing, rengjøring og støvbinding',
    text: 'Norva24 har lang erfaring med å levere tjenester til industrien, og vi har fleksible løsninger tilpasset de fleste bedrifter – store som små.',
    image: 'nyhet-feiing',
    icon: 'factory',
  },
];

export type Service = { name: string; category: string; icon: string; note: string };

export const services: Service[] = [
  { name: 'Åpning av tette rør og avløp', category: 'spyletjenester', icon: 'pipe', note: 'Spyling som får det til å renne igjen' },
  { name: 'Ekstremvær og oversvømmelse', category: 'spyletjenester', icon: 'rain', note: 'Rask hjelp når vannet tar over' },
  { name: 'Rørinspeksjon', category: 'rortjenester', icon: 'camera', note: 'Vi finner årsaken – med kamera' },
  { name: 'Tømming av septik', category: 'tommetjenester', icon: 'tank', note: 'For hytte, hus og næring' },
  { name: 'Tømming av sandfang', category: 'tommetjenester', icon: 'grate', note: 'Holder overvannet i gang' },
  { name: 'Tømming av fettutskiller', category: 'tommetjenester', icon: 'drop', note: 'For restauranter og storkjøkken' },
  { name: 'Tømming av oljeutskiller', category: 'tommetjenester', icon: 'oil', note: 'For verksted, vaskehall og industri' },
  { name: 'Tømming av tørre og våte masser', category: 'tommetjenester', icon: 'truck', note: 'Vakuumgraving og sug' },
  { name: 'Håndtering av forurensede masser', category: 'farlig-avfall', icon: 'hazard', note: 'Trygt for folk og miljø' },
  { name: 'Feiing og utendørs rengjøring', category: 'industritjenester', icon: 'broom', note: 'Veier, tunneler og gater' },
  { name: 'Dustex støvbinding', category: 'industritjenester', icon: 'dust', note: 'Mindre støv på grusvei og plass' },
];

export const team = [
  { name: 'Svein Idar Kjelsberg', role: 'Daglig leder', phone: '+47 474 65 007', email: 'svein.idar.kjelsberg@norva24.no', img: 'svein', group: 'ledelse' },
  { name: 'Viktor Juhasz', role: 'Driftssjef', phone: '+47 482 02 827', email: 'viktor.juhasz@norva24.no', img: 'viktor', group: 'ledelse' },
  { name: 'Robert Iversen Raphaug', role: 'Salgsansvarlig', phone: '+47 934 84 318', email: 'robert.raphaug@norva24.no', img: 'robert', group: 'salg' },
  { name: 'Trond Kåre Hanger', role: 'Driftsleder Tømmetjenester og rørinspeksjon', phone: '+47 918 84 123', email: 'trond.hanger@norva24.no', img: 'trond', group: 'drift' },
  { name: 'Tone Lise Følling', role: 'Driftsleder veivedlikehold/Fakturering', phone: '+47 918 84 123', email: 'tone.lise.folling@norva24.no', img: 'tone', group: 'drift' },
  { name: 'Ingebrigt Kolås', role: 'Driftskoordinator', phone: '+47 459 73 286', email: 'ingebrigt.kolaas@norva24.no', img: 'ingebrigt', group: 'drift' },
  { name: 'Pål Erik Schanche', role: 'Salg og drift avd Fosen', phone: '+47 474 96 735', email: 'paal.schanche@norva24.no', img: 'pal', group: 'salg' },
  { name: 'Trine Hagensen Kjelsberg', role: 'KHMS Leder', phone: '+47 404 31 797', email: 'trine.kjelsberg@norva24.no', img: 'trine', group: 'ledelse' },
  { name: 'Are Vikan', role: 'Driftsleder Verksted', phone: '+47 480 39 652', email: 'are.vikan@norva24.no', img: 'are', group: 'drift' },
];

export const news = [
  { title: '«ÅPEN DAG» Norva24 Kjelsberg Transport avd Fosen', text: 'Ved vår avdeling på Brekstad inviterer vi til en uformell og innholdsrik dag hvor vi …', img: 'nyhet-apen-dag', href: 'https://norva24.no/apen-dag-norva24-kjelsberg-transport-avd-fosen/', tag: 'Fosen' },
  { title: 'Åpen jobbsøknad er alltid velkommen!', text: 'Er du lokal, har du praktiske hender og liker å få ting gjort? Hos oss i Norva24 …', img: 'nyhet-jobb', href: 'https://norva24.no/apen-jobbsoknad-er-alltid-velkommen-2/', tag: 'Jobb' },
  { title: 'Kaster du dette i avløpet, kan du få ubehagelige overraskelser', text: 'Er du blant dem som er litt ukritisk til hva du heller i vasken eller kaster …', img: 'nyhet-avlop', href: 'https://norva24.no/kaster-avlopet-fa-ubehagelige-overraskelser/', tag: 'Tips' },
  { title: 'Spesialist på feiing og rengjøring utendørs', text: 'Veier, tunneler, gater og utendørs arealer holdes rene for å sikre et helsemessig godt miljø. Norva24 …', img: 'nyhet-feiing', href: 'https://norva24.no/kjelsberg-transport-spesialist-feiing/', tag: 'Tjenester' },
];

export const departments = [
  'Aqua Rørservice og Rørfornying', 'Norva24 Birkeland', 'Norva24 Flagstad', 'Norva24 Gravco', 'Norva24 Grenland',
  'Norva24 Kjelsberg', 'Norva24 Miljøservice avd. Stryn', 'Norva24 Miljøservice avd. Møre', 'Norva24 Multi Marine',
  'Norva24 Ringerike', 'Norva24 Drammen', 'Norva24 Vestfold', 'Norva24 Sørmiljø', 'Norva24 Øst', 'Norva24 Østfold Høytrykk',
];

export const inquiryTypes = ['Drenering', 'Gravetjenester', 'Havbruk', 'Rørfornying', 'Rørinspeksjon', 'Spyling av tette avløp', 'Tømming av septiktank', 'Leak Detector', 'Andre tjenester'];
