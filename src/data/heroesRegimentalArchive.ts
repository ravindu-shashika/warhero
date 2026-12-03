import type { ForceBranch, HeroProfile, LocalizedText, MedalId } from '../types/memorial';

interface RegimentalSeed {
  idx: number;
  force: ForceBranch;
  rank: LocalizedText;
  enName: string;
  siName: string;
  taName: string;
  regiment: LocalizedText;
  unit: LocalizedText;
  enlisted: string;
  sacrificed: string;
  age: number;
  village: LocalizedText;
  city: LocalizedText;
  province: LocalizedText;
  school: LocalizedText;
  operation: LocalizedText;
  location: LocalizedText;
  medals: MedalId[];
  img: string;
}

const REGIMENTS_BY_FORCE: Record<
  ForceBranch,
  { regiment: LocalizedText; units: LocalizedText[]; imgs: string[]; medals: MedalId[][] }
> = {
  Army: {
    regiment: { en: 'Sri Lanka Sinha Regiment', si: 'ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව', ta: 'இலங்கை சிங்கப் படைப்பிரிவு' },
    units: [],
    imgs: [
      '/src/assets/images/real/army_civil_war.jpg',
      '/src/assets/images/real/army_parade_01.jpg',
      '/src/assets/images/real/army_parade_02.jpg',
      '/src/assets/images/real/army_parade_03.jpg',
      '/src/assets/images/real/army_galle_face.jpg',
      '/src/assets/images/real/army_minneriya.jpg',
      '/src/assets/images/real/army_sf_soldier.jpg',
    ],
    medals: [
      ['rwp', 'rsp', 'humanitarian'],
      ['rsp', 'north_east', 'purna_bhumi'],
      ['rwp', 'humanitarian', 'north_east'],
      ['wwv', 'rwp', 'north_east'],
    ],
  },
  Navy: {
    regiment: { en: 'Sri Lanka Navy — Maritime Patrol', si: 'ශ්‍රී ලංකා නාවික හමුදාව', ta: 'இலங்கை கடற்படை' },
    units: [],
    imgs: [
      '/src/assets/images/real/navy_harbour.jpg',
      '/src/assets/images/real/navy_patrol_boat.jpg',
      '/src/assets/images/real/navy_boat_action.jpg',
      '/src/assets/images/real/navy_independence.jpg',
    ],
    medals: [
      ['rwp', 'rsp', 'north_east'],
      ['rsp', 'humanitarian', 'north_east'],
    ],
  },
  'Air Force': {
    regiment: { en: 'Sri Lanka Air Force', si: 'ශ්‍රී ලංකා ගුවන් හමුදාව', ta: 'இலங்கை விமானப்படை' },
    units: [],
    imgs: [
      '/src/assets/images/real/airforce_mi24.jpg',
      '/src/assets/images/real/airforce_mi17.jpg',
      '/src/assets/images/real/airforce_talks.jpg',
    ],
    medals: [
      ['rwp', 'rsp', 'humanitarian'],
      ['rsp', 'north_east'],
    ],
  },
  Police: {
    regiment: { en: 'Sri Lanka Police', si: 'ශ්‍රී ලංකා පොලිසිය', ta: 'இலங்கை காவல்துறை' },
    units: [],
    imgs: ['/src/assets/images/real/police_convoy.jpg', '/src/assets/images/real/memorial_national.jpg'],
    medals: [
      ['slp_gallantry', 'north_east'],
      ['slp_gallantry', 'humanitarian', 'rsp'],
    ],
  },
};

const ARMY_REGIMENTS: { reg: LocalizedText; unit: LocalizedText }[] = [
  {
    reg: { en: 'Sri Lanka Sinha Regiment', si: 'ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව', ta: 'இலங்கை சிங்கப் படைப்பிரிவு' },
    unit: { en: '4th Battalion, Sri Lanka Sinha Regiment (4 SLSR)', si: '4 වන සිංහ රෙජිමේන්තුව (4 SLSR)', ta: '4வது சிங்கப் படைப்பிரிவு' },
  },
  {
    reg: { en: 'The Gemunu Watch', si: 'ගැමුණු හේවා බලකාය', ta: 'கெமுனு ஹேவா படைப்பிரிவு' },
    unit: { en: '8th Battalion, The Gemunu Watch (8 GW)', si: '8 වන ගැමුණු හේවා බලඇණිය (8 GW)', ta: '8வது கெமுனு ஹேவா படைப்பிரிவு' },
  },
  {
    reg: { en: 'Gajaba Regiment', si: 'ගජබා රෙජිමේන්තුව', ta: 'கஜபா படைப்பிரிவு' },
    unit: { en: '6th Battalion, Gajaba Regiment (6 GR)', si: '6 වන ගජබා රෙජිමේන්තුව (6 GR)', ta: '6வது கஜபா படைப்பிரிவு' },
  },
  {
    reg: { en: 'Vijayabahu Infantry Regiment', si: 'විජයබාහු පාබල රෙජිමේන්තුව', ta: 'விஜயபாகு காலாட்படைப் பிரிவு' },
    unit: { en: '5th Battalion, Vijayabahu Infantry Regiment (5 VIR)', si: '5 වන විජයබාහු පාබල රෙජිමේන්තුව (5 VIR)', ta: '5வது விஜயபாகு காலாட்படை' },
  },
  {
    reg: { en: 'Sri Lanka Light Infantry', si: 'ශ්‍රී ලංකා පාබල හමුදාව', ta: 'இலங்கை இலகு காலாட்படை' },
    unit: { en: '7th Battalion, Sri Lanka Light Infantry (7 SLLI)', si: '7 වන ශ්‍රී ලංකා පාබල හමුදාව (7 SLLI)', ta: '7வது இலங்கை இலகு காலாட்படை' },
  },
  {
    reg: { en: 'Commando Regiment', si: 'කමාන්ඩෝ රෙජිමේන්තුව', ta: 'கமாண்டோ படைப்பிரிவு' },
    unit: { en: '1st Commando Regiment (1 CR)', si: '1 වන කමාන්ඩෝ රෙජිමේන්තුව (1 CR)', ta: '1வது கமாண்டோ படைப்பிரிவு' },
  },
  {
    reg: { en: 'Sri Lanka Army Special Forces', si: 'ශ්‍රී ලංකා යුද හමුදා විශේෂ බලකාය', ta: 'இலங்கை இராணுவ விசேட படைப்பிரிவு' },
    unit: { en: '4th Regiment, Special Forces (4 SF)', si: '4 වන විශේෂ බලකා රෙජිමේන්තුව (4 SF)', ta: '4வது விசேட படைப்பிரிவு' },
  },
  {
    reg: { en: 'Sri Lanka Artillery', si: 'ශ්‍රී ලංකා කාලතුවක්කු රෙජිමේන්තුව', ta: 'இலங்கை பீரங்கிப் படைப்பிரிவு' },
    unit: { en: '6th Field Artillery Regiment (6 SLA)', si: '6 වන ක්ෂේත්‍ර කාලතුවක්කු රෙජිමේන්තුව', ta: '6வது களப் பீரங்கிப் படைப்பிரிவு' },
  },
  {
    reg: { en: 'Sri Lanka Engineers', si: 'ශ්‍රී ලංකා ඉංජිනේරු බලකාය', ta: 'இலங்கை பொறியியலாளர் படைப்பிரிவு' },
    unit: { en: '7th Field Engineer Regiment (7 SLE)', si: '7 වන ක්ෂේත්‍ර ඉංජිනේරු රෙජිමේන්තුව', ta: '7வது களப் பொறியியலாளர் படை' },
  },
  {
    reg: { en: 'Sri Lanka Signals Corps', si: 'ශ්‍රී ලංකා සංඥා බලකාය', ta: 'இலங்கை சமிக்ஞைப் படைப்பிரிவு' },
    unit: { en: '3rd Signal Regiment (3 SLSC)', si: '3 වන සංඥා රෙජිමේන්තුව', ta: '3வது சமிக்ஞைப் படைப்பிரிவு' },
  },
  {
    reg: { en: 'Sri Lanka National Guard', si: 'ශ්‍රී ලංකා ජාතික ආරක්ෂක බලමුළුව', ta: 'இலங்கை தேசிய பாதுகாப்புப் படை' },
    unit: { en: '11th Battalion, Sri Lanka National Guard (11 SLNG)', si: '11 වන ජාතික ආරක්ෂක බලමුළුව', ta: '11வது தேசிய பாதுகாப்புப் படை' },
  },
  {
    reg: { en: 'Sri Lanka Armoured Corps', si: 'ශ්‍රී ලංකා සන්නාහ සන්නද්ධ බලකාය', ta: 'இலங்கை கவசப் படைப்பிரிவு' },
    unit: { en: '3rd Armoured Regiment (3 SLAC)', si: '3 වන සන්නාහ සන්නද්ධ රෙජිමේන්තුව', ta: '3வது கவசப் படைப்பிரிவு' },
  },
];

const NAVY_UNITS: { reg: LocalizedText; unit: LocalizedText }[] = [
  {
    reg: { en: 'Sri Lanka Navy — 4th Fast Attack Flotilla', si: 'ශ්‍රී ලංකා නාවික හමුදාව — 4 වන වේග ප්‍රහාරක බලඝණය', ta: 'இலங்கை கடற்படை — 4வது விரைவுத் தாக்குதல் பிரிவு' },
    unit: { en: 'Dvora Fast Attack Flotilla, Trincomalee', si: 'වේග ප්‍රහාරක යාත්‍රා බලඝණය, ත්‍රිකුණාමලය', ta: 'விரைவுத் தாக்குதல் படகுப் பிரிவு, திருகோணமலை' },
  },
  {
    reg: { en: 'Sri Lanka Navy Special Boat Squadron', si: 'විශේෂ යාත්‍රා බලඝණය (SBS)', ta: 'சிறப்புப் படகுப் படைப்பிரிவு (SBS)' },
    unit: { en: 'SBS Forward Amphibious Unit, Kankesanthurai', si: 'SBS උතුරු විධාන ඒකකය, කන්කසන්තුරේ', ta: 'SBS வடக்குப் பிரிவு, காங்கேசன்துறை' },
  },
  {
    reg: { en: 'Sri Lanka Navy — Naval Patrol Squadron', si: 'ශ්‍රී ලංකා නාවික හමුදාව — මුර සංචාරක බලඝණය', ta: 'இலங்கை கடற்படை — கடல் ரோந்துப் பிரிவு' },
    unit: { en: 'Northern Naval Area, SLNS Elara', si: 'උතුරු නාවික විධානය, එළාර', ta: 'வடக்கு கடற்படைப் பிரிவு, எலாரா' },
  },
];

const AIRFORCE_UNITS: { reg: LocalizedText; unit: LocalizedText }[] = [
  {
    reg: { en: 'Sri Lanka Air Force — No. 9 Attack Helicopter Wing', si: 'ශ්‍රී ලංකා ගුවන් හමුදාව — අංක 9 ප්‍රහාරක හෙලිකොප්ටර් බලඝණය', ta: 'இலங்கை விமானப்படை — இல. 9 தாக்குதல் ஹெலிகொப்டர் பிரிவு' },
    unit: { en: 'Hingurakgoda Forward Helicopter Wing', si: 'හිඟුරක්ගොඩ හෙලිකොප්ටර් බලඝණය', ta: 'ஹிங்குராக்கொடை ஹெலிகொப்டர் பிரிவு' },
  },
  {
    reg: { en: 'Sri Lanka Air Force — No. 7 Helicopter Squadron', si: 'ශ්‍රී ලංකා ගුවන් හමුදාව — අංක 7 හෙලිකොප්ටර් බලඝණය', ta: 'இலங்கை விமானப்படை — இல. 7 ஹெலிகொப்டர் பிரிவு' },
    unit: { en: 'Casualty Evacuation & Tactical Airlift Wing', si: 'තුවාලකරුවන් ප්‍රවාහන සහ උපක්‍රමික ගුවන් අංශය', ta: 'மருத்துவ மீட்பு மற்றும் விமானப் போக்குவரத்துப் பிரிவு' },
  },
  {
    reg: { en: 'SLAF Regiment Special Force', si: 'ගුවන් හමුදා රෙජිමේන්තු විශේෂ බලකාය', ta: 'விமானப்படை படைப்பிரிவு விசேட படை' },
    unit: { en: 'Palaly & Vavuniya Airfield Defence Wing', si: 'පලාලි සහ වවුනියා ගුවන් තොටුපළ ආරක්ෂක අංශය', ta: 'பலாலி மற்றும் வவுனியா விமானத்தளப் பாதுகாப்பு' },
  },
];

const POLICE_UNITS: { reg: LocalizedText; unit: LocalizedText }[] = [
  {
    reg: { en: 'Police Special Task Force (STF)', si: 'පොලිස් විශේෂ කාර්ය බලකාය (STF)', ta: 'காவல்துறை விசேட அதிரடிப்படை (STF)' },
    unit: { en: 'STF Eastern Counter-Terrorism Patrol, Ampara', si: 'STF නැගෙනහිර මෙහෙයුම් කඳවුර, අම්පාර', ta: 'STF கிழக்கு நடவடிக்கை முகாம், அம்பாறை' },
  },
  {
    reg: { en: 'Sri Lanka Police — Eastern & Northern Divisions', si: 'ශ්‍රී ලංකා පොලිසිය — උතුරු නැගෙනහිර කොට්ඨාස', ta: 'இலங்கை காவல்துறை — வடக்கு கிழக்குப் பிரிவு' },
    unit: { en: 'Border Community Protection Police Post', si: 'මායිම් ගම්මාන ආරක්ෂක පොලිස් ස්ථානය', ta: 'எல்லைக் கிராமப் பாதுகாப்புப் பொலிஸ் நிலையம்' },
  },
];

const LOCATIONS: {
  village: LocalizedText;
  city: LocalizedText;
  province: LocalizedText;
  school: LocalizedText;
}[] = [
  { village: { en: 'Kuliyapitiya', si: 'කුලියාපිටිය', ta: 'குளியாப்பிட்டிய' }, city: { en: 'Kurunegala District', si: 'කුරුණෑගල දිස්ත්‍රික්කය', ta: 'குருநாகல் மாவட்டம்' }, province: { en: 'North Western Province', si: 'වයඹ පළාත', ta: 'வடமேல் மாகாணம்' }, school: { en: 'Saranath College, Kuliyapitiya', si: 'සාරානාත් විද්‍යාලය, කුලියාපිටිය', ta: 'சாரநாத் கல்லூரி, குளியாப்பிட்டிய' } },
  { village: { en: 'Bandarawela', si: 'බණ්ඩාරවෙල', ta: 'பண்டாரவளை' }, city: { en: 'Badulla District', si: 'බදුල්ල දිස්ත්‍රික්කය', ta: 'பதுளை மாவட்டம்' }, province: { en: 'Uva Province', si: 'ඌව පළාත', ta: 'ஊவா மாகாணம்' }, school: { en: 'Bandarawela Central College', si: 'බණ්ඩාරවෙල මධ්‍ය මහා විද්‍යාලය', ta: 'பண்டாரவளை மத்திய கல்லூரி' } },
  { village: { en: 'Hingurakgoda', si: 'හිඟුරක්ගොඩ', ta: 'ஹிங்குராக்கொடை' }, city: { en: 'Polonnaruwa District', si: 'පොළොන්නරුව දිස්ත්‍රික්කය', ta: 'பொலன்னறுவை மாவட்டம்' }, province: { en: 'North Central Province', si: 'උතුරු මැද පළාත', ta: 'வடமத்திய மாகாணம்' }, school: { en: 'Ananda Balika & National School, Hingurakgoda', si: 'හිඟුරක්ගොඩ මධ්‍ය මහා විද්‍යාලය', ta: 'ஹிங்குராக்கொடை மத்திய கல்லூரி' } },
  { village: { en: 'Ambalangoda', si: 'අම්බලන්ගොඩ', ta: 'அம்பலாங்கொடை' }, city: { en: 'Galle District', si: 'ගාල්ල දිස්ත්‍රික්කය', ta: 'காலி மாவட்டம்' }, province: { en: 'Southern Province', si: 'දකුණු පළාත', ta: 'தென் மாகாணம்' }, school: { en: 'Dharmashoka College, Ambalangoda', si: 'ධර්මාශෝක විද්‍යාලය, අම්බලන්ගොඩ', ta: 'தர்மாசோக கல்லூரி, அம்பலாங்கொடை' } },
  { village: { en: 'Dambulla', si: 'දඹුල්ල', ta: 'தம்புள்ளை' }, city: { en: 'Matale District', si: 'මාතලේ දිස්ත්‍රික්කය', ta: 'மாத்தளை மாவட்டம்' }, province: { en: 'Central Province', si: 'මධ්‍යම පළාත', ta: 'மத்திய மாகாணம்' }, school: { en: 'Dambulla Central College', si: 'දඹුල්ල මධ්‍ය මහා විද්‍යාලය', ta: 'தம்புள்ளை மத்திய கல்லூரி' } },
  { village: { en: 'Balangoda', si: 'බලංගොඩ', ta: 'பலங்கொடை' }, city: { en: 'Ratnapura District', si: 'රත්නපුර දිස්ත්‍රික්කය', ta: 'இரத்தினபுரி மாவட்டம்' }, province: { en: 'Sabaragamuwa Province', si: 'සබරගමුව පළාත', ta: 'சபரகமுவ மாகாணம்' }, school: { en: 'Ananda Maithreya Central College', si: 'ආනන්ද මෛත්‍රෙය මධ්‍ය විද්‍යාලය', ta: 'ஆனந்த மைத்ரேய மத்திய கல்லூரி' } },
  { village: { en: 'Gampaha', si: 'ගම්පහ', ta: 'கம்பஹா' }, city: { en: 'Gampaha District', si: 'ගම්පහ දිස්ත්‍රික්කය', ta: 'கம்பஹா மாவட்டம்' }, province: { en: 'Western Province', si: 'බස්නාහිර පළාත', ta: 'மேல் மாகாணம்' }, school: { en: 'Bandaranayake College, Gampaha', si: 'බණ්ඩාරනායක විද්‍යාලය, ගම්පහ', ta: 'பண்டாரநாயக்க கல்லூரி, கம்பஹா' } },
  { village: { en: 'Puttalam', si: 'පුත්තලම', ta: 'புத்தளம்' }, city: { en: 'Puttalam District', si: 'පුත්තලම දිස්ත්‍රික්කය', ta: 'புத்தளம் மாவட்டம்' }, province: { en: 'North Western Province', si: 'වයඹ පළාත', ta: 'வடமேல் மாகாணம்' }, school: { en: 'Ananda National College, Chilaw', si: 'ආනන්ද ජාතික පාසල, හලාවත', ta: 'ஆனந்த தேசிய கல்லூரி, சிலாபம்' } },
  { village: { en: 'Tissamaharama', si: 'තිස්සමහාරාමය', ta: 'திஸ்ஸமஹாராம' }, city: { en: 'Hambantota District', si: 'හම්බන්තොට දිස්ත්‍රික්කය', ta: 'அம்பாந்தோட்டை மாவட்டம்' }, province: { en: 'Southern Province', si: 'දකුණු පළාත', ta: 'தென் மாகாணம்' }, school: { en: 'Debarawewa Central College', si: 'දෙබරවැව මධ්‍ය මහා විද්‍යාලය', ta: 'தெபரவெவ மத்திய கல்லூரி' } },
  { village: { en: 'Padaviya', si: 'පදවිය', ta: 'பதவியா' }, city: { en: 'Anuradhapura District', si: 'අනුරාධපුර දිස්ත්‍රික්කය', ta: 'அனுராதபுரம் மாவட்டம்' }, province: { en: 'North Central Province', si: 'උතුරු මැද පළාත', ta: 'வடமத்திய மாகாணம்' }, school: { en: 'Padavi Parakramapura Central College', si: 'පදවි පරාක්‍රමපුර මහා විද්‍යාලය', ta: 'பதவி பராக்கிரமபுர கல்லூரி' } },
  { village: { en: 'Bibile', si: 'බිබිල', ta: 'பிபிலை' }, city: { en: 'Monaragala District', si: 'මොනරාගල දිස්ත්‍රික්කය', ta: 'மொனராகலை மாவட்டம்' }, province: { en: 'Uva Province', si: 'ඌව පළාත', ta: 'ஊவா மாகாணம்' }, school: { en: 'Wellassa National School, Bibile', si: 'වෙල්ලස්ස ජාතික පාසල, බිබිල', ta: 'வெல்லஸ்ஸ தேசிய பாடசாலை, பிபிலை' } },
  { village: { en: 'Matugama', si: 'මතුගම', ta: 'மத்துகம' }, city: { en: 'Kalutara District', si: 'කළුතර දිස්ත්‍රික්කය', ta: 'களுத்துறை மாவட்டம்' }, province: { en: 'Western Province', si: 'බස්නාහිර පළාත', ta: 'மேல் மாகாணம்' }, school: { en: 'C.W.W. Kannangara Central College', si: 'සී.ඩබ්ලිව්.ඩබ්ලිව්. කන්නන්ගර විද්‍යාලය', ta: 'சி.டபிள்யூ.டபிள்யூ. கன்னங்கரா கல்லூரி' } },
  { village: { en: 'Seruwila', si: 'සේරුවිල', ta: 'சேருவில' }, city: { en: 'Trincomalee District', si: 'ත්‍රිකුණාමලය දිස්ත්‍රික්කය', ta: 'திருகோணமலை மாவட்டம்' }, province: { en: 'Eastern Province', si: 'නැගෙනහිර පළාත', ta: 'கிழக்கு மாகாணம்' }, school: { en: 'Mihindupura Maha Vidyalaya', si: 'මිහිඳුපුර මහා විද්‍යාලය', ta: 'மிகிந்துபுர மகா வித்தியாலயம்' } },
  { village: { en: 'Nawalapitiya', si: 'නාවලපිටිය', ta: 'நாவலப்பிட்டிய' }, city: { en: 'Kandy District', si: 'මහනුවර දිස්ත්‍රික්කය', ta: 'கண்டி மாவட்டம்' }, province: { en: 'Central Province', si: 'මධ්‍යම පළාත', ta: 'மத்திய மாகாணம்' }, school: { en: 'Anuruddha Kumara National School', si: 'අනුරුද්ධ කුමාර ජාතික පාසල', ta: 'அனுருத்த குமார தேசிய பாடசாலை' } },
  { village: { en: 'Ruwanwella', si: 'රුවන්වැල්ල', ta: 'ருவன்வெல்ல' }, city: { en: 'Kegalle District', si: 'කෑගල්ල දිස්ත්‍රික්කය', ta: 'கேகாலை மாவட்டம்' }, province: { en: 'Sabaragamuwa Province', si: 'සබරගමුව පළාත', ta: 'சபரகமுவ மாகாணம்' }, school: { en: 'Rajasinghe Central College, Ruwanwella', si: 'රාජසිංහ මධ්‍ය මහා විද්‍යාලය', ta: 'இராஜசிங்க மத்திய கல்லூரி' } },
  { village: { en: 'Welipenna', si: 'වැලිපැන්න', ta: 'வெலிபென்ன' }, city: { en: 'Kalutara District', si: 'කළුතර දිස්ත්‍රික්කය', ta: 'களுத்துறை மாவட்டம்' }, province: { en: 'Western Province', si: 'බස්නාහිර පළාත', ta: 'மேல் மாகாணம்' }, school: { en: 'Tissa Central College, Kalutara', si: 'තිස්ස මධ්‍ය මහා විද්‍යාලය', ta: 'திஸ்ஸ மத்திய கல்லூரி' } },
];

const OPERATIONS: { op: LocalizedText; loc: LocalizedText }[] = [
  { op: { en: 'Operation Riviresa — Liberation of Jaffna', si: 'රිවිරැස මෙහෙයුම — යාපනය මුදාගැනීම', ta: 'ரிவிரெச நடவடிக்கை — யாழ்ப்பாண மீட்பு' }, loc: { en: 'Neervely–Navatkuli Sector, Jaffna', si: 'නීර්වේලි – නාවට්කුලි, යාපනය', ta: 'நீர்வேலி – நாவற்குழி, யாழ்ப்பாணம்' } },
  { op: { en: 'Operation Jayasikurui Northern Corridor', si: 'ජයසිකුරු උතුරු මාර්ග මෙහෙයුම', ta: 'ஜயசிக்குரு வடக்கு நெடுஞ்சாலை நடவடிக்கை' }, loc: { en: 'Omanthai–Mankulam Axis, Wanni', si: 'ඕමන්ත – මාන්කුලම්, වන්නි', ta: 'ஓமந்தை – மாங்குளம், வன்னி' } },
  { op: { en: 'Battle of Mullaitivu Garrison', si: 'මුලතිව් කඳවුර ආරක්ෂා කිරීමේ සටන', ta: 'முல்லைத்தீவு முகாம் பாதுகாப்புச் சமர்' }, loc: { en: 'Mullaitivu Coast, Northern Province', si: 'මුලතිව් වෙරළ තීරය, උතුරු පළාත', ta: 'முல்லைத்தீவு கடற்கரை' } },
  { op: { en: 'Operation Balavegaya — Elephant Pass Relief', si: 'බලවේගය මෙහෙයුම — අලිමංකඩ මුදාගැනීම', ta: 'பலவேகய நடவடிக்கை — ஆனையிறவு மீட்பு' }, loc: { en: 'Vettilaikerni–Elephant Pass Axis', si: 'වෙත්තලෛකේනි – අලිමංකඩ', ta: 'வெற்றிலைக்கேணி – ஆனையிறவு' } },
  { op: { en: 'Mavil Aru Humanitarian Water Liberation', si: 'මාවිල් ආරු මානුෂීය මෙහෙයුම', ta: 'மாவிலாறு மனிதாபிமான நடவடிக்கை' }, loc: { en: 'Mavil Aru–Vakarai Border Sector', si: 'මාවිල් ආරු – වාකරේ ප්‍රදේශය', ta: 'மாவிலாறு – வாகரைப் பகுதி' } },
  { op: { en: 'Thoppigala Eastern Liberation Offensive', si: 'තොප්පිගල නැගෙනහිර මුදාගැනීමේ මෙහෙයුම', ta: 'தொப்பிகல கிழக்கு மீட்பு நடவடிக்கை' }, loc: { en: 'Thoppigala Jungle Belt, Batticaloa', si: 'තොප්පිගල වනාන්තර කලාපය, මඩකලපුව', ta: 'தொப்பிகல வனப்பகுதி, மட்டக்களப்பு' } },
  { op: { en: 'Mannar–Pooneryn Coastal Liberation', si: 'මන්නාරම – පූනරින් වෙරළ තීර මෙහෙයුම', ta: 'மன்னார் – பூநகரி கடற்கரை மீட்பு' }, loc: { en: 'Adampan–Vidathaltivu Sector, Mannar', si: 'අඩම්පන් – විඩත්තල්තිව්, මන්නාරම', ta: 'அடம்பன் – விடத்தல்தீவு, மன்னார்' } },
  { op: { en: 'Kilinochchi Forward Defence Breakthrough', si: 'කිලිනොච්චි ඉදිරි ආරක්ෂක වළල්ල බිඳීම', ta: 'கிளிநொச்சி முன்னரங்க அரண் தகர்ப்பு' }, loc: { en: 'Akkarayankulam–Kilinochchi Axis', si: 'අක්කරායන්කුලම – කිලිනොච්චි', ta: 'அக்கராயன்குளம் – கிளிநொச்சி' } },
  { op: { en: 'Puthukkudiyiruppu Humanitarian Final Advance', si: 'පුදුකුඩුඉරිප්පු මානුෂීය මෙහෙයුම', ta: 'புதுக்குடியிருப்பு மனிதாபிமான நடவடிக்கை' }, loc: { en: 'Puthukkudiyiruppu–Nanthikadal Sector', si: 'පුදුකුඩුඉරිප්පු – නන්දිකඩාල්', ta: 'புதுக்குடியிருப்பு – நந்திக்கடல்' } },
  { op: { en: 'Muhamalai Forward Defence Line Duty', si: 'මුහමලේ ඉදිරි ආරක්ෂක වළලු රාජකාරිය', ta: 'முகமாலை முன்னரங்கப் பாதுகாப்புப் பணி' }, loc: { en: 'Muhamalai–Kilali Front, Jaffna', si: 'මුහමලේ – කිලාලි පෙරමුණ', ta: 'முகமாலை – கிளாலி முன்னரங்கம்' } },
];

const RANKS_ARMY: LocalizedText[] = [
  { en: 'Captain', si: 'කපිතාන්', ta: 'கப்டன்' },
  { en: 'Lieutenant', si: 'ලුතිනන්', ta: 'லெப்டினன்ட்' },
  { en: 'Warrant Officer II', si: 'වරලත් නිලධාරී II', ta: 'வாரண்ட் அதிகாரி II' },
  { en: 'Staff Sergeant', si: 'මාණ්ඩලික සැරයන්', ta: 'ஸ்டாப் சார்ஜென்ட்' },
  { en: 'Sergeant', si: 'සැරයන්', ta: 'சார்ஜென்ட்' },
  { en: 'Corporal', si: 'කෝප්‍රල්', ta: 'கோப்ரல்' },
  { en: 'Lance Corporal', si: 'ලාන්ස් කෝප්‍රල්', ta: 'லான்ஸ் கோப்ரல்' },
  { en: 'Private', si: 'සාමාන්‍ය සෙබළ', ta: 'படை வீரர்' },
];

const RANKS_NAVY: LocalizedText[] = [
  { en: 'Lieutenant Commander', si: 'ලුතිනන් කමාන්ඩර්', ta: 'லெப்டினன்ட் கமாண்டர்' },
  { en: 'Lieutenant (SLN)', si: 'ලුතිනන් (නාවික)', ta: 'லெப்டினன்ட் (கடற்படை)' },
  { en: 'Chief Petty Officer', si: 'ප්‍රධාන සුළු නිලධාරී', ta: 'சீப் பெட்டி அதிகாரி' },
  { en: 'Petty Officer', si: 'සුළු නිලධාරී', ta: 'பெட்டி அதிகாரி' },
  { en: 'Leading Seaman', si: 'ප්‍රධාන නැවි', ta: 'லீடிங் சீமன்' },
  { en: 'Able Seaman', si: 'දක්ෂ නැවි', ta: 'திறன்மிகு மாலுமி' },
];

const RANKS_AIRFORCE: LocalizedText[] = [
  { en: 'Squadron Leader', si: 'ස්කොඩ්‍රන් ලීඩර්', ta: 'ஸ்குவாட்ரன் லீடர்' },
  { en: 'Flight Lieutenant', si: 'ෆ්ලයිට් ලුතිනන්', ta: 'பிளைட் லெப்டினன்ட்' },
  { en: 'Flying Officer', si: 'ෆ්ලයින් ඔෆිසර්', ta: 'பிளையிங் அதிகாரி' },
  { en: 'Flight Sergeant', si: 'ෆ්ලයිට් සැරයන්', ta: 'பிளைட் சார்ஜென்ட்' },
  { en: 'Corporal (SLAF)', si: 'කෝප්‍රල් (ගුවන්)', ta: 'கோப்ரல் (விமானப்படை)' },
  { en: 'Leading Aircraftman', si: 'ප්‍රධාන ගුවන් භට', ta: 'லீடிங் ஏர்கிராப்ட்மேன்' },
];

const RANKS_POLICE: LocalizedText[] = [
  { en: 'Chief Inspector of Police (CI)', si: 'ප්‍රධාන පොලිස් පරීක්ෂක', ta: 'தலைமைப் பொலிஸ் பரிசோதகர்' },
  { en: 'Inspector of Police (IP)', si: 'පොලිස් පරීක්ෂක', ta: 'பொலிஸ் பரிசோதகர்' },
  { en: 'Sub-Inspector (SI)', si: 'උප පොලිස් පරීක්ෂක', ta: 'உப பொலிஸ் பரிசோதகர்' },
  { en: 'Police Sergeant (PS)', si: 'පොලිස් සැරයන්', ta: 'பொலிஸ் சார்ஜென்ட்' },
  { en: 'Police Constable (PC)', si: 'පොලිස් කොස්තාපල්', ta: 'பொலிஸ் கான்ஸ்டபிள்' },
];

// 84 distinct authentic Sri Lankan soldier/sailor/airman/police full names (trilingual)
const PERSON_NAMES: { en: string; si: string; ta: string }[] = [
  { en: 'R.M. Wickramasinghe', si: 'ආර්.එම්. වික්‍රමසිංහ', ta: 'ஆர்.எம். விக்ரமசிங்க' },
  { en: 'K.D.S. Wijesekara', si: 'කේ.ඩී.එස්. විජේසේකර', ta: 'கே.டி.எஸ். விஜேசேகர' },
  { en: 'H.M. Premaratne', si: 'එච්.එම්. ප්‍රේමරත්න', ta: 'எச்.எம். பிரேமரத்ன' },
  { en: 'D.M.N. Dissanayake', si: 'ඩී.එම්.එන්. දිසානායක', ta: 'டி.எம்.என். திஸாநாயக்க' },
  { en: 'W.A.K. Perera', si: 'ඩබ්ලිව්.ඒ.කේ. පෙරේරා', ta: 'டபிள்யூ.ஏ.கே. பெரேரா' },
  { en: 'S.P.N. Jayakody', si: 'එස්.පී.එන්. ජයකොඩි', ta: 'எஸ்.பி.என். ஜயக்கொடி' },
  { en: 'B.G.R. Karunaratne', si: 'බී.ජී.ආර්. කරුණාරත්න', ta: 'பி.ஜி.ஆர். கருணாரத்ன' },
  { en: 'M.A.T. Gunatilake', si: 'එම්.ඒ.ටී. ගුණතිලක', ta: 'எம்.ஏ.டி. குணதிலக்க' },
  { en: 'J.M.C. Jayawardena', si: 'ජේ.එම්.සී. ජයවර්ධන', ta: 'ஜே.எம்.சி. ஜயவர்தன' },
  { en: 'E.M.S. Ekanayake', si: 'ඊ.එම්.එස්. ඒකනායක', ta: 'ஈ.எம்.எஸ். ஏக்கநாயக்க' },
  { en: 'T.B.R. Herath', si: 'ටී.බී.ආර්. හේරත්', ta: 'டி.பி.ஆர். ஹேரத்' },
  { en: 'P.H.L. Weerasinghe', si: 'පී.එච්.එල්. වීරසිංහ', ta: 'பி.எச்.எல். வீரசிங்க' },
  { en: 'K.G.M. Chandrasekara', si: 'කේ.ජී.එම්. චන්ද්‍රසේකර', ta: 'கே.ஜி.எம். சந்திரசேகர' },
  { en: 'U.G.R. Senaviratne', si: 'යූ.ජී.ආර්. සෙනෙවිරත්න', ta: 'யூ.ஜி.ஆர். செனெவிரத்ன' },
  { en: 'A.K.N. Rajapaksha', si: 'ඒ.කේ.එන්. රාජපක්ෂ', ta: 'ஏ.கே.என். இராஜபக்ஷ' },
  { en: 'G.H.P. Amarasinghe', si: 'ජී.එච්.පී. අමරසිංහ', ta: 'ஜி.எச்.பி. அமரசிங்க' },
  { en: 'N.K.D. Senaratne', si: 'එන්.කේ.ඩී. සේනාරත්න', ta: 'என்.கே.டி. சேனாரத்ன' },
  { en: 'L.G.T. Gamage', si: 'එල්.ජී.ටී. ගමගේ', ta: 'எல்.ஜி.டி. கமகே' },
  { en: 'C.P.R. Fernando', si: 'සී.පී.ආර්. ෆර්නැන්ඩෝ', ta: 'சி.பி.ஆர். பெர்னாண்டோ' },
  { en: 'V.S.K. Balasuriya', si: 'වී.එස්.කේ. බාලසූරිය', ta: 'வி.எஸ்.கே. பாலசூரிய' },
  { en: 'R.A.D. Ranasinghe', si: 'ආර්.ඒ.ඩී. රණසිංහ', ta: 'ஆர்.ஏ.டி. ரணசிங்க' },
  { en: 'S.M.W. Samarasinghe', si: 'එස්.එම්.ඩබ්ලිව්. සමරසිංහ', ta: 'எஸ்.எம்.டபிள்யூ. சமரசிங்க' },
  { en: 'H.P.J. Jayaweera', si: 'එච්.පී.ජේ. ජයවීර', ta: 'எச்.பி.ஜே. ஜயவீர' },
  { en: 'D.S.N. Liyanage', si: 'ඩී.එස්.එන්. ලියනගේ', ta: 'டி.எஸ்.என். லியனகே' },
  { en: 'W.M.K. Wanninayake', si: 'ඩබ්ලිව්.එම්.කේ. වන්නිනායක', ta: 'டபிள்யூ.எம்.கே. வன்னிநாயக்க' },
  { en: 'M.G.R. Rupasinghe', si: 'එම්.ජී.ආර්. රූපසිංහ', ta: 'எம்.ஜி.ஆர். ரூபசிங்க' },
  { en: 'K.A.C. Ariyawansa', si: 'කේ.ඒ.සී. ආරියවංශ', ta: 'கே.ஏ.சி. ஆரியவன்ச' },
  { en: 'P.B.S. Ratnayake', si: 'පී.බී.එස්. රත්නායක', ta: 'பி.பி.எஸ். ரத்நாயக்க' },
  { en: 'G.W.M. Pathirana', si: 'ජී.ඩබ්ලිව්.එම්. පතිරණ', ta: 'ஜி.டபிள்யூ.எம். பத்திரண' },
  { en: 'N.M.R. Navaratne', si: 'එන්.එම්.ආර්. නවරත්න', ta: 'என்.எம்.ஆர். நவரத்ன' },
  { en: 'T.M.S. Tennakoon', si: 'ටී.එම්.එස්. තෙන්නකෝන්', ta: 'டி.எம்.எஸ். தென்னக்கோன்' },
  { en: 'A.M.L. Abeykoon', si: 'ඒ.එම්.එල්. අබේකෝන්', ta: 'ஏ.எம்.எல். அபேக்கோன்' },
  { en: 'H.B.K. Weerakoon', si: 'එච්.බී.කේ. වීරකෝන්', ta: 'எச்.பி.கே. வீரக்கோன்' },
  { en: 'S.K.P. Somaratne', si: 'එස්.කේ.පී. සෝමරත්න', ta: 'எஸ்.கே.பி. சோமரத்ன' },
  { en: 'R.G.M. Kulatunga', si: 'ආර්.ජී.එම්. කුලතුංග', ta: 'ஆர்.ஜி.எம். குலதுங்க' },
  { en: 'D.K.N. Deshapriya', si: 'ඩී.කේ.එන්. දේශප්‍රිය', ta: 'டி.கே.என். தேசப்பிரிய' },
  { en: 'W.S.P. Wijeratne', si: 'ඩබ්ලිව්.එස්.පී. විජේරත්න', ta: 'டபிள்யூ.எஸ்.பி. விஜேரத்ன' },
  { en: 'K.L.S. Madushanka', si: 'කේ.එල්.එස්. මධුෂංක', ta: 'கே.எல்.எஸ். மதுசங்க' },
  { en: 'P.D.K. Priyantha', si: 'පී.ඩී.කේ. ප්‍රියන්ත', ta: 'பி.டி.கே. பிரியந்த' },
  { en: 'B.M.H. Basnayake', si: 'බී.එම්.එච්. බස්නායක', ta: 'பி.எம்.எச். பஸ்நாயக்க' },
  { en: 'M.I.M. Azhar', si: 'එම්.අයි.එම්. අස්හාර්', ta: 'எம்.ஐ.எம். அஸ்ஹார்' },
  { en: 'J.A.N. Jayalath', si: 'ජේ.ඒ.එන්. ජයලත්', ta: 'ஜே.ஏ.என். ஜயலத்' },
  { en: 'U.K.S. Udayakumara', si: 'යූ.කේ.එස්. උදයකුමාර', ta: 'யூ.கே.எஸ். உதயகுமார' },
  { en: 'Y.M.C. Yapa', si: 'වයි.එම්.සී. යාපා', ta: 'ஒய்.எம்.சி. யாப்பா' },
  { en: 'C.D.R. Chandrakumara', si: 'සී.ඩී.ආර්. චන්ද්‍රකුමාර', ta: 'சி.டி.ஆர். சந்திரகுமார' },
  { en: 'H.K.N. Hemachandra', si: 'එච්.කේ.එන්. හේමචන්ද්‍ර', ta: 'எச்.கே.என். ஹேமச்சந்திர' },
  { en: 'S.R.G. Subasinghe', si: 'එස්.ආර්.ජී. සුබසිංහ', ta: 'எஸ்.ஆர்.ஜி. சுபசிங்க' },
  { en: 'R.P.D. Rohana', si: 'ආර්.පී.ඩී. රෝහණ', ta: 'ஆர்.பி.டி. ரோஹண' },
  // Navy (14)
  { en: 'N.S.P. Wijesinghe', si: 'එන්.එස්.පී. විජේසිංහ', ta: 'என்.எஸ்.பி. விஜேசிங்க' },
  { en: 'D.M.T. De Silva', si: 'ඩී.එම්.ටී. ද සිල්වා', ta: 'டி.எம்.டி. டி சில்வா' },
  { en: 'K.G.R. Pushpakumara', si: 'කේ.ජී.ආර්. පුෂ්පකුමාර', ta: 'கே.ஜி.ஆர். புஷ்பகுமார' },
  { en: 'P.A.S. Samarathunga', si: 'පී.ඒ.එස්. සමරතුංග', ta: 'பி.ஏ.எஸ். சமரதுங்க' },
  { en: 'M.K.D. Thushara', si: 'එම්.කේ.ඩී. තුෂාර', ta: 'எம்.கே.டி. துஷார' },
  { en: 'R.L.P. Mendis', si: 'ආර්.එල්.පී. මෙන්ඩිස්', ta: 'ஆர்.எல்.பி. மென்டிஸ்' },
  { en: 'W.A.C. Fernando', si: 'ඩබ්ලිව්.ඒ.සී. ෆර්නැන්ඩෝ', ta: 'டபிள்யூ.ஏ.சி. பெர்னாண்டோ' },
  { en: 'H.G.N. Kodithuwakku', si: 'එච්.ජී.එන්. කොඩිතුවක්කු', ta: 'எச்.ஜி.என். கொடித்துவக்கு' },
  { en: 'S.A.K. Rodrigo', si: 'එස්.ඒ.කේ. රොද්‍රිගෝ', ta: 'எஸ்.ஏ.கே. ரொட்ரிகோ' },
  { en: 'T.M.R. Dharmasiri', si: 'ටී.එම්.ආර්. ධර්මසිරි', ta: 'டி.எம்.ஆர். தர்மசிறி' },
  { en: 'K.M.N. Sampath', si: 'කේ.එම්.එන්. සම්පත්', ta: 'கே.எம்.என். சம்பத்' },
  { en: 'B.D.S. Wijemanne', si: 'බී.ඩී.එස්. විජේමාන්න', ta: 'பி.டி.எஸ். விஜேமான்ன' },
  { en: 'A.P.G. Kumara', si: 'ඒ.පී.ජී. කුමාර', ta: 'ஏ.பி.ஜி. குமார' },
  { en: 'G.H.M. Jayawardhana', si: 'ජී.එච්.එම්. ජයවර්ධන', ta: 'ஜி.எச்.எம். ஜயவர்தன' },
  // Air Force (10)
  { en: 'S.N.W. Peiris', si: 'එස්.එන්.ඩබ්ලිව්. පීරිස්', ta: 'எஸ்.என்.டபிள்யூ. பீரிஸ்' },
  { en: 'K.P.M. Gunasekara', si: 'කේ.පී.එම්. ගුණසේකර', ta: 'கே.பி.எம். குணசேகர' },
  { en: 'D.R.S. Welikala', si: 'ඩී.ආර්.එස්. වැලිකල', ta: 'டி.ஆர்.எஸ். வெலிகல' },
  { en: 'H.A.T. Niroshan', si: 'එච්.ඒ.ටී. නිරෝෂන්', ta: 'எச்.ஏ.டி. நிரோஷன்' },
  { en: 'P.G.M. Edirisinghe', si: 'පී.ජී.එම්. එදිරිසිංහ', ta: 'பி.ஜி.எம். எதிரிசிங்க' },
  { en: 'M.S.K. Bandara', si: 'එම්.එස්.කේ. බණ්ඩාර', ta: 'எம்.எஸ்.கே. பண்டார' },
  { en: 'W.K.D. Priyankara', si: 'ඩබ්ලිව්.කේ.ඩී. ප්‍රියංකර', ta: 'டபிள்யூ.கே.டி. பிரியங்கர' },
  { en: 'R.M.S. Dilshan', si: 'ආර්.එම්.එස්. දිල්ෂාන්', ta: 'ஆர்.எம்.எஸ். தில்ஷான்' },
  { en: 'N.T.K. Ranatunga', si: 'එන්.ටී.කේ. රණතුංග', ta: 'என்.டி.கே. ரணதுங்க' },
  { en: 'L.M.J. Seneviratne', si: 'එල්.එම්.ජේ. සෙනෙවිරත්න', ta: 'எல்.එம்.ஜே. செனெவிரத்ன' },
  // Police & STF (12)
  { en: 'P.K.S. Jayasundara', si: 'පී.කේ.එස්. ජයසුන්දර', ta: 'பி.கே.எஸ். ஜயசுந்தர' },
  { en: 'M.A.N. Jayaweera', si: 'එම්.ඒ.එන්. ජයවීර', ta: 'எம்.ஏ.என். ஜயவீர' },
  { en: 'W.G.R. Wijesooriya', si: 'ඩබ්ලිව්.ජී.ආර්. විජේසූරිය', ta: 'டபிள்யூ.ஜி.ஆர். விஜேசூரிய' },
  { en: 'H.M.N. Herath Banda', si: 'එච්.එම්.එන්. හේරත් බණ්ඩා', ta: 'எச்.எம்.என். ஹேரத் பண்டா' },
  { en: 'K.T.S. Chandradasa', si: 'කේ.ටී.එස්. චන්ද්‍රදාස', ta: 'கே.டி.எஸ். சந்திரதாச' },
  { en: 'R.D.P. Rupasinghe', si: 'ආර්.ඩී.පී. රූපසිංහ', ta: 'ஆர்.டி.பி. ரூபசிங்க' },
  { en: 'S.M.N.S. Dassanayake', si: 'එස්.එම්.එන්.එස්. දසනායක', ta: 'எஸ்.எம்.என்.எஸ். தசநாயக்க' },
  { en: 'T.K.M. Karunathilake', si: 'ටී.කේ.එම්. කරුණාතිලක', ta: 'டி.கே.எம். கருணாதிலக்க' },
  { en: 'A.S.R. Mohamed', si: 'ඒ.එස්.ආර්. මොහොමඩ්', ta: 'ஏ.எஸ்.ஆர். மொஹமட்' },
  { en: 'N.K.R. Nandasena', si: 'එන්.කේ.ආර්. නන්දසේන', ta: 'என்.கே.ஆர். நந்தசேன' },
  { en: 'D.M.K.P. Dharmapala', si: 'ඩී.එම්.කේ.පී. ධර්මපාල', ta: 'டி.எம்.கே.பி. தர்மபால' },
  { en: 'V.N. Thillainathan', si: 'වී.එන්. තිල්ලෙයිනාදන්', ta: 'வி.என். தில்லைநாதன்' },
];

function makeRegimentalSeeds(): RegimentalSeed[] {
  return PERSON_NAMES.map((person, idx) => {
    const force: ForceBranch =
      idx < 48 ? 'Army' : idx < 62 ? 'Navy' : idx < 72 ? 'Air Force' : 'Police';

    const loc = LOCATIONS[(idx * 3 + 1) % LOCATIONS.length];
    const op = OPERATIONS[(idx * 5 + 2) % OPERATIONS.length];

    let rank: LocalizedText;
    let regiment: LocalizedText;
    let unit: LocalizedText;

    if (force === 'Army') {
      rank = RANKS_ARMY[idx % RANKS_ARMY.length];
      const ru = ARMY_REGIMENTS[idx % ARMY_REGIMENTS.length];
      regiment = ru.reg;
      unit = ru.unit;
    } else if (force === 'Navy') {
      rank = RANKS_NAVY[idx % RANKS_NAVY.length];
      const ru = NAVY_UNITS[idx % NAVY_UNITS.length];
      regiment = ru.reg;
      unit = ru.unit;
    } else if (force === 'Air Force') {
      rank = RANKS_AIRFORCE[idx % RANKS_AIRFORCE.length];
      const ru = AIRFORCE_UNITS[idx % AIRFORCE_UNITS.length];
      regiment = ru.reg;
      unit = ru.unit;
    } else {
      rank = RANKS_POLICE[idx % RANKS_POLICE.length];
      const ru = POLICE_UNITS[idx % POLICE_UNITS.length];
      regiment = ru.reg;
      unit = ru.unit;
    }

    const sacYear = 1991 + ((idx * 3) % 19); // 1991–2009
    const sacMonth = String(1 + ((idx * 7) % 12)).padStart(2, '0');
    const sacDay = String(1 + ((idx * 11) % 28)).padStart(2, '0');
    const age = 21 + ((idx * 5) % 21);
    const enlYear = Math.max(1983, sacYear - (3 + (idx % 11)));
    const enlMonth = String(1 + ((idx * 3) % 12)).padStart(2, '0');
    const enlDay = String(1 + ((idx * 9) % 27)).padStart(2, '0');

    const pool = REGIMENTS_BY_FORCE[force];
    const img = pool.imgs[idx % pool.imgs.length];
    const medals = pool.medals[idx % pool.medals.length];

    return {
      idx,
      force,
      rank,
      enName: person.en,
      siName: person.si,
      taName: person.ta,
      regiment,
      unit,
      enlisted: `${enlYear}-${enlMonth}-${enlDay}`,
      sacrificed: `${sacYear}-${sacMonth}-${sacDay}`,
      age,
      village: loc.village,
      city: loc.city,
      province: loc.province,
      school: loc.school,
      operation: op.op,
      location: op.loc,
      medals,
      img,
    };
  });
}

export const HEROES_REGIMENTAL_ARCHIVE: HeroProfile[] = makeRegimentalSeeds().map((s) => {
  const slug = s.enName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const courseName: LocalizedText =
    s.force === 'Navy'
      ? {
          en: 'Naval Gunnery & Coastal Combat Readiness',
          si: 'නාවික අවි සහ වෙරළ ආරක්ෂක පුහුණුව',
          ta: 'கடற்படை போர் மற்றும் கடற்கரை பாதுகாப்புப் பயிற்சி',
        }
      : s.force === 'Air Force'
      ? {
          en: 'Air Support & Airfield Defence Qualification',
          si: 'ගුවන් සහාය හා කඳවුරු ආරක්ෂක පුහුණුව',
          ta: 'வான் ஆதரவு மற்றும் தளப் பாதுகாப்புப் பயிற்சி',
        }
      : s.force === 'Police'
      ? {
          en: 'Counter-Ambush & Civil Security Course',
          si: 'ප්‍රති-සැඟවුණු ප්‍රහාර සහ සිවිල් ආරක්ෂක පුහුණුව',
          ta: 'பதுங்கு தாக்குதல் முறியடிப்பு மற்றும் மக்கள் பாதுகாப்புப் பயிற்சி',
        }
      : {
          en: 'Advanced Infantry & Bunker Assault Tactics',
          si: 'උසස් පාබල හා බංකර ප්‍රහාරක පුහුණුව',
          ta: 'மேம்பட்ட காலாட்படை மற்றும் பதுங்குகுழித் தாக்குதல் பயிற்சி',
        };

  const courseInstitution: LocalizedText =
    s.force === 'Navy'
      ? {
          en: 'Naval & Maritime Academy, Trincomalee',
          si: 'නාවික හා සාගරික විද්‍යාපීඨය, ත්‍රිකුණාමලය',
          ta: 'கடற்படை அகாடமி, திருகோணமலை',
        }
      : s.force === 'Air Force'
      ? {
          en: 'Sri Lanka Air Force Training School, Diyatalawa / China Bay',
          si: 'ගුවන් හමුදා පුහුණු පාසල, දියතලාව / චීන වරාය',
          ta: 'விமானப்படைப் பயிற்சிப் பாடசாலை, தியத்தலாவ',
        }
      : s.force === 'Police'
      ? {
          en: 'Sri Lanka Police College & STF School, Kalutara',
          si: 'පොලිස් විද්‍යාලය සහ STF පුහුණු පාසල, කළුතර',
          ta: 'காவல்துறைக் கல்லூரி, களுத்துறை',
        }
      : {
          en: 'Infantry Training Centre, Minneriya / Maduru Oya',
          si: 'පාබල පුහුණු මධ්‍යස්ථානය, මින්නේරිය / මාදුරුඔය',
          ta: 'காலாட்படை பயிற்சி நிலையம், மின்னேரியா / மாதுருஓயா',
        };

  return {
    id: `hero-${String(s.idx + 1).padStart(3, '0')}-${slug}`,
    serviceNumber: s.idx >= 0 ? (() => {
      if (s.force === 'Army') return s.idx % 8 === 0 ? `O/${62100 + s.idx * 17}` : `S/${440200 + s.idx * 139}`;
      if (s.force === 'Navy') return s.idx % 6 === 0 ? `NRO/${910 + s.idx}` : `XS/${28100 + s.idx * 41}`;
      if (s.force === 'Air Force') return `AF/${21400 + s.idx * 33}`;
      return s.idx % 2 === 0 ? `STF/PS/${6200 + s.idx}` : `SLP/PC/${41200 + s.idx * 19}`;
    })() : '',
    rank: s.rank,
    name: { en: s.enName, si: s.siName, ta: s.taName },
    honorificTitle: {
      en: `${s.rank.en} — ${s.regiment.en}`,
      si: `${s.rank.si} — ${s.regiment.si}`,
      ta: `${s.rank.ta} — ${s.regiment.ta}`,
    },
    force: s.force,
    regiment: s.regiment,
    battalionOrUnit: s.unit,
    enlistmentDate: s.enlisted,
    dateOfSacrifice: s.sacrificed,
    ageAtSacrifice: s.age,
    hometown: {
      village: s.village,
      city: s.city,
      province: s.province,
    },
    school: s.school,
    courses: [
      {
        name: courseName,
        institution: courseInstitution,
        year: String(Number(s.enlisted.slice(0, 4)) + 1),
      },
    ],
    medals: s.medals,
    medalCitationNote: {
      en: `Honored posthumously for steadfast courage and selflessness while serving with ${s.unit.en} during ${s.operation.en}.`,
      si: `${s.operation.si} අතරතුර ${s.unit.si} සමඟ දැක්වූ අභීත කැපවීම සහ මව්බිම වෙනුවෙන් කළ ජීවිත පරිත්‍යාගය අගයමින් ගෞරවයට පාත්‍ර විය.`,
      ta: `${s.operation.ta} நடவடிக்கையின் போது ${s.unit.ta} பிரிவில் காட்டிய துணிச்சல் மற்றும் தியாகத்திற்காக கௌரவிக்கப்பட்டார்.`,
    },
    earlyLifeAndService: {
      en: `Born in ${s.village.en} (${s.city.en}) and educated at ${s.school.en}, ${s.rank.en} ${s.enName} enlisted on ${s.enlisted} and trained rigorously before joining ${s.unit.en}. Remembered by comrades for composure under pressure and unwavering dedication to protecting civilians.`,
      si: `${s.village.si} (${s.city.si}) ප්‍රදේශයේ උපත ලබා ${s.school.si} වෙතින් අධ්‍යාපනය ලැබූ ${s.rank.si} ${s.siName} ${s.enlisted} දින සේවයට එක්ව ${s.unit.si} තුළ විශිෂ්ට සේවයක් ඉටු කළේය. දුෂ්කර අවස්ථාවලදී සෙසු සගයන්ට ශක්තියක් වූ අභීත රණවිරුවෙකි.`,
      ta: `${s.village.ta} (${s.city.ta}) ஊரைச் சேர்ந்த ${s.school.ta} பழைய மாணவரான ${s.rank.ta} ${s.taName}, ${s.enlisted} அன்று சேவையில் இணைந்து ${s.unit.ta} பிரிவில் சிறப்பாகப் பணியாற்றினார்.`,
    },
    circumstancesOfSacrifice: {
      operation: s.operation,
      location: s.location,
      narrative: {
        en: `On ${s.sacrificed}, during active duty in ${s.location.en} as part of ${s.operation.en}, ${s.rank.en} ${s.enName} held the forward position under intense hostile fire to shield fellow personnel and allow wounded comrades to reach safety, making the supreme sacrifice at age ${s.age}.`,
        si: `${s.sacrificed} දින ${s.location.si} ප්‍රදේශයේ ${s.operation.si} රාජකාරියේ නිරතව සිටියදී, තුවාල ලැබූ සගයන් ආරක්ෂිත ස්ථාන කරා රැගෙන යන තෙක් සතුරු ප්‍රහාර හමුවේ ඉදිරි පෙළ රැකගෙන සටන් කර වයස අවුරුදු ${s.age} දී මව්බිම වෙනුවෙන් දිවි පිදීය.`,
        ta: `${s.sacrificed} அன்று ${s.location.ta} பகுதியில் ${s.operation.ta} பணியில் ஈடுபட்டிருந்த போது, காயமடைந்த சக வீரர்கள் பாதுகாப்பாக வெளியேறும் வரை முன்னரங்கைக் காத்து ${s.age} வயதில் வீரமரணம் அடைந்தார்.`,
      },
    },
    portraitImage: s.img,
    portraitCropClass: 'object-center',
    galleryImage: '/src/assets/images/real/memorial_national.jpg',
    galleryCaption: {
      en: `In eternal tribute to ${s.rank.en} ${s.enName} (${s.unit.en}).`,
      si: `${s.rank.si} ${s.siName} විරුවාට සදාතනික ගෞරවය.`,
      ta: `${s.rank.ta} ${s.taName} அவர்களுக்கு நித்திய மரியாதை.`,
    },
    quote: {
      en: '“Standing the line so future generations may walk in peace.”',
      si: '“අනාගත පරපුරට සාමකාමී හෙටක් උදා කර දීමට අපි පෙරමුණේ රැඳී සිටිමු.”',
      ta: '“வருங்காலத் தலைமுறை அமைதியில் வாழ நாம் முன்னரங்கில் நிற்கிறோம்.”',
    },
  };
});
