import type { HeroProfile } from '../types/memorial';
import { HEROES_EXTENDED } from './heroesExtended';
import { HEROES_POLICE } from './heroesPolice';
import { HEROES_HISTORICAL } from './heroesHistorical';
import { HEROES_REGIMENTAL_ARCHIVE } from './heroesRegimentalArchive';

export const HEROES: HeroProfile[] = [
  {
    id: 'gamini-kularatne',
    serviceNumber: 'S/513142',
    rank: {
      en: 'Corporal',
      si: 'කෝප්‍රල්',
      ta: 'கோப்ரல்',
    },
    name: {
      en: 'Gamini Kularatne',
      si: 'ගාමිණී කුලරත්න',
      ta: 'காமினி குலரத்ன',
    },
    honorificTitle: {
      en: 'Hasalaka Gamini — First Recipient of the Parama Weera Vibhushanaya',
      si: 'හසලක ගාමිණී — පරම වීර විභූෂණ ප්‍රථම සම්මානලාභී',
      ta: 'ஹசலக்க காமினி — பரம வீர விபூஷணத்தின் முதல் விருதாளர்',
    },
    force: 'Army',
    regiment: {
      en: 'Sri Lanka Sinha Regiment',
      si: 'ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව',
      ta: 'இலங்கை சிங்கப் படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '6th Battalion, Sri Lanka Sinha Regiment (6 SLSR)',
      si: '6 වන බලඇණිය, ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව',
      ta: '6வது பட்டாலியன், இலங்கை சிங்கப் படைப்பிரிவு',
    },
    enlistmentDate: '1987-06-24',
    dateOfSacrifice: '1991-07-14',
    ageAtSacrifice: 24,
    hometown: {
      village: {
        en: 'Hasalaka',
        si: 'හසලක',
        ta: 'ஹசலக்க',
      },
      city: {
        en: 'Mahiyanganaya / Kandy District',
        si: 'මහියංගණය / මහනුවර දිස්ත්‍රික්කය',
        ta: 'மஹியங்கனை / கண்டி மாவட்டம்',
      },
      province: {
        en: 'Central Province',
        si: 'මධ්‍යම පළාත',
        ta: 'மத்திய மாகாணம்',
      },
    },
    school: {
      en: 'Ranasinghe Premadasa National School, Hasalaka',
      si: 'හසලක රණසිංහ ප්‍රේමදාස ජාතික පාසල',
      ta: 'ரணசிங்க பிரேமதாச தேசிய பாடசாலை, ஹசலக்க',
    },
    courses: [
      {
        name: {
          en: 'Basic Infantry Recruit Training Course',
          si: 'මූලික පාබල ආධුනික පුහුණු පාඨමාලාව',
          ta: 'அடிப்படை காலாட்படை பயிற்சி நெறி',
        },
        institution: {
          en: 'Army Training School, Diyatalawa',
          si: 'යුද හමුදා පුහුණු පාසල, දියතලාව',
          ta: 'இராணுவப் பயிற்சிப் பாடசாலை, தியத்தலாவ',
        },
        year: '1987',
      },
      {
        name: {
          en: 'Jungle Warfare & Counter-Insurgency Course',
          si: 'වනගත සටන් සහ ප්‍රති-ත්‍රස්ත පුහුණු පාඨමාලාව',
          ta: 'வனப்போர் மற்றும் கிளர்ச்சி எதிர்ப்பு பயிற்சி',
        },
        institution: {
          en: 'Infantry Training Centre, Maduru Oya',
          si: 'පාබල පුහුණු මධ්‍යස්ථානය, මාදුරුඔය',
          ta: 'காலாட்படை பயிற்சி நிலையம், மாதுருஓயா',
        },
        year: '1988',
      },
      {
        name: {
          en: 'Assault Pioneer & Anti-Armour Tactics',
          si: 'ප්‍රහාරක පුරෝගාමී සහ සන්නාහ නාශක උපක්‍රම පාඨමාලාව',
          ta: 'முன்னரங்கத் தாக்குதல் மற்றும் கவச எதிர்ப்பு பயிற்சி',
        },
        institution: {
          en: 'Sri Lanka Sinha Regiment Regimental Centre, Ambepussa',
          si: 'ශ්‍රී ලංකා සිංහ රෙජිමේන්තු මධ්‍යස්ථානය, අඹේපුස්ස',
          ta: 'சிங்கப் படைப்பிரிவு தலைமையகம், அம்பேபுஸ்ஸ',
        },
        year: '1989',
      },
    ],
    medals: ['pwv', 'north_east', 'purna_bhumi'],
    medalCitationNote: {
      en: 'Posthumously awarded the Parama Weera Vibhushanaya (PWV) on 10 October 1991—the very first recipient in Sri Lankan history—for sacrificing his life to halt an armored explosive vehicle breaching Elephant Pass Camp.',
      si: 'අලිමංකඩ කඳවුර ආරක්ෂා කරමින් පුපුරණ ද්‍රව්‍ය පිරවූ සන්නාහ සන්නද්ධ බුල්ඩෝසරය නතර කිරීම සඳහා දිවි පිදූ වීරත්වය වෙනුවෙන් 1991 ඔක්තෝබර් 10 දින ශ්‍රී ලංකාවේ ප්‍රථම පරම වීර විභූෂණ පදක්කමෙන් පිදුම් ලැබීය.',
      ta: 'ஆனையிறவு முகாமைக் காப்பாற்ற வெடிபொருள் நிரப்பப்பட்ட கவச வாகனத்தைத் தடுத்து நிறுத்தி உயிர் நீத்தமைக்காக 1991 அக்டோபர் 10 அன்று இலங்கையின் முதல் பரம வீர விபூஷணப் பதக்கம் வழங்கப்பட்டது.',
    },
    earlyLifeAndService: {
      en: 'Born into a humble farming family in Hasalaka, Gamini Kularatne completed his schooling at Hasalaka National School before joining the Sri Lanka Army in June 1987. Known among fellow soldiers of the 6th Battalion, Sri Lanka Sinha Regiment for quiet composure and readiness to volunteer for forward duties, he served extensively across the Northern theatre prior to the 1991 siege of Elephant Pass.',
      si: 'හසලක ගොවි පවුලක උපත ලද ගාමිණී කුලරත්න, හසලක ජාතික පාසලෙන් අධ්‍යාපනය ලැබීමෙන් පසු 1987 ජූනි මස ශ්‍රී ලංකා යුද හමුදාවට එක් විය. 6 වන සිංහ රෙජිමේන්තුවේ සෙබළුන් අතර නිහඬ එහෙත් අතිශය ධෛර්යසම්පන්න සෙබළෙකු ලෙස ප්‍රකට වූ ඔහු, 1991 අලිමංකඩ සටනට පෙර උතුරු ක්‍රියාන්විත රැසක සේවය කළේය.',
      ta: 'ஹசலக்க விவசாயக் குடும்பத்தில் பிறந்த காமினி குலரத்ன, ஹசலக்க தேசிய பாடசாலையில் கல்வி பயின்ற பின்னர் 1987 ஜூன் மாதம் இலங்கை இராணுவத்தில் இணைந்தார். 6வது சிங்கப் படைப்பிரிவு வீரர்களிடையே அமைதியான ஆனால் அச்சமற்ற வீரராக அறியப்பட்ட இவர், வடக்கு நடவடிக்கைகளில் சிறப்பாகப் பணியாற்றினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Defence of Elephant Pass Garrison',
        si: 'අලිමංකඩ යුද හමුදා කඳවුර ආරක්ෂා කිරීමේ සටන',
        ta: 'ஆனையிறவு இராணுவ முகாம் பாதுகாப்புச் சமர்',
      },
      location: {
        en: 'Elephant Pass (Alimankada), Northern Province',
        si: 'අලිමංකඩ, උතුරු පළාත',
        ta: 'ஆனையிறவு, வட மாகாணம்',
      },
      narrative: {
        en: 'During the fierce night assault of 14 July 1991, an improvised armored bulldozer packed with high explosives surged toward the main defensive perimeter of the besieged Elephant Pass camp, threatening hundreds of defenders. With heavy fire sweeping the perimeter and conventional rounds failing to pierce its armor, Corporal Gamini Kularatne sprinted across open ground clutching two hand grenades, climbed onto the moving bulldozer, and dropped the grenades inside the cabin—detonating the vehicle away from the inner bunker line and saving the garrison.',
        si: '1991 ජූලි 14 වන දින රාත්‍රියේ අලිමංකඩ කඳවුර වටලා එල්ල වූ දරුණු ප්‍රහාරය අතරතුර, පුපුරණ ද්‍රව්‍ය ටොන් ගණනක් පිරවූ සන්නාහ සන්නද්ධ බුල්ඩෝසරයක් කඳවුරේ ප්‍රධාන ආරක්ෂක වළල්ල බිඳගෙන ඇතුළු වීමට උත්සාහ කළේය. සාමාන්‍ය වෙඩි ප්‍රහාරවලින් එය නතර කළ නොහැකි වූ මොහොතේ, සිය සගයන් සිය ගණනකගේ ජීවිත බේරා ගැනීමේ අධිෂ්ඨානයෙන් අත්බෝම්බ දෙකක් රැගෙන සතුරු වෙඩි වරුසා මැද දිවගිය කෝප්‍රල් ගාමිණී කුලරත්න, ධාවනය වෙමින් තිබූ බුල්ඩෝසරය මතට නැග කැබිනය තුළට බෝම්බ හෙළා එය පුපුරුවා හැරීමට සමත් විය.',
        ta: '1991 ஜூலை 14 இரவு ஆனையிறவு முகாம் மீதான கடுமையான தாக்குதலின் போது, வெடிபொருட்கள் நிரப்பப்பட்ட கவச புல்டோசர் ஒன்று முகாமின் பிரதான பாதுகாப்பு அரணை நோக்கி விரைந்தது. துப்பாக்கிச் சூட்டால் அதனைத் தடுக்க முடியாத நிலையில், சக வீரர்களின் உயிரைக் காக்க கோப்ரல் காமினி குலரத்ன இரண்டு கைக்குண்டுகளுடன் கவச வாகனத்தின் மீது ஏறி உள்ளே குண்டுகளை வீசி அதனைத் தடுத்து நிறுத்தித் தன் உயிரைத் தியாகம் செய்தார்.',
      },
    },
    portraitImage: '/src/assets/images/real/hero_hasalaka_statue.jpg',
    portraitCropClass: 'object-[50%_20%]',
    galleryImage: '/src/assets/images/real/hero_hasalaka_memorial.jpg',
    galleryCaption: {
      en: 'In tribute to the defenders of Elephant Pass and the Sri Lanka Sinha Regiment.',
      si: 'අලිමංකඩ කඳවුර රැකගත් සිංහ රෙජිමේන්තු රණවිරුවන් සිහිපත් කිරීම.',
      ta: 'ஆனையிறவு முகாமைக் காத்த சிங்கப் படைப்பிரிவு வீரர்களின் நினைவாக.',
    },
    quote: {
      en: 'One soldier’s split-second decision stood between hundreds of comrades and annihilation.',
      si: 'එක් සෙබළෙකුගේ ක්ෂණික වීරත්වය සිය ගණනක් සගයන්ගේ ජීවිත රැක දුන්නේය.',
      ta: 'ஒரு வீரரின் கணநேரத் துணிச்சல் நூற்றுக்கணக்கான சக வீரர்களின் உயிரைக் காத்தது.',
    },
  },
  {
    id: 'wd-jayathilake',
    serviceNumber: 'O/66418',
    rank: {
      en: 'Captain',
      si: 'කපිතාන්',
      ta: 'கப்டன்',
    },
    name: {
      en: 'W.D. Jayathilake',
      si: 'ඩබ්ලිව්. ඩී. ජයතිලක',
      ta: 'டபிள்யூ. டி. ஜயதிலக்க',
    },
    honorificTitle: {
      en: 'Recipient of the Parama Weera Vibhushanaya (PWV) — Hero of 5th Gemunu Watch at Iranamadu',
      si: 'පරම වීර විභූෂණ (PWV) සම්මානලාභී — ඉරණමඩු සටනේ අභීත නායකයා',
      ta: 'பரம வீர விபூஷணம் (PWV) விருதாளர் — இரணைமடு சமரின் துணிச்சல்மிகு தளபதி',
    },
    force: 'Army',
    regiment: {
      en: 'The Gemunu Watch',
      si: 'ගැමුණු හේවා බලකාය',
      ta: 'கெமுனு ஹேவா படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '5th Battalion, The Gemunu Watch (5 GW)',
      si: '5 වන බලඇණිය, ගැමුණු හේවා බලකාය',
      ta: '5வது பட்டாலியன், கெமுனு ஹேவா படைப்பிரிவு',
    },
    enlistmentDate: '2004-05-11',
    dateOfSacrifice: '2009-04-20',
    ageAtSacrifice: 23,
    hometown: {
      village: {
        en: 'Galahagama (Udukinda)',
        si: 'ගලහගම (උඩුකිඳ)',
        ta: 'கலஹகம (உடுகிந்த)',
      },
      city: {
        en: 'Welimada / Badulla District',
        si: 'වැලිමඩ / බදුල්ල දිස්ත්‍රික්කය',
        ta: 'வெலிமடை / பதுளை மாவட்டம்',
      },
      province: {
        en: 'Uva Province',
        si: 'ඌව පළාත',
        ta: 'ஊவா மாகாணம்',
      },
    },
    school: {
      en: 'Galahagama Dharmaraja Maha Vidyalaya, Welimada',
      si: 'ගලහගම ධර්මරාජ මහා විද්‍යාලය, වැලිමඩ',
      ta: 'கலஹகம தர்மராஜா மகா வித்தியாலயம், வெலிமடை',
    },
    courses: [
      {
        name: {
          en: 'Officer Cadet Commissioning Course',
          si: 'කැඩෙට් නිලධාරී මූලික පුහුණු පාඨමාලාව',
          ta: 'அதிகாரி பயிற்சி நெறி',
        },
        institution: {
          en: 'Sri Lanka Military Academy (SLMA), Diyatalawa',
          si: 'ශ්‍රී ලංකා යුද හමුදා විද්‍යාපීඨය, දියතලාව',
          ta: 'இலங்கை இராணுவ அகாடமி, தியத்தலாவ',
        },
        year: '2004–2005',
      },
      {
        name: {
          en: 'Young Officers Infantry & Fortified Bunker Assault Course',
          si: 'කනිෂ්ඨ නිලධාරී පාබල සහ බංකර ප්‍රහාරක පුහුණුව',
          ta: 'இளநிலை அதிகாரிகள் காலாட்படை மற்றும் பதுங்குகுழித் தாக்குதல் பயிற்சி',
        },
        institution: {
          en: 'Infantry Training Centre, Minneriya',
          si: 'පාබල පුහුණු මධ්‍යස්ථානය, මින්නේරිය',
          ta: 'காலாட்படை பயிற்சி நிலையம், மின்னேரியா',
        },
        year: '2006',
      },
    ],
    medals: ['pwv', 'humanitarian', 'north_east'],
    medalCitationNote: {
      en: 'Posthumously promoted to Captain and awarded the Parama Weera Vibhushanaya (PWV) for leaping into a heavily fortified hostile bunker at Iranamadu / Northern Front to save his platoon and breach the defense line.',
      si: '2009 අප්‍රේල් 20 දින ඉරණමඩු ප්‍රදේශයේදී දැඩි සතුරු වෙඩි ප්‍රහාර මැද සතුරු බංකරය තුළටම පැන අභීතව සටන් කොට සිය සගයන්ට ඉදිරියට යාමට මග පාදා දුන් උතුම් වීරත්වය වෙනුවෙන් මරණින් පසු කපිතාන් නිලයට උසස් කර පරම වීර විභූෂණ (PWV) පදක්කම පිරිනමන ලදී.',
      ta: '2009 ஏப்ரல் 20 அன்று இரணைமடு பகுதியில் சக வீரர்கள் முன்னேறுவதற்காகப் பலத்த துப்பாக்கிச் சூட்டின் நடுவே எதிரியின் பதுங்குகுழிக்குள் பாய்ந்து போரிட்டு உயிர் நீத்தமைக்காக மரணத்திற்குப் பின் கப்டன் பதவி உயர்வுடன் பரம வீர விபூஷணம் (PWV) வழங்கப்பட்டது.',
    },
    earlyLifeAndService: {
      en: 'Born on November 4, 1985 in the Udukinda highlands and educated at Galahagama Dharmaraja Maha Vidyalaya in Welimada, W.D. Jayathilake enlisted in the Sri Lanka Army on May 11, 2004. After graduating from the Sri Lanka Military Academy in Diyatalawa, he was commissioned into the 5th Battalion, The Gemunu Watch (5 GW), earning deep respect for leading his rifle platoon directly from the front throughout the Northern Humanitarian Operations.',
      si: '1985 නොවැම්බර් 4 වන දින උඩුකිඳ ප්‍රදේශයේ උපත ලබා වැලිමඩ ගලහගම ධර්මරාජ මහා විද්‍යාලයෙන් අධ්‍යාපනය ලැබූ ඩබ්ලිව්. ඩී. ජයතිලක 2004 මැයි 11 දින ශ්‍රී ලංකා යුද හමුදාවට එක්විය. දියතලාව යුද හමුදා විද්‍යාපීඨයෙන් පුහුණුව ලබා ගැමුණු හේවා බලකායේ 5 වන බලඇණියට අනුයුක්ත වූ එතුමා, උතුරු මානුෂීය මෙහෙයුමේ සෑම පෙරමුණකදීම සිය සෙබළුන්ට නායකත්වය දුන් නිර්භීත නිලධාරියෙකු විය.',
      ta: '1985 நவம்பர் 4 அன்று உடுகிந்த பகுதியில் பிறந்து வெலிமடை கலஹகம தர்மராஜா மகா வித்தியாலயத்தில் கல்வி கற்ற டபிள்யூ. டி. ஜயதிலக்க, 2004 மே 11 அன்று இலங்கை இராணுவத்தில் இணைந்தார். தியத்தலாவ இராணுவ அகாடமியில் பயிற்சி பெற்று 5வது கெமுனு ஹேவா படைப்பிரிவில் இணைந்த அவர், வடக்கு மனிதாபிமான நடவடிக்கையின் போது தன் வீரர்களை முன்னின்று வழிநடத்தினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Northern Humanitarian Operation — Iranamadu / Vanni Offensive',
        si: 'වන්නි මානුෂීය මෙහෙයුම — ඉරණමඩු ප්‍රදේශයේ සටන',
        ta: 'வன்னி மனிதாபிமான நடவடிக்கை — இரணைமடு சமர்',
      },
      location: {
        en: 'Iranamadu / Mullaitivu Forward Sector, Northern Province',
        si: 'ඉරණමඩු / මුලතිව් ඉදිරි ආරක්ෂක වළල්ල, උතුරු පළාත',
        ta: 'இரணைமடு / முல்லைத்தீவு முன்னரங்கப் பகுதி, வட மாகாணம்',
      },
      narrative: {
        en: 'On April 20, 2009, while leading his 5th Gemunu Watch platoon against a strongly fortified bunker complex in the Iranamadu sector, heavy machine-gun fire pinned down the advancing troops. Refusing to let his soldiers stall in the open, Captain Jayathilake (then serving as Lieutenant / Second Lieutenant) sprinted forward under point-blank fire and leaped directly into the hostile bunker, neutralizing the gunners in close combat to clear the breach for his battalion before making the supreme sacrifice.',
        si: '2009 අප්‍රේල් 20 වන දින ඉරණමඩු ප්‍රදේශයේ පිහිටි ශක්තිමත් සතුරු බංකර පෙළක් අත්පත් කරගැනීමේ දරුණු සටනේදී, එල්ල වූ අධික මැෂින් තුවක්කු ප්‍රහාර හේතුවෙන් ඉදිරියට යන සෙබළුන් අසීරු තත්ත්වයකට පත් විය. සිය සගයන්ගේ ජීවිත ආරක්ෂා කරමින් පෙරමුණේ ගමන් කළ කපිතාන් ඩබ්ලිව්. ඩී. ජයතිලක, වෙඩි වරුසා මැද ඉදිරියට දිවගොස් සතුරු බංකරය තුළටම පැන සතුරු ප්‍රහාර නිහඬ කරමින් සිය බලඇණියට ජයග්‍රාහී මග විවර කර දී මව්බිම වෙනුවෙන් උතුම් ජීවිත පරිත්‍යාගයක් සිදු කළේය.',
        ta: '2009 ஏப்ரல் 20 அன்று இரணைமடு பகுதியில் பலப்படுத்தப்பட்ட எதிரிப் பதுங்குகுழி அரணைக் கைப்பற்றும் சமரின் போது, கடுமையான இயந்திரத் துப்பாக்கிச் சூட்டால் சக வீரர்கள் முன்னேற முடியாத நிலை ஏற்பட்டது. அப்போது கப்டன் ஜயதிலக்க துப்பாக்கிச் சூட்டைப் பொருட்படுத்தாது விரைந்து எதிரியின் பதுங்குகுழிக்குள் பாய்ந்து தாக்குதலை முறியடித்து, தன் படைப்பிரிவு முன்னேற வழிவகுத்து வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_capt_jayathilake_1796284163636.jpg',
    portraitCropClass: 'object-top',
    galleryImage: '/src/assets/images/gallery_army_infantry_1796147613285.jpg',
    galleryCaption: {
      en: 'Honoring Captain W.D. Jayathilake PWV of the 5th Battalion, The Gemunu Watch.',
      si: '5 වන ගැමුණු හේවා බලඇණියේ කපිතාන් ඩබ්ලිව්. ඩී. ජයතිලක PWV විරුවාට උපහාර.',
      ta: '5வது கெமுனு ஹேவா படைப்பிரிவு கப்டன் டபிள்யூ. டி. ஜயதிலக்க PWV அவர்களுக்கான அஞ்சலி.',
    },
    quote: {
      en: '“Lead from the very front, break the line, and never leave your soldiers pinned down.”',
      si: '“සෙබළුන්ට ඉදිරියෙන්ම ගමන් කරමින් සතුරු බලකොටු බිඳ දමා මව්බිම රැකගැනීම අපේ පරම යුතුකමයි.”',
      ta: '“வீரர்களின் முன்னால் நின்று வழிநடத்தித் தாய்நாட்டைக் காப்பதே எமது தலையாய கடமை.”',
    },
  },
  {
    id: 'denzil-kobbekaduwa',
    serviceNumber: 'O/50113',
    rank: {
      en: 'Lieutenant General',
      si: 'ලුතිනන් ජෙනරාල්',
      ta: 'லெப்டினன்ட் ஜெனரல்',
    },
    name: {
      en: 'Denzil Kobbekaduwa',
      si: 'ඩෙන්සිල් කොබ්බෑකඩුව',
      ta: 'டென்சில் கொப்பேகடுவ',
    },
    honorificTitle: {
      en: 'Field Commander & Soldier’s General of the Sri Lanka Army',
      si: 'සෙබළ හදවත් දිනූ විශිෂ්ට යුද සෙන්පති',
      ta: 'வீரர்களின் மனம் கவர்ந்த களத் தளபதி',
    },
    force: 'Army',
    regiment: {
      en: 'Sri Lanka Armoured Corps',
      si: 'ශ්‍රී ලංකා සන්නාහ සන්නද්ධ බලකාය',
      ta: 'இலங்கை கவசப் படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '1st Reconnaissance Regiment / Overall Operations Command (North)',
      si: '1 වන බුද්ධි රෙජිමේන්තුව / උතුරු ආඥාපති',
      ta: '1வது வேவுப் படைப்பிரிவு / வடக்கு கட்டளைத் தளபதி',
    },
    enlistmentDate: '1960-05-25',
    dateOfSacrifice: '1992-08-08',
    ageAtSacrifice: 52,
    hometown: {
      village: {
        en: 'Deldeniya',
        si: 'දෙල්දෙණිය',
        ta: 'தெல்தெனிய',
      },
      city: {
        en: 'Kandy',
        si: 'මහනුවර',
        ta: 'கண்டி',
      },
      province: {
        en: 'Central Province',
        si: 'මධ්‍යම පළාත',
        ta: 'மத்திய மாகாணம்',
      },
    },
    school: {
      en: 'Trinity College, Kandy',
      si: 'ත්‍රිත්ව විද්‍යාලය, මහනුවර',
      ta: 'திரித்துவக் கல்லூரி, கண்டி',
    },
    courses: [
      {
        name: {
          en: 'Officer Cadet Commissioning Course',
          si: 'නිලධාරී කැඩෙට් පුහුණු පාඨමාලාව',
          ta: 'அதிகாரி பயிற்சி நெறி (சாண்ட்ஹர்ஸ்ட்)',
        },
        institution: {
          en: 'Royal Military Academy Sandhurst, United Kingdom',
          si: 'රාජකීය හමුදා විද්‍යාපීඨය, සැන්ඩ්හර්ස්ට් (එක්සත් රාජධානිය)',
          ta: 'ராயல் இராணுவ அகாடமி சாண்ட்ஹர்ஸ்ட், இங்கிலாந்து',
        },
        year: '1960–1962',
      },
      {
        name: {
          en: 'Armoured Warfare & Cavalry Tactics',
          si: 'සන්නාහ සන්නද්ධ යුද උපක්‍රම පාඨමාලාව',
          ta: 'கவசப் போர் மற்றும் தந்திரோபாயப் பயிற்சி',
        },
        institution: {
          en: 'RAC Centre Bovington, United Kingdom',
          si: 'බොවිංටන් සන්නාහ සන්නද්ධ පුහුණු මධ්‍යස්ථානය, එක්සත් රාජධානිය',
          ta: 'போவிங்டன் கவசப் பயிற்சி நிலையம், இங்கிலாந்து',
        },
        year: '1967',
      },
      {
        name: {
          en: 'Command and General Staff Course',
          si: 'අණ සහ මාණ්ඩලික විද්‍යාල පාඨමාලාව',
          ta: 'படைத்தளபதி மற்றும் பணியாளர் கல்லூரிப் பயிற்சி',
        },
        institution: {
          en: 'Staff College Camberley, United Kingdom',
          si: 'කැම්බර්ලි මාණ්ඩලික විද්‍යාලය, එක්සත් රාජධානිය',
          ta: 'கேம்பர்லி பணியாளர் கல்லூரி, இங்கிலாந்து',
        },
        year: '1976',
      },
    ],
    medals: ['rwp', 'rsp', 'vsv', 'usp', 'purna_bhumi', 'north_east'],
    medalCitationNote: {
      en: 'Awarded the Rana Wickrama Padakkama, Rana Sura Padakkama, Vishishta Seva Vibhushanaya, and Utthama Seva Padakkama, and posthumously promoted to Lieutenant General for exemplary field leadership.',
      si: 'රණ වික්‍රම පදක්කම, රණ ශූර පදක්කම, විශිෂ්ට සේවා විභූෂණය සහ උත්තම සේවා පදක්කමෙන් පිදුම් ලැබූ අතර, මරණින් පසු ලුතිනන් ජෙනරාල් නිලයට උසස් කරන ලදී.',
      ta: 'ரண விக்ரம, ரண சூர, விசிஷ்ட சேவா மற்றும் உத்தம சேவா பதக்கங்கள் வழங்கப்பட்டு, மரணத்திற்குப் பின் லெப்டினன்ட் ஜெனரலாகப் பதவி உயர்த்தப்பட்டார்.',
    },
    earlyLifeAndService: {
      en: 'Educated at Trinity College, Kandy, where he captained rugby and excelled in athletics, Denzil Kobbekaduwa enlisted in 1960 and graduated from Sandhurst. Over three decades he commanded the 1st Reconnaissance Regiment and led pivotal Northern campaigns including Operation Vadamarachchi and Operation Balavegaya—remembered equally for his tactical brilliance and genuine compassion for ordinary soldiers and civilians.',
      si: 'මහනුවර ත්‍රිත්ව විද්‍යාලයේ රග්බි නායකයෙකු ලෙස කැපී පෙනුණු ඩෙන්සිල් කොබ්බෑකඩුව, 1960 දී හමුදාවට බැඳී සැන්ඩ්හර්ස්ට් හිදී පුහුණුව ලැබීය. වඩමාරච්චි සහ බලවේගය වැනි ඓතිහාසික මෙහෙයුම්වලට නායකත්වය දුන් ඔහු සෙබළුන්ගේත් සිවිල් ජනතාවගේත් ගෞරවයට පාත්‍ර වූ සෙන්පතියෙකි.',
      ta: 'கண்டி திரித்துவக் கல்லூரியில் கல்வி பயின்ற டென்சில் கொப்பேகடுவ, 1960 இல் இராணுவத்தில் இணைந்து சாண்ட்ஹர்ஸ்ட்டில் பயிற்சி பெற்றார். வடமராட்சி மற்றும் பலவேகய போன்ற முக்கிய நடவடிக்கைகளுக்குத் தலைமை தாங்கிய அவர், சக வீரர்கள் மற்றும் பொதுமக்களின் அன்பைப் பெற்ற தளபதியாக விளங்கினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Forward Reconnaissance for Operation Final Countdown (Balavegaya II)',
        si: 'බලවේගය II මෙහෙයුම සඳහා ඉදිරි නිරීක්ෂණ චාරිකාව',
        ta: 'பலவேகய II நடவடிக்கைக்கான கள ஆய்வுப் பயணம்',
      },
      location: {
        en: 'Araly Point, Kayts Island, Jaffna Peninsula',
        si: 'අරාලි තුඩුව, කයිට්ස් දූපත, යාපනය',
        ta: 'அராலி முனை, ஊர்காவற்றுறை, யாழ்ப்பாணம்',
      },
      narrative: {
        en: 'On 8 August 1992, while personally conducting a forward ground reconnaissance at Araly Point on Kayts Island alongside senior commanders to finalize amphibious landings for the relief of Jaffna, his Land Rover struck a buried pressure mine. Despite rapid evacuation efforts, Major General Kobbekaduwa passed away on his way to Palaly Hospital, sharing the hazards of the front line with his officers and troops.',
        si: '1992 අගෝස්තු 8 වන දින කයිට්ස් දූපතේ අරාලි තුඩුවේදී ඉදිරි මෙහෙයුමක් සඳහා පෞද්ගලිකවම නිරීක්ෂණ කටයුතුවල නිරත වෙමින් සිටියදී ඔහු ගමන් ගත් ජීප් රථය බිම් බෝම්බයකට හසු විය. ඉදිරි පෙළ සෙබළුන් සමඟ එකට සිටිමින් යුද බිමේ අවදානම බෙදාගත් මෙම විශිෂ්ට සෙන්පතියා පලාලි රෝහල වෙත රැගෙන යන අතරතුර මව්බිම වෙනුවෙන් දිවි පිදීය.',
        ta: '1992 ஆகஸ்ட் 8 அன்று ஊர்காவற்றுறை அராலி முனையில் இராணுவ நடவடிக்கைக்கான முன்னரங்க ஆய்வில் ஈடுபட்டிருந்த போது, அவர் பயணம் செய்த வாகனம் கண்ணிவெடியில் சிக்கியது. முன்னரங்க வீரர்களுடன் இணைந்து கடமையாற்றிய இந்தத் தளபதி பாலாலி வைத்தியசாலைக்குக் கொண்டு செல்லப்படும் வழியில் உயிர் நீத்தார்.',
      },
    },
    portraitImage: '/src/assets/images/real/hero_kobbekaduwa_statue.jpg',
    portraitCropClass: 'object-[50%_18%]',
    galleryImage: '/src/assets/images/real/hero_kobbekaduwa_memorial.jpg',
    galleryCaption: {
      en: 'Memorial tribute honoring Lieutenant General Denzil Kobbekaduwa and the Araly Point fallen.',
      si: 'ලුතිනන් ජෙනරාල් ඩෙන්සිල් කොබ්බෑකඩුව ඇතුළු අරාලි තුඩුවේදී දිවි පිදූ විරුවන්ට උපහාර.',
      ta: 'லெப்டினன்ட் ஜெனரல் டென்சில் கொப்பேகடுவ மற்றும் அராலி முனை வீரர்களுக்கான நினைவஞ்சலி.',
    },
    quote: {
      en: 'A commander who never asked his soldiers to walk a path he was unwilling to walk himself.',
      si: 'තමන් ගමන් නොකරන මඟක සෙබළුන්ට යන්නට කිසිදා නොකී උතුම් සෙන්පතියාණන්ය.',
      ta: 'தான் நடக்கத் தயங்கும் பாதையில் தன் வீரர்களை நடக்கச் சொல்லாத சிறந்த தளபதி.',
    },
  },
  {
    id: 'vijaya-wimalaratne',
    serviceNumber: 'O/50141',
    rank: {
      en: 'Major General',
      si: 'මේජර් ජෙනරාල්',
      ta: 'மேஜர் ஜெனரல்',
    },
    name: {
      en: 'Vijaya Wimalaratne',
      si: 'විජය විමලරත්න',
      ta: 'விஜய விமலரத்ன',
    },
    honorificTitle: {
      en: 'Founder of the Gajaba Regiment & Architect of Modern Infantry',
      si: 'ගජබා රෙජිමේන්තුවේ නිර්මාතෘ',
      ta: 'கஜபா படைப்பிரிவின் நிறுவனர்',
    },
    force: 'Army',
    regiment: {
      en: 'Gajaba Regiment',
      si: 'ගජබා රෙජිමේන්තුව',
      ta: 'கஜபா படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '1st Battalion, Gajaba Regiment / Commander Security Forces Jaffna',
      si: '1 වන ගජබා රෙජිමේන්තුව / යාපනය ආරක්ෂක සේනා ආඥාපති',
      ta: '1வது கஜபா படைப்பிரிவு / யாழ் பாதுகாப்புப் படைத் தளபதி',
    },
    enlistmentDate: '1961-08-16',
    dateOfSacrifice: '1992-08-08',
    ageAtSacrifice: 51,
    hometown: {
      village: {
        en: 'Kiribathgoda',
        si: 'කිරිබත්ගොඩ',
        ta: 'கிரிபத்கொட',
      },
      city: {
        en: 'Gampaha District',
        si: 'ගම්පහ දිස්ත්‍රික්කය',
        ta: 'கம்பஹா மாவட்டம்',
      },
      province: {
        en: 'Western Province',
        si: 'බස්නාහිර පළාත',
        ta: 'மேல் மாகாணம்',
      },
    },
    school: {
      en: 'Ananda College, Colombo',
      si: 'ආනන්ද විද්‍යාලය, කොළඹ',
      ta: 'ஆனந்தா கல்லூரி, கொழும்பு',
    },
    courses: [
      {
        name: {
          en: 'Gentleman Cadet Commissioning Course',
          si: 'නිලධාරී කැඩෙට් පුහුණු පාඨමාලාව',
          ta: 'அதிகாரி பயிற்சி நெறி (டேராடூன்)',
        },
        institution: {
          en: 'Indian Military Academy (IMA), Dehradun',
          si: 'ඉන්දීය හමුදා විද්‍යාපීඨය, ඩෙහෙරාඩුන්',
          ta: 'இந்திய இராணுவ அகாடமி, டேராடூன்',
        },
        year: '1961–1963',
      },
      {
        name: {
          en: 'Junior & Senior Infantry Commanders Course',
          si: 'කනිෂ්ඨ හා ජ්‍යෙෂ්ඨ පාබල අණදෙන නිලධාරී පාඨමාලාව',
          ta: 'காலாட்படை தளபதி மேம்பட்ட பயிற்சி',
        },
        institution: {
          en: 'Infantry School, Mhow, India',
          si: 'මෝව් පාබල පුහුණු පාසල, ඉන්දියාව',
          ta: 'காலாட்படைப் பள்ளி, மோவ், இந்தியா',
        },
        year: '1973',
      },
      {
        name: {
          en: 'Combined Arms Tactical Operations',
          si: 'ඒකාබද්ධ හමුදා සටන් උපක්‍රම පාඨමාලාව',
          ta: 'கூட்டுப்படை போர் தந்திரோபாயப் பயிற்சி',
        },
        institution: {
          en: 'Army Training Centre, Diyatalawa',
          si: 'යුද හමුදා පුහුණු පාසල, දියතලාව',
          ta: 'இராணுவப் பயிற்சி நிலையம், தியத்தலாவ',
        },
        year: '1981',
      },
    ],
    medals: ['rwp', 'rsp', 'vsv', 'usp', 'purna_bhumi', 'north_east'],
    medalCitationNote: {
      en: 'Decorated with RWP, RSP, VSV, and USP; honored posthumously with promotion to Major General for shaping Sri Lanka’s elite Gajaba Regiment and leading Northern liberation operations.',
      si: 'රණ වික්‍රම, රණ ශූර, විශිෂ්ට සේවා සහ උත්තම සේවා පදක්කම් හිමි කරගත් අතර, ගජබා රෙජිමේන්තුව බිහිකිරීම සහ උතුරු මෙහෙයුම් වෙනුවෙන් මේජර් ජෙනරාල් නිලයට උසස් කරන ලදී.',
      ta: 'ரண விக்ரம, ரண சூர, விசிஷ்ட சேவா, உத்தம சேவா பதக்கங்கள் பெற்றதுடன் கஜபா படைப்பிரிவை உருவாக்கியதற்காக மேஜர் ஜெனரலாகப் பதவி உயர்த்தப்பட்டார்.',
    },
    earlyLifeAndService: {
      en: 'An alumnus of Ananda College, Colombo, Vijaya Wimalaratne trained at the Indian Military Academy, Dehradun and rose through the Sri Lanka Light Infantry before founding the celebrated Gajaba Regiment in 1983. He pioneered the 1991 amphibious rescue of Elephant Pass during Operation Balavegaya, cementing his reputation as one of Sri Lanka’s finest infantry tacticians.',
      si: 'කොළඹ ආනන්ද විද්‍යාලයේ ආදි ශිෂ්‍යයෙකු වූ විජය විමලරත්න, ඉන්දීය හමුදා විද්‍යාපීඨයෙන් පුහුණුව ලබා 1983 දී ගජබා රෙජිමේන්තුව ආරම්භ කළේය. 1991 බලවේගය මෙහෙයුමෙන් අලිමංකඩ කඳවුර මුදාගැනීමට පුරෝගාමී නායකත්වය දුන් ඔහු විශිෂ්ට පාබල උපායමාර්ගිකයෙකු විය.',
      ta: 'கொழும்பு ஆனந்தா கல்லூரியின் பழைய மாணவரான விஜய விமலரத்ன, இந்திய இராணுவ அகாடமியில் பயிற்சி பெற்று 1983 இல் கஜபா படைப்பிரிவை நிறுவினார். 1991 ஆனையிறவு மீட்பு நடவடிக்கையான பலவேகயவில் முக்கிய பங்காற்றினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Forward Reconnaissance — Araly Point (Kayts)',
        si: 'අරාලි තුඩුවේ ඉදිරි නිරීක්ෂණ මෙහෙයුම',
        ta: 'அராலி முனை முன்னரங்க ஆய்வு நடவடிக்கை',
      },
      location: {
        en: 'Araly Point, Kayts Island, Jaffna',
        si: 'අරාලි තුඩුව, කයිට්ස්, යාපනය',
        ta: 'அராலி முனை, ஊர்காவற்றுறை, யாழ்ப்பாணம்',
      },
      narrative: {
        en: 'Serving as Security Forces Commander (Jaffna), Major General Vijaya Wimalaratne accompanied Lieutenant General Denzil Kobbekaduwa on 8 August 1992 to inspect coastal terrain at Araly Point. When a concealed landmine detonated beneath their reconnaissance vehicle, Wimalaratne sacrificed his life alongside his lifelong comrade-in-arms.',
        si: 'යාපනය ආරක්ෂක සේනා ආඥාපති ලෙස කටයුතු කරමින් සිටියදී, 1992 අගෝස්තු 8 දින අරාලි තුඩුවේ වෙරළ තීරය නිරීක්ෂණය කිරීම සඳහා ඩෙන්සිල් කොබ්බෑකඩුව මහතා සමඟ ගමන් ගත් අවස්ථාවේ සැඟවූ බිම් බෝම්බයකට හසුව සිය සගයා සමඟම මව්බිම වෙනුවෙන් දිවි පිදීය.',
        ta: 'யாழ்ப்பாணப் பாதுகாப்புப் படைத் தளபதியாகக் கடமையாற்றிய போது, 1992 ஆகஸ்ட் 8 அன்று அராலி முனையில் கள ஆய்வுப் பணியில் ஈடுபட்டிருந்த வேளையில் கண்ணிவெடித் தாக்குதலில் சக தளபதிகளுடன் இணைந்து வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_commander_1796148837844.jpg',
    portraitCropClass: 'object-[50%_12%]',
    galleryImage: '/src/assets/images/gallery_vigil_lotus_1796147611353.jpg',
    galleryCaption: {
      en: 'White lotus blossoms honoring the founder of the Gajaba Regiment.',
      si: 'ගජබා රෙජිමේන්තුවේ නිර්මාතෘ සිහිපත් කරමින් පුද කළ සුදු නෙළුම් මල්.',
      ta: 'கஜபா படைப்பிரிவின் நிறுவனர் நினைவாகச் சமர்ப்பிக்கப்பட்ட வெள்ளைத் தாமரை.',
    },
    quote: {
      en: 'Unity is strength—the enduring motto forged into every Gajaba battalion.',
      si: 'සමගිය බලය වේ — ගජබා විරුවන්ගේ සදාතනික ආදර්ශ පාඨය.',
      ta: 'ஒற்றுமையே பலம் — கஜபா படைப்பிரிவின் அழியாத தாரக மந்திரம்.',
    },
  },
  {
    id: 'saliya-aladeniya',
    serviceNumber: 'O/2607',
    rank: {
      en: 'Captain',
      si: 'කපිතාන්',
      ta: 'கப்டன்',
    },
    name: {
      en: 'Saliya Upul Aladeniya',
      si: 'සාලිය උපුල් අලදෙණිය',
      ta: 'சாலிய உபுல் அலதெனிய',
    },
    honorificTitle: {
      en: 'Hero of Kokavil — First Officer Awarded the Parama Weera Vibhushanaya',
      si: 'කොකාවිල් විරුවා — පරම වීර විභූෂණය ලැබූ ප්‍රථම නිලධාරියා',
      ta: 'கொக்காவில் வீரர் — பரம வீர விபூஷணம் பெற்ற முதல் அதிகாரி',
    },
    force: 'Army',
    regiment: {
      en: 'Sri Lanka Sinha Regiment',
      si: 'ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව',
      ta: 'இலங்கை சிங்கப் படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '3rd (Volunteer) Battalion, Sri Lanka Sinha Regiment',
      si: '3 වන (ස්වේච්ඡා) බලඇණිය, ශ්‍රී ලංකා සිංහ රෙජිමේන්තුව',
      ta: '3வது (தொண்டர்) பட்டாலியன், இலங்கை சிங்கப் படைப்பிரிவு',
    },
    enlistmentDate: '1989-03-03',
    dateOfSacrifice: '1990-07-11',
    ageAtSacrifice: 27,
    hometown: {
      village: {
        en: 'Aladeniya',
        si: 'අලදෙණිය',
        ta: 'அலதெனிய',
      },
      city: {
        en: 'Kandy',
        si: 'මහනුවර',
        ta: 'கண்டி',
      },
      province: {
        en: 'Central Province',
        si: 'මධ්‍යම පළාත',
        ta: 'மத்திய மாகாணம்',
      },
    },
    school: {
      en: 'Trinity College, Kandy',
      si: 'ත්‍රිත්ව විද්‍යාලය, මහනුවර',
      ta: 'திரித்துவக் கல்லூரி, கண்டி',
    },
    courses: [
      {
        name: {
          en: 'Volunteer Officer Commissioning Course',
          si: 'ස්වේච්ඡා නිලධාරී අධිකාරි පත්වීම් පාඨමාලාව',
          ta: 'தொண்டர் அதிகாரி ஆணையிடல் பயிற்சி',
        },
        institution: {
          en: 'Sri Lanka Military Academy (SLMA), Diyatalawa',
          si: 'ශ්‍රී ලංකා යුද හමුදා විද්‍යාපීඨය, දියතලාව',
          ta: 'இலங்கை இராணுவ அகாடமி, தியத்தலாவ',
        },
        year: '1989',
      },
      {
        name: {
          en: 'Platoon Tactics & Defensive Fortification',
          si: 'ඛණ්ඩ උපක්‍රම සහ ආරක්ෂක කඳවුරු ඉදිකිරීම් පාඨමාලාව',
          ta: 'படைப்பிரிவு தந்திரோபாயம் மற்றும் அரண் பாதுகாப்புப் பயிற்சி',
        },
        institution: {
          en: 'Infantry Training Centre, Minneriya',
          si: 'පාබල පුහුණු මධ්‍යස්ථානය, මින්නේරිය',
          ta: 'காலாட்படை பயிற்சி நிலையம், மின்னேரியா',
        },
        year: '1989',
      },
    ],
    medals: ['pwv', 'north_east'],
    medalCitationNote: {
      en: 'Posthumously promoted to Captain and awarded the Parama Weera Vibhushanaya (PWV) for refusing to evacuate Kokavil camp and remaining beside his wounded soldiers until the final moment.',
      si: 'තුවාල ලැබූ සෙබළුන් අතහැර පලා නොගොස් අවසන් මොහොත දක්වා කොකාවිල් කඳවුර ආරක්ෂා කිරීම වෙනුවෙන් කපිතාන් නිලයට උසස් කර පරම වීර විභූෂණ පදක්කම පිරිනමන ලදී.',
      ta: 'காயமடைந்த வீரர்களைக் கைவிடாமல் இறுதிவரை கொக்காவில் முகாமைக் காத்தமைக்காக கப்டனாகப் பதவி உயர்த்தப்பட்டு பரம வீர விபூஷணம் வழங்கப்பட்டது.',
    },
    earlyLifeAndService: {
      en: 'A bright student and prefect at Trinity College, Kandy, Saliya Aladeniya was commissioned as a Second Lieutenant in the 3rd Volunteer Battalion of the Sri Lanka Sinha Regiment in 1989. Shortly after completing training, he was assigned to command the remote Kokavil communications detachment along the Kandy–Jaffna A9 highway.',
      si: 'මහනුවර ත්‍රිත්ව විද්‍යාලයේ දීප්තිමත් ශිෂ්‍යයෙකු වූ සාලිය අලදෙණිය 1989 දී සිංහ රෙජිමේන්තුවේ දෙවන ලුතිනන්වරයෙකු ලෙස අධිකාරි ලැබීය. ඉන් අනතුරුව උතුරු මාර්ගයේ පිහිටි කොකාවිල් සම්ප්‍රේෂණ කඳවුරේ අණදෙන නිලධාරියා ලෙස පත් කරනු ලැබීය.',
      ta: 'கண்டி திரித்துவக் கல்லூரியின் சிறந்த மாணவரான சாலிய அலதெனிய, 1989 இல் சிங்கப் படைப்பிரிவில் அதிகாரியாகப் பொறுப்பேற்று, பின்னர் கொக்காவில் தொடர்பாடல் முகாமின் பொறுப்பாளராக நியமிக்கப்பட்டார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Siege of Kokavil Army Detachment',
        si: 'කොකාවිල් කඳවුරු වටලෑම සහ අවසන් සටන',
        ta: 'கொக்காவில் முகாம் முற்றுகைச் சமர்',
      },
      location: {
        en: 'Kokavil, Kilinochchi District, Northern Province',
        si: 'කොකාවිල්, කිලිනොච්චි දිස්ත්‍රික්කය',
        ta: 'கொக்காவில், கிளிநொச்சி மாவட்டம்',
      },
      narrative: {
        en: 'Cut off without water, rations, or reinforcement for over two weeks under relentless siege, Lieutenant Aladeniya’s small platoon fought until ammunition was nearly exhausted. On 11 July 1990, ordered by radio to withdraw and save himself, he famously replied that he would never abandon his injured soldiers who could not walk—choosing instead to stay beside them and call artillery fire onto his own coordinates as the perimeter fell.',
        si: 'සති දෙකකට අධික කාලයක් ජලය, ආහාර හෝ අමතර භට පිරිස් නොමැතිව සතුරු වටලෑමකට ලක්ව සිටි කොකාවිල් කඳවුරේ 1990 ජූලි 11 දින පතරොම් අවසන් වෙමින් පැවතුණි. කඳවුර අතහැර ආරක්ෂිතව පසුබසින ලෙස ගුවන් විදුලි පණිවිඩ මගින් උපදෙස් ලැබුණද, ඇවිදීමට නොහැකි තුවාල ලැබූ සෙබළුන් තනිකර පලා නොයන බව පවසමින් ඔවුන් සමඟම රැඳී සිට සතුරන්ට කාලතුවක්කු ප්‍රහාර එල්ල කරන ලෙස දන්වා අවසන් මොහොතේ දිවි පිදීය.',
        ta: 'இரண்டு வாரங்களுக்கு மேலாக நீர், உணவின்றி முற்றுகையிடப்பட்ட கொக்காவில் முகாமில் 1990 ஜூலை 11 அன்று வெடிமருந்துகள் தீர்ந்த நிலையில், பின்வாங்குமாறு உத்தரவு வந்தபோதும் காயமடைந்த தன் வீரர்களைக் கைவிட மறுத்து அவர்களுடனே தங்கி இறுதிவரை போராடி வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_young_lt_1796188202811.jpg',
    portraitCropClass: 'object-[50%_12%]',
    galleryImage: '/src/assets/images/gallery_medals_tribute_1796147611162.jpg',
    galleryCaption: {
      en: 'Ceremonial valor honors commemorating Captain Saliya Aladeniya’s steadfast leadership at Kokavil.',
      si: 'කොකාවිල්හිදී කපිතාන් සාලිය අලදෙණිය දැක්වූ උතුම් නායකත්වය සිහිපත් කරන ගෞරව පදක්කම්.',
      ta: 'கொக்காவிலில் கப்டன் சாலிய அலதெனிய காட்டிய தலைமைத்துவத்திற்கான நினைவுப் பதக்கங்கள்.',
    },
    quote: {
      en: '“I cannot leave my wounded soldiers behind; I will stay with them to the end.”',
      si: '“තුවාල ලැබූ මගේ සෙබළුන් හැර දමා මට යා නොහැක; මම අවසානය තෙක් ඔවුන් සමඟ සිටිමි.”',
      ta: '“காயமடைந்த என் வீரர்களை விட்டு என்னால் செல்ல முடியாது; இறுதிவரை அவர்களுடனே இருப்பேன்.”',
    },
  },
  {
    id: 'lalith-jayasinghe',
    serviceNumber: 'O/63437',
    rank: {
      en: 'Major',
      si: 'මේජර්',
      ta: 'மேஜர்',
    },
    name: {
      en: 'K.A. Lalith Jayasinghe',
      si: 'කේ.ඒ. ලලිත් ජයසිංහ',
      ta: 'கே.ஏ. லலித் ஜயசிங்க',
    },
    honorificTitle: {
      en: 'Long Range Reconnaissance Patrol (LRRP) Commander, Special Forces',
      si: 'විශේෂ බලකා දිගුදුර විහිදුම් බලකා (LRRP) විරුවා',
      ta: 'சிறப்புப் படை நீண்ட தூர வேவுப் பிரிவு (LRRP) தளபதி',
    },
    force: 'Army',
    regiment: {
      en: 'Sri Lanka Army Special Forces',
      si: 'ශ්‍රී ලංකා යුද හමුදා විශේෂ බලකාය',
      ta: 'இலங்கை இராணுவ சிறப்புப் படை',
    },
    battalionOrUnit: {
      en: '3rd Regiment, Special Forces (3 SF)',
      si: '3 වන විශේෂ බලකා රෙජිමේන්තුව',
      ta: '3வது சிறப்புப் படைப்பிரிவு',
    },
    enlistmentDate: '1997-11-15',
    dateOfSacrifice: '2008-11-26',
    ageAtSacrifice: 32,
    hometown: {
      village: {
        en: 'Avissawella',
        si: 'අවිස්සාවේල්ල',
        ta: 'அவிசாவளை',
      },
      city: {
        en: 'Colombo District',
        si: 'කොළඹ දිස්ත්‍රික්කය',
        ta: 'கொழும்பு மாவட்டம்',
      },
      province: {
        en: 'Western Province',
        si: 'බස්නාහිර පළාත',
        ta: 'மேல் மாகாணம்',
      },
    },
    school: {
      en: 'President’s College, Maharagama & Lumbini College, Colombo',
      si: 'මහරගම ජනාධිපති විද්‍යාලය සහ කොළඹ ලුම්බිණි විද්‍යාලය',
      ta: 'மஹரகம ஜனாதிபதி கல்லூரி மற்றும் கொழும்பு லும்பினி கல்லூரி',
    },
    courses: [
      {
        name: {
          en: 'Officer Cadet Intake 46 Commissioning Course',
          si: 'කැඩෙට් නිලධාරී පාඨමාලා අංක 46',
          ta: 'அதிகாரி பயிற்சித் தொகுதி 46',
        },
        institution: {
          en: 'Sri Lanka Military Academy (SLMA), Diyatalawa',
          si: 'ශ්‍රී ලංකා යුද හමුදා විද්‍යාපීඨය, දියතලාව',
          ta: 'இலங்கை இராணுவ அகாடமி, தியத்தலாவ',
        },
        year: '1997–1999',
      },
      {
        name: {
          en: 'Special Forces Basic & Advanced Qualification',
          si: 'විශේෂ බලකා මූලික සහ උසස් සුදුසුකම් පාඨමාලාව',
          ta: 'சிறப்புப் படை அடிப்படை மற்றும் மேம்பட்ட தகுதிப் பயிற்சி',
        },
        institution: {
          en: 'Special Forces Training School, Maduru Oya & Naula',
          si: 'විශේෂ බලකා පුහුණු පාසල, මාදුරුඔය සහ නාවුල',
          ta: 'சிறப்புப் படை பயிற்சிப் பள்ளி, மாதுருஓயா & நவுல',
        },
        year: '2001',
      },
      {
        name: {
          en: 'Long Range Reconnaissance Patrol (LRRP) & Survival',
          si: 'දිගුදුර විහිදුම් මෙහෙයුම් සහ වනගත දිවි රැකගැනීමේ පාඨමාලාව',
          ta: 'நீண்ட தூர வேவுப் பிரிவு மற்றும் உயிர்காப்புப் பயிற்சி',
        },
        institution: {
          en: 'Special Forces Combat School, Vavuniya / Naula',
          si: 'විශේෂ බලකා සටන් පුහුණු පාසල',
          ta: 'சிறப்புப் படை போர்ப் பயிற்சிப் பள்ளி',
        },
        year: '2003',
      },
    ],
    medals: ['pwv', 'rwp', 'rsp', 'humanitarian'],
    medalCitationNote: {
      en: 'Posthumously awarded the Parama Weera Vibhushanaya (PWV), alongside Rana Wickrama and Rana Sura medals, for extraordinary endurance and leadership deep behind hostile lines.',
      si: 'සතුරු ප්‍රදේශ තුළ සිදු කළ අතිශය දුෂ්කර දිගුදුර මෙහෙයුම් සහ සිය කණ්ඩායම බේරාගැනීමේ අභීත නායකත්වය වෙනුවෙන් පරම වීර විභූෂණ, රණ වික්‍රම සහ රණ ශූර පදක්කම් හිමි විය.',
      ta: 'எதிரிப் பகுதிகளின் உட்பகுதியில் மேற்கொண்ட அசாத்திய வேவு நடவடிக்கைகளுக்காக பரம வீர விபூஷணம், ரண விக்ரம மற்றும் ரண சூர பதக்கங்கள் வழங்கப்பட்டன.',
    },
    earlyLifeAndService: {
      en: 'Born in Avissawella and educated at President’s College and Lumbini College, Lalith Jayasinghe entered SLMA Intake 46 in 1997 before volunteering for Sri Lanka Army Special Forces. As a Long Range Reconnaissance Patrol leader, he operated for weeks at a time deep inside uncharted Wanni jungles gathering vital tactical intelligence.',
      si: 'අවිස්සාවේල්ලේ උපත ලැබූ ලලිත් ජයසිංහ, 1997 දී දියතලාව යුද හමුදා විද්‍යාපීඨයට ඇතුළත්ව විශේෂ බලකායට ස්වේච්ඡාවෙන් එක් විය. වන්නි මහා වනාන්තරය තුළ සති ගණන් රැඳී සිටිමින් අතිශය වැදගත් බුද්ධි තොරතුරු රැස් කළ දිගුදුර විහිදුම් නායකයෙකු ලෙස ඔහු ඉතිහාසගත වේ.',
      ta: 'அவிசாவளையில் பிறந்த லலித் ஜயசிங்க, 1997 இல் இராணுவ அகாடமியில் இணைந்து சிறப்புப் படையில் சேர்ந்தார். வன்னி அடர் காடுகளுக்குள் வாரக்கணக்கில் தங்கி முக்கிய தகவல்களைச் சேகரித்த நீண்ட தூர வேவுப் பிரிவுத் தளபதியாக விளங்கினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Wanni Humanitarian Operation — LRRP Deep Penetration',
        si: 'වන්නි මානුෂීය මෙහෙයුම — දිගුදුර විහිදුම් මෙහෙයුම',
        ta: 'வன்னி மனிதாபிமான நடவடிக்கை — ஆழ ஊடுருவும் வேவுத் தாக்குதல்',
      },
      location: {
        en: 'Oddusuddan Jungle Sector, Mullaitivu District',
        si: 'ඔඩ්ඩුසුඩාන් වනාන්තර කලාපය, මුලතිව්',
        ta: 'ஒட்டுசுட்டான் காட்டுப் பகுதி, முல்லைத்தீவு',
      },
      narrative: {
        en: 'Leading an eight-man Special Forces team 30 kilometers behind enemy lines in Oddusuddan in November 2008, Major Jayasinghe’s patrol was encircled by a numerically superior force. Although wounded early in the clash, he held the rear perimeter under close-quarters fire on 26 November 2008, directing covering fire so his seven team members could break free and return safely with critical intelligence.',
        si: '2008 නොවැම්බර් මාසයේදී සතුරු ප්‍රදේශයේ කිලෝමීටර 30ක් පමණ අභ්‍යන්තරයට ගොස් සිටි අට දෙනෙකුගෙන් යුත් විශේෂ බලකා කණ්ඩායම ඔඩ්ඩුසුඩාන් ප්‍රදේශයේදී සතුරු වටලෑමකට ලක් විය. ගැටුමේදී තුවාල ලැබුවද, 2008 නොවැම්බර් 26 දින සිය කණ්ඩායමේ සෙසු සාමාජිකයන් හත් දෙනාට ආරක්ෂිතව පිටව යාමට මඟ පාදා දෙමින් පසුපස ආරක්ෂාව භාරගෙන සටන් වැද දිවි පිදීය.',
        ta: '2008 நவம்பர் 26 அன்று ஒட்டுசுட்டான் பகுதியில் எதிரியின் எல்லைக்குள் 30 கி.மீ ஆழத்தில் தனது 8 பேர் கொண்ட அணியுடன் சுற்றிவளைக்கப்பட்ட மேஜர் ஜயசிங்க, காயமடைந்த நிலையிலும் சக 7 வீரர்களும் பாதுகாப்பாக வெளியேற வழிசெய்து பின்னரங்கில் நின்று போராடி வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_commando_1796148838406.jpg',
    portraitCropClass: 'object-[50%_15%]',
    galleryImage: '/src/assets/images/gallery_army_infantry_1796147613285.jpg',
    galleryCaption: {
      en: 'Dedicated to the silent Special Forces patrols across the Wanni forests.',
      si: 'වන්නි වනාන්තරයේ නිහඬ විශේෂ බලකා විරුවන් වෙනුවෙන්.',
      ta: 'வன்னி காடுகளில் பணியாற்றிய சிறப்புப் படை வீரர்களின் நினைவாக.',
    },
    quote: {
      en: 'A Special Forces leader protects the team first—even when the price is his own return.',
      si: 'විශේෂ බලකා නායකයෙකු සැමවිටම ප්‍රථමයෙන් සිය කණ්ඩායම රැකගනී.',
      ta: 'சிறப்புப் படைத் தளபதி தனது உயிரை விடத் தன் அணியின் பாதுகாப்பையே முதன்மையாகக் கருதுவார்.',
    },
  },
  {
    id: 'jude-wijethunge',
    serviceNumber: 'NRX/0427',
    rank: {
      en: 'Lieutenant Commander',
      si: 'ලුතිනන් කමාන්ඩර්',
      ta: 'லெப்டினன்ட் கமாண்டர்',
    },
    name: {
      en: 'Jude Lakmal Wijethunge',
      si: 'ජූඩ් ලක්මාල් විජේතුංග',
      ta: 'ஜூட் லக்மால் விஜேதுங்க',
    },
    honorificTitle: {
      en: 'Fast Attack Craft Squadron — First Naval Hero Awarded PWV',
      si: 'වේග ප්‍රහාරක නෞකා බලඝණය — පරම වීර විභූෂණය ලැබූ ප්‍රථම නාවික විරුවා',
      ta: 'வேகத் தாக்குதல் படகுப் பிரிவு — பரம வீர விபூஷணம் பெற்ற முதல் கடற்படை வீரர்',
    },
    force: 'Navy',
    regiment: {
      en: '4th Fast Attack Flotilla (Dvoras)',
      si: '4 වන වේග ප්‍රහාරක යාත්‍රා බලඝණය',
      ta: '4வது வேகத் தாக்குதல் படகுப் படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: 'SLNS Sooraya — Fast Attack Craft Flotilla',
      si: 'ශ්‍රී ලංකා නාවික නෞකා සූරයා — වේග ප්‍රහාරක බලඝණය',
      ta: 'இலங்கை கடற்படைக் கப்பல் சூரயா — வேகத் தாக்குதல் பிரிவு',
    },
    enlistmentDate: '1988-02-14',
    dateOfSacrifice: '1996-07-19',
    ageAtSacrifice: 28,
    hometown: {
      village: {
        en: 'Moratuwa',
        si: 'මොරටුව',
        ta: 'மொரட்டுவ',
      },
      city: {
        en: 'Colombo District',
        si: 'කොළඹ දිස්ත්‍රික්කය',
        ta: 'கொழும்பு மாவட்டம்',
      },
      province: {
        en: 'Western Province',
        si: 'බස්නාහිර පළාත',
        ta: 'மேல் மாகாணம்',
      },
    },
    school: {
      en: 'Prince of Wales’ College, Moratuwa',
      si: 'වේල්ස් කුමර විද්‍යාලය, මොරටුව',
      ta: 'வேல்ஸ் இளவரசர் கல்லூரி, மொரட்டுவ',
    },
    courses: [
      {
        name: {
          en: 'Naval Officer Cadet Training Course',
          si: 'නාවික නිලධාරී කැඩෙට් පුහුණු පාඨමාලාව',
          ta: 'கடற்படை அதிகாரி பயிற்சி நெறி',
        },
        institution: {
          en: 'Naval & Maritime Academy (NMA), Trincomalee',
          si: 'නාවික හා සාගරික විද්‍යාපීඨය, ත්‍රිකුණාමලය',
          ta: 'கடற்படை மற்றும் கடல்சார் அகாடமி, திருகோணமலை',
        },
        year: '1988–1990',
      },
      {
        name: {
          en: 'Fast Attack Craft Tactical Navigation & Gunnery',
          si: 'වේග ප්‍රහාරක යාත්‍රා යාත්‍රණය සහ නාවික අවි පුහුණුව',
          ta: 'வேகத் தாக்குதல் படகு வழிசெலுத்தல் மற்றும் பீரங்கிப் பயிற்சி',
        },
        institution: {
          en: 'Sri Lanka Navy Fleet Training Command, Trincomalee',
          si: 'නාවික හමුදා නෞකා සමූහ පුහුණු මධ්‍යස්ථානය',
          ta: 'இலங்கை கடற்படை பயிற்சித் தலைமையகம், திருகோணமலை',
        },
        year: '1992',
      },
    ],
    medals: ['pwv', 'usp', 'north_east'],
    medalCitationNote: {
      en: 'First Sri Lanka Navy officer posthumously awarded the Parama Weera Vibhushanaya (PWV) for steering his vessel into danger to shield crippled friendly craft and rescue sailors off Mullaitivu.',
      si: 'මුලතිව් මුහුදේදී හානි වූ මිත්‍ර නාවික යාත්‍රා සහ සෙබළුන් ආරක්ෂා කිරීමට සිය යාත්‍රාව ඉදිරියට මෙහෙයවා දිවි පිදූ බැවින් ශ්‍රී ලංකා නාවික හමුදාවේ ප්‍රථම පරම වීර විභූෂණ පදක්කමෙන් පිදුම් ලැබීය.',
      ta: 'முல்லைத்தீவு கடற்பரப்பில் சேதமடைந்த சக படகுகளையும் வீரர்களையும் காக்கத் தன் கப்பலை எதிரிகளின் முன் செலுத்தி உயிர் நீத்தமைக்காக இலங்கை கடற்படையின் முதல் பரம வீர விபூஷணப் பதக்கம் பெற்றார்.',
    },
    earlyLifeAndService: {
      en: 'Educated at Prince of Wales’ College, Moratuwa, Jude Wijethunge joined the Sri Lanka Navy in 1988 and graduated from the Naval and Maritime Academy in Trincomalee. Assigned to the elite 4th Fast Attack Flotilla, he spent years escorting northern sea supply convoys through contested waters.',
      si: 'මොරටුව වේල්ස් කුමර විද්‍යාලයෙන් අධ්‍යාපනය ලැබූ ජූඩ් විජේතුංග 1988 දී ශ්‍රී ලංකා නාවික හමුදාවට එක් විය. ත්‍රිකුණාමලය නාවික විද්‍යාපීඨයෙන් පුහුණුව අවසන් කර 4 වන වේග ප්‍රහාරක බලඝණයට අනුයුක්තව උතුරු මුහුදු සැපයුම් මාර්ග ආරක්ෂා කිරීමේ මෙහෙයුම් රැසකට දායක විය.',
      ta: 'மொரட்டுவ வேல்ஸ் இளவரசர் கல்லூரியில் பயின்ற ஜூட் விஜேதுங்க 1988 இல் இலங்கை கடற்படையில் இணைந்தார். திருகோணமலை கடற்படை அகாடமியில் பயிற்சி பெற்று 4வது வேகத் தாக்குதல் படகுப் பிரிவில் வடக்கு கடல் பாதுகாப்புப் பணிகளில் ஈடுபட்டார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Mullaitivu Sea Rescue & Naval Engagement',
        si: 'මුලතිව් මුහුදු මුදාගැනීමේ සහ නාවික සටන',
        ta: 'முல்லைத்தீவு கடல் மீட்பு மற்றும் கடற்படைச் சமர்',
      },
      location: {
        en: 'Off the Coast of Mullaitivu, Northeastern Waters',
        si: 'මුලතිව් මුහුදු තීරය, ඊසානදිග මුහුද',
        ta: 'முல்லைத்தீவு கடற்பரப்பு, வடகிழக்கு கடல்',
      },
      narrative: {
        en: 'On 19 July 1996, during fierce coastal clashes attempting to reinforce and rescue the besieged Mullaitivu garrison, Lieutenant Commander Wijethunge commanded his Fast Attack Craft straight into waves of enemy suicide boats. Deliberately positioning his craft to intercept an explosive craft aimed at a disabled troop transport, he absorbed the impact at sea, protecting dozens of lives aboard neighboring vessels.',
        si: '1996 ජූලි 19 දින මුලතිව් කඳවුර මුදාගැනීමේ මෙහෙයුමට සහාය වෙමින් සිටි නාවික යාත්‍රා වෙත සතුරු මරාගෙන මැරෙන බෝට්ටු පෙළක් එල්ල වූ අවස්ථාවේ, ලුතිනන් කමාන්ඩර් ජූඩ් විජේතුංග සිය වේග ප්‍රහාරක යාත්‍රාව හරස් කොට සතුරු ප්‍රහාරය තම යාත්‍රාව වෙත හරවා ගනිමින් යාබද හමුදා ප්‍රවාහන නෞකාවේ සිටි සෙබළුන් රැසකගේ ජීවිත බේරාගෙන මහ සයුරේදී දිවි පිදීය.',
        ta: '1996 ஜூலை 19 அன்று முல்லைத்தீவு முகாமை மீட்கச் சென்ற கடற்படைக் கப்பல்களை நோக்கி வந்த எதிரியின் தற்கொலைப் படகுகளைத் தடுத்து நிறுத்தத் தன் வேகத் தாக்குதல் படகை நேரடியாகக் குறுக்கே செலுத்தி பல வீரர்களின் உயிரைக் காத்து கடலில் வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_navy_1796148838852.jpg',
    portraitCropClass: 'object-[50%_12%]',
    galleryImage: '/src/assets/images/gallery_navy_patrol_1796147610444.jpg',
    galleryCaption: {
      en: 'A Fast Attack Craft patrolling the northeastern waters in memory of SLN fallen heroes.',
      si: 'ශ්‍රී ලංකා නාවික හමුදා විරුවන් සිහිගන්වමින් ඊසානදිග මුහුදේ යාත්‍රා කරන මුර යාත්‍රාව.',
      ta: 'இலங்கை கடற்படை வீரர்களின் நினைவாக வடகிழக்கு கடலில் ரோந்து செல்லும் கப்பல்.',
    },
    quote: {
      en: 'He steered between danger and his fleet—turning his vessel into a shield at sea.',
      si: 'ඔහු සිය යාත්‍රාව මහ සයුරේදී සගයන් රකින පලිහක් බවට පත් කළේය.',
      ta: 'கடலில் தன் கப்பலை சக வீரர்களைக் காக்கும் கேடயமாக மாற்றினார்.',
    },
  },
  {
    id: 'tyronne-silvapulle',
    serviceNumber: 'O/01356',
    rank: {
      en: 'Wing Commander',
      si: 'විංග් කමාන්ඩර්',
      ta: 'விங் கமாண்டர்',
    },
    name: {
      en: 'Tyronne Silvapulle',
      si: 'ටිරෝන් සිල්වාපුල්ලේ',
      ta: 'டைரோன் சில்வாபுள்ளே',
    },
    honorificTitle: {
      en: 'No. 9 Attack Helicopter Squadron — First Air Force Hero Awarded PWV',
      si: 'අංක 9 ප්‍රහාරක හෙලිකොප්ටර් බලඝණය — ගුවන් හමුදාවේ ප්‍රථම PWV විරුවා',
      ta: '9வது தாக்குதல் ஹெலிகாப்டர் படைப்பிரிவு — விமானப்படையின் முதல் PWV வீரர்',
    },
    force: 'Air Force',
    regiment: {
      en: 'No. 9 Attack Helicopter Squadron',
      si: 'අංක 9 ප්‍රහාරක හෙලිකොප්ටර් බලඝණය',
      ta: 'எண். 9 தாக்குதல் ஹெலிகாப்டர் படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: 'Mi-24 Combat Gunship Wing — SLAF Hingurakgoda',
      si: 'Mi-24 ප්‍රහාරක හෙලිකොප්ටර් පියාසර අංශය — හිඟුරක්ගොඩ',
      ta: 'Mi-24 தாக்குதல் ஹெலிகாப்டர் பிரிவு — ஹிங்குராக்கொடை',
    },
    enlistmentDate: '1986-07-12',
    dateOfSacrifice: '1999-11-02',
    ageAtSacrifice: 34,
    hometown: {
      village: {
        en: 'Wattala',
        si: 'වත්තල',
        ta: 'வத்தளை',
      },
      city: {
        en: 'Gampaha District',
        si: 'ගම්පහ දිස්ත්‍රික්කය',
        ta: 'கம்பஹா மாவட்டம்',
      },
      province: {
        en: 'Western Province',
        si: 'බස්නාහිර පළාත',
        ta: 'மேல் மாகாணம்',
      },
    },
    school: {
      en: 'St. Joseph’s College, Colombo',
      si: 'ශාන්ත ජෝසප් විද්‍යාලය, කොළඹ',
      ta: 'புனித ஜோசப் கல்லூரி, கொழும்பு',
    },
    courses: [
      {
        name: {
          en: 'Air Force Officer Cadet & Basic Flying Training',
          si: 'ගුවන් හමුදා නිලධාරී කැඩෙට් සහ මූලික පියාසර පුහුණුව',
          ta: 'விமானப்படை அதிகாரி மற்றும் அடிப்படை விமானப் பயிற்சி',
        },
        institution: {
          en: 'Sri Lanka Air Force Academy, China Bay',
          si: 'ශ්‍රී ලංකා ගුවන් හමුදා විද්‍යාපීඨය, චීන වරාය',
          ta: 'இலங்கை விமானப்படை அகாடமி, சீனக் குடா',
        },
        year: '1986–1988',
      },
      {
        name: {
          en: 'Mi-24 Attack Helicopter Conversion & Close Air Support',
          si: 'Mi-24 ප්‍රහාරක හෙලිකොප්ටර් පියාසර සහ සමීප ගුවන් සහාය පුහුණුව',
          ta: 'Mi-24 தாக்குதல் ஹெலிகாப்டர் மற்றும் வான் ஆதரவுப் பயிற்சி',
        },
        institution: {
          en: 'SLAF Base Hingurakgoda / Overseas Technical Wing',
          si: 'ශ්‍රී ලංකා ගුවන් හමුදා හිඟුරක්ගොඩ කඳවුර',
          ta: 'இலங்கை விமானப்படை தளம் ஹிங்குராக்கொடை',
        },
        year: '1995',
      },
    ],
    medals: ['pwv', 'rwp', 'rsp', 'north_east'],
    medalCitationNote: {
      en: 'First Sri Lanka Air Force officer awarded the Parama Weera Vibhushanaya (PWV) alongside RWP and RSP for repeatedly flying low-level gunship passes under intense anti-aircraft fire to protect ground troops.',
      si: 'ප්‍රබල ගුවන් යානා නාශක වෙඩි ප්‍රහාර මධ්‍යයේ පහළ අහසේ පියාසර කරමින් පාබල හමුදා ආරක්ෂා කිරීම උදෙසා ශ්‍රී ලංකා ගුවන් හමුදාවේ ප්‍රථම පරම වීර විභූෂණ පදක්කමෙන් පිදුම් ලැබීය.',
      ta: 'விமான எதிர்ப்புத் தாக்குதல்களுக்கு நடுவே தாழ்வாகப் பறந்து தரைப்படை வீரர்களைப் பாதுகாத்தமைக்காக இலங்கை விமானப்படையின் முதல் பரம வீர விபூஷணப் பதக்கம் பெற்றார்.',
    },
    earlyLifeAndService: {
      en: 'Educated at St. Joseph’s College, Colombo, Tyronne Silvapulle joined the Sri Lanka Air Force in 1986 and trained at China Bay. Widely admired as one of the finest Mi-24 attack helicopter pilots in the No. 9 Squadron, he logged hundreds of combat hours flying emergency casualty evacuations and close air support across the North and East.',
      si: 'කොළඹ ශාන්ත ජෝසප් විද්‍යාලයෙන් අධ්‍යාපනය ලැබූ ටිරෝන් සිල්වාපුල්ලේ 1986 දී ගුවන් හමුදාවට බැඳී චීන වරාය විද්‍යාපීඨයෙන් පියාසර පුහුණුව ලැබීය. අංක 9 ප්‍රහාරක හෙලිකොප්ටර් බලඝණයේ දක්ෂතම නියමුවෙකු වූ ඔහු පාබල සෙබළුන්ට ගුවන් රැකවරණය සැලසීමට පැය සිය ගණනක් පියාසර කළේය.',
      ta: 'கொழும்பு புனித ஜோசப் கல்லூரியின் பழைய மாணவரான டைரோன் சில்வாபுள்ளே, 1986 இல் விமானப்படையில் இணைந்து சீனக் குடாவில் பயிற்சி பெற்றார். எண். 9 படைப்பிரிவின் சிறந்த Mi-24 விமானியாகப் பல நூறு போர் விமானப் பயணங்களை மேற்கொண்டார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Close Air Support Over Weli Oya — Operation Unceasing Waves',
        si: 'වැලිඔය ගුවන් ආරක්ෂක මෙහෙයුම',
        ta: 'வெலிஓயா வான்வழிப் பாதுகாப்பு நடவடிக்கை',
      },
      location: {
        en: 'Weli Oya / Paranthan Airspace, Northern Wanni',
        si: 'වැලිඔය / පරන්තන් ගුවන් කලාපය',
        ta: 'வெலிஓயா / பரந்தன் வான்வெளி',
      },
      narrative: {
        en: 'On 2 November 1999, while providing critical low-altitude close air support to ground units pinned down near Weli Oya, Wing Commander Silvapulle’s Mi-24 gunship drew heavy surface-to-air fire. Rather than pulling away and leaving infantry exposed, he made repeated passes to suppress enemy artillery positions until his helicopter was struck and went down in the Wanni forest.',
        si: '1999 නොවැම්බර් 2 දින වැලිඔය ප්‍රදේශයේදී සතුරු වටලෑමකට ලක්ව සිටි පාබල සෙබළුන්ට සහාය වීම සඳහා අතිශය පහළ මට්ටමින් ගුවන් ප්‍රහාර එල්ල කරමින් සිටියදී, සතුරු ගුවන් යානා නාශක ප්‍රහාර හමුවේ පසුබැසීම ප්‍රතික්ෂේප කළ විංග් කමාන්ඩර් සිල්වාපුල්ලේ සෙබළුන් බේරා ගැනීම සඳහා නැවත නැවතත් පියාසර කළ අවස්ථාවේ යානයට ප්‍රහාරයක් එල්ල වී වන්නි වනාන්තරයට කඩා වැටී දිවි පිදීය.',
        ta: '1999 நவம்பர் 2 அன்று வெலிஓயா பகுதியில் சிக்கியிருந்த தரைப்படை வீரர்களுக்குத் தாழ்வாகப் பறந்து பாதுகாப்பு வழங்கிக் கொண்டிருந்த போது, எதிரிகளின் ஏவுகணைத் தாக்குதலால் ஹெலிகாப்டர் வீழ்ந்ததில் விங் கமாண்டர் சில்வாபுள்ளே வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_airforce_1796148839296.jpg',
    portraitCropClass: 'object-[50%_12%]',
    galleryImage: '/src/assets/images/gallery_airforce_wing_1796147610576.jpg',
    galleryCaption: {
      en: 'Dawn aerial tribute over the reservoirs of the North honoring fallen SLAF aircrew.',
      si: 'දිවි පිදූ ගුවන් හමුදා නියමුවන් සිහිපත් කරන උතුරු අහසේ උදෑසන පියාසැරිය.',
      ta: 'உயிர் நீத்த விமானப்படை வீரர்களின் நினைவாக வடக்கு வான்வெளியில் பறக்கும் காட்சி.',
    },
    quote: {
      en: 'No soldier on the ground was ever left without wings watching overhead.',
      si: 'බිම සටන් වදින කිසිදු සෙබළෙකු අහසින් රැකවරණය නොලබා තනි නොකළේය.',
      ta: 'தரையில் போராடும் எந்த வீரரும் வான் பாதுகாப்பு இன்றித் தனித்து விடப்படவில்லை.',
    },
  },
  {
    id: 'pmn-pushpakumara',
    serviceNumber: 'S/421873',
    rank: {
      en: 'Corporal',
      si: 'කෝප්‍රල්',
      ta: 'கோப்ரல்',
    },
    name: {
      en: 'P.M.N. Pushpakumara',
      si: 'පී.එම්.එන්. පුෂ්පකුමාර',
      ta: 'பி.எம்.என். புஷ்பகுமார',
    },
    honorificTitle: {
      en: 'Gemunu Watch — Final Humanitarian Operation PWV Laureate',
      si: 'ගැමුණු හේවා බලකාය — අවසන් මානුෂීය මෙහෙයුමේ පරම වීර විභූෂණ විරුවා',
      ta: 'கெமுனு ஹேவா படைப்பிரிவு — இறுதி மனிதாபிமான நடவடிக்கையின் PWV வீரர்',
    },
    force: 'Army',
    regiment: {
      en: 'The Gemunu Watch',
      si: 'ගැමුණු හේවා බලකාය',
      ta: 'கெமுனு ஹேவா படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '4th Battalion, The Gemunu Watch (4 GW)',
      si: '4 වන ගැමුණු හේවා බලඇණිය',
      ta: '4வது பட்டாலியன், கெமுனு ஹேவா படைப்பிரிவு',
    },
    enlistmentDate: '2001-08-08',
    dateOfSacrifice: '2009-04-20',
    ageAtSacrifice: 26,
    hometown: {
      village: {
        en: 'Maragahaulpotha',
        si: 'මරගහඋල්පොත',
        ta: 'மரகஹஉல்பொத',
      },
      city: {
        en: 'Monaragala',
        si: 'මොණරාගල',
        ta: 'மொனராகலை',
      },
      province: {
        en: 'Uva Province',
        si: 'ඌව පළාත',
        ta: 'ஊவா மாகாணம்',
      },
    },
    school: {
      en: 'Mahanama National School, Monaragala',
      si: 'මහානාම ජාතික පාසල, මොණරාගල',
      ta: 'மகாநாம தேசிய பாடசாலை, மொனராகலை',
    },
    courses: [
      {
        name: {
          en: 'Basic Infantry Recruit Training',
          si: 'මූලික පාබල ආධුනික පුහුණු පාඨමාලාව',
          ta: 'அடிப்படை காலாட்படை பயிற்சி',
        },
        institution: {
          en: 'Army Recruit Training School, Boossa',
          si: 'යුද හමුදා ආධුනික පුහුණු පාසල, බූස්ස',
          ta: 'இராணுவ ஆட்சேர்ப்பு பயிற்சிப் பள்ளி, பூஸ்ஸ',
        },
        year: '2001',
      },
      {
        name: {
          en: 'Squad Leader & Heavy Weapons Course',
          si: 'ඛණ්ඩ නායක සහ බර අවි පුහුණු පාඨමාලාව',
          ta: 'பிரிவுத் தலைவர் மற்றும் கனரக ஆயுதப் பயிற்சி',
        },
        institution: {
          en: 'Infantry Training Centre, Minneriya',
          si: 'පාබල පුහුණු මධ්‍යස්ථානය, මින්නේරිය',
          ta: 'காலாட்படை பயிற்சி நிலையம், மின்னேரியா',
        },
        year: '2005',
      },
      {
        name: {
          en: 'Built-Up Area & Civilian Rescue Assault Training',
          si: 'නාගරික සටන් සහ සිවිල් ජනතාව මුදාගැනීමේ පුහුණුව',
          ta: 'நகர்ப்புற போர் மற்றும் பொதுமக்கள் மீட்புப் பயிற்சி',
        },
        institution: {
          en: 'Gemunu Watch Regimental Centre, Kuruwita',
          si: 'ගැමුණු හේවා රෙජිමේන්තු මධ්‍යස්ථානය, කුරුවිට',
          ta: 'கெமுனு ஹேவா தலைமையகம், குருவிட்ட',
        },
        year: '2008',
      },
    ],
    medals: ['pwv', 'rsp', 'humanitarian'],
    medalCitationNote: {
      en: 'Posthumously awarded the Parama Weera Vibhushanaya (PWV) and Rana Sura Padakkama for clearing fortified bunkers at Puthumathalan so over 100,000 trapped civilians could cross into safety.',
      si: 'පුදුමාතලන්හිදී සිරවී සිටි සිවිල් වැසියන් ලක්ෂයකට අධික පිරිසක් මුදාගැනීමේ මාවත විවර කිරීම සඳහා සතුරු බංකර නිහඬ කොට දිවි පිදූ වීරත්වය වෙනුවෙන් පරම වීර විභූෂණ සහ රණ ශූර පදක්කම් හිමි විය.',
      ta: 'புதுமாத்தளனில் சிக்கியிருந்த இலட்சக்கணக்கான பொதுமக்களை மீட்பதற்கான பாதையைத் திறக்க எதிரிப் பதுங்குகுழிகளைத் தகர்த்து உயிர் நீத்தமைக்காக பரம வீர விபூஷணம் மற்றும் ரண சூர பதக்கங்கள் வழங்கப்பட்டன.',
    },
    earlyLifeAndService: {
      en: 'Raised in Monaragala in the Uva Province and educated at Mahanama National School, Corporal Pushpakumara enlisted in 2001 in the 4th Battalion, Gemunu Watch. Throughout the 2006–2009 Eastern and Wanni Humanitarian Operations he served as a front-line point section leader renowned for calm courage.',
      si: 'ඌව පළාතේ මොණරාගල උපත ලද පුෂ්පකුමාර, මොණරාගල මහානාම ජාතික පාසලෙන් අධ්‍යාපනය ලබා 2001 දී ගැමුණු හේවා බලකායට එක් විය. නැගෙනහිර සහ වන්නි මානුෂීය මෙහෙයුම්වලදී ඉදිරිපෙළ කණ්ඩායම් නායකයෙකු ලෙස අභීත සේවයක් ඉටු කළේය.',
      ta: 'ஊவா மாகாணத்தின் மொனராகலையில் வளர்ந்த புஷ்பகுமார, மகாநாம தேசிய பாடசாலையில் கல்வி பயின்று 2001 இல் கெமுனு ஹேவா படைப்பிரிவில் இணைந்தார். கிழக்கு மற்றும் வன்னி மனிதாபிமான நடவடிக்கைகளில் முன்னரங்கப் பிரிவுத் தலைவராகப் பணியாற்றினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Puthumathalan Civilian Rescue Breakthrough',
        si: 'පුදුමාතලන් සිවිල් ජනතාව මුදාගැනීමේ මෙහෙයුම',
        ta: 'புதுமாத்தளன் பொதுமக்கள் மீட்பு நடவடிக்கை',
      },
      location: {
        en: 'Puthumathalan Earth Bund, Mullaitivu District',
        si: 'පුදුමාතලන් පස් බැම්ම, මුලතිව් දිස්ත්‍රික්කය',
        ta: 'புதுமாத்தளன் மண் அணை, முல்லைத்தீவு மாவட்டம்',
      },
      narrative: {
        en: 'On 20 April 2009, troops breaching the heavily fortified Puthumathalan earth bund to rescue tens of thousands of trapped civilians were pinned down by interlocking machine-gun bunkers. Voluntarily crawling forward alone under intense fire, Corporal Pushpakumara neutralized three fortified bunkers with grenades and close-range fire, opening the breach before sustaining fatal wounds as thousands of civilians streamed safely across the lagoon.',
        si: '2009 අප්‍රේල් 20 දින පුදුමාතලන් පස් බැම්ම අසල සිරවී සිටි අහිංසක සිවිල් වැසියන් දස දහස් ගණනක් මුදාගැනීමට ඉදිරියට ඇදුණු හමුදා භට පිරිස් වෙත සතුරු බංකර කිහිපයකින් දරුණු ප්‍රහාර එල්ල විය. තනිවම ඉදිරියට බඩගා ගොස් සතුරු බංකර තුනක් විනාශ කර සිවිල් ජනතාවට ආරක්ෂිතව පැමිණීමේ මාවත විවර කර දුන් කෝප්‍රල් පුෂ්පකුමාර සතුරු වෙඩි පහරකින් මව්බිම වෙනුවෙන් දිවි පිදීය.',
        ta: '2009 ஏப்ரல் 20 அன்று புதுமாத்தளன் மண் அணையில் சிக்கியிருந்த பொதுமக்களை மீட்க முன்னேறிய படைகளுக்குப் பலத்த துப்பாக்கிச் சூடு எதிர்ப்பு ஏற்பட்டது. கோப்ரல் புஷ்பகுமார தனியாக முன்னேறி மூன்று எதிரிப் பதுங்குகுழிகளை அழித்துப் பொதுமக்கள் வெளியேறும் வழியைத் திறந்து வைத்து வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_corporal_1796148836324.jpg',
    portraitCropClass: 'object-[50%_18%] scale-[1.15]',
    galleryImage: '/src/assets/images/gallery_vigil_lotus_1796147611353.jpg',
    galleryCaption: {
      en: 'Evening lamps and lotus offerings honoring the Gemunu Watch and Wanni humanitarian rescue.',
      si: 'ගැමුණු හේවා බලකාය සහ වන්නි මානුෂීය මෙහෙයුම සිහිපත් කරන සැඳෑ පහන් පූජාව.',
      ta: 'கெமுனு ஹேவா படைப்பிரிவு மற்றும் வன்னி மீட்பு நடவடிக்கை நினைவு தீபங்கள்.',
    },
    quote: {
      en: 'He opened a corridor of freedom so thousands of families could walk back into safety.',
      si: 'දහස් ගණනක් පවුල්වලට නිදහසේ හුස්ම ගැනීමට ඔහු ජීවිතයෙන් මඟ විවර කළේය.',
      ta: 'ஆயிரக்கணக்கான குடும்பங்கள் பாதுகாப்பாக வெளியேறத் தன் உயிரால் வழி திறந்தார்.',
    },
  },
  {
    id: 'k-g-shantha',
    serviceNumber: 'S/284190',
    rank: {
      en: 'Sergeant',
      si: 'සැරයන්',
      ta: 'சார்ஜென்ட்',
    },
    name: {
      en: 'K.G. Shantha',
      si: 'කේ.ජී. ශාන්ත',
      ta: 'கே.ஜி. சாந்த',
    },
    honorificTitle: {
      en: 'Commando Regiment — Airborne & Combat Assault Specialist',
      si: 'කමාන්ඩෝ රෙජිමේන්තුව — ගුවන් සංක්‍රමණික සහ ප්‍රහාරක විශේෂඥ',
      ta: 'கமாண்டோ படைப்பிரிவு — வான்வழி மற்றும் தாக்குதல் நிபுணர்',
    },
    force: 'Army',
    regiment: {
      en: 'Sri Lanka Army Commando Regiment',
      si: 'ශ්‍රී ලංකා යුද හමුදා කමාන්ඩෝ රෙජිමේන්තුව',
      ta: 'இலங்கை இராணுவ கமாண்டோ படைப்பிரிவு',
    },
    battalionOrUnit: {
      en: '1st Commando Regiment (1 CR)',
      si: '1 වන කමාන්ඩෝ රෙජිමේන්තුව',
      ta: '1வது கமாண்டோ படைப்பிரிவு',
    },
    enlistmentDate: '1993-04-10',
    dateOfSacrifice: '2007-04-11',
    ageAtSacrifice: 33,
    hometown: {
      village: {
        en: 'Baddegama',
        si: 'බද්දේගම',
        ta: 'பத்தேகம',
      },
      city: {
        en: 'Galle District',
        si: 'ගාල්ල දිස්ත්‍රික්කය',
        ta: 'காலி மாவட்டம்',
      },
      province: {
        en: 'Southern Province',
        si: 'දකුණු පළාත',
        ta: 'தென் மாகாணம்',
      },
    },
    school: {
      en: 'Christ Church Boys’ College, Baddegama',
      si: 'ක්‍රිස්තුදේව පිරිමි විද්‍යාලය, බද්දේගම',
      ta: 'கிறிஸ்து தேவ ஆண்கள் கல்லூரி, பத்தேகம',
    },
    courses: [
      {
        name: {
          en: 'Commando Qualification Course (Maroon Beret)',
          si: 'කමාන්ඩෝ සුදුසුකම් පාඨමාලාව',
          ta: 'கமாண்டோ தகுதிப் பயிற்சி நெறி',
        },
        institution: {
          en: 'Commando Regiment Training School, Kuda Oya',
          si: 'කමාන්ඩෝ රෙජිමේන්තු පුහුණු පාසල, කුඩාඔය',
          ta: 'கமாண்டோ படைப்பிரிவு பயிற்சிப் பள்ளி, குடாஓயா',
        },
        year: '1994',
      },
      {
        name: {
          en: 'Basic & Tactical Parachute (Airborne) Course',
          si: 'පැරෂුට් සහ ගුවන් සංක්‍රමණික පුහුණු පාඨමාලාව',
          ta: 'பாராசூட் மற்றும் வான்வழித் தாக்குதல் பயிற்சி',
        },
        institution: {
          en: 'SLAF Parachute Training School, Ampara',
          si: 'ගුවන් හමුදා පැරෂුට් පුහුණු පාසල, අම්පාර',
          ta: 'விமானப்படை பாராசூட் பயிற்சிப் பள்ளி, அம்பாறை',
        },
        year: '1996',
      },
      {
        name: {
          en: 'Small Team Night Raid & Hostage Rescue',
          si: 'කුඩා කණ්ඩායම් රාත්‍රී ප්‍රහාරක සහ ප්‍රාණ ඇපකරුවන් මුදාගැනීමේ පාඨමාලාව',
          ta: 'இரவு நேரத் தாக்குதல் மற்றும் பிணைக்கைதி மீட்புப் பயிற்சி',
        },
        institution: {
          en: 'Commando Training Wing, Ganemulla / Uva Kuda Oya',
          si: 'කමාන්ඩෝ පුහුණු අංශය, ගණේමුල්ල / ඌව කුඩාඔය',
          ta: 'கமாண்டோ பயிற்சிப் பிரிவு, கணேமுல்ல / குடாஓயா',
        },
        year: '2001',
      },
    ],
    medals: ['wwv', 'rwp', 'rsp', 'humanitarian'],
    medalCitationNote: {
      en: 'Decorated with the Weera Wickrama Vibhushanaya (WWV), RWP, and RSP for leading daring commando raids across Eastern strongholds including Thoppigala.',
      si: 'තොප්පිගල ඇතුළු නැගෙනහිර මෙහෙයුම්වලදී කමාන්ඩෝ කණ්ඩායම් මෙහෙයවමින් දැක්වූ නිර්භීතභාවය වෙනුවෙන් වීර වික්‍රම විභූෂණය, රණ වික්‍රම සහ රණ ශූර පදක්කම් පිරිනමන ලදී.',
      ta: 'தொப்பிக்கல உள்ளிட்ட கிழக்கு நடவடிக்கைகளில் கமாண்டோ அணிகளை வழிநடத்தியதற்காக வீர விக்ரம விபூஷணம், ரண விக்ரம, ரண சூர பதக்கங்கள் வழங்கப்பட்டன.',
    },
    earlyLifeAndService: {
      en: 'Born in Baddegama, Galle, Sergeant K.G. Shantha earned the coveted Maroon Beret at Kuda Oya in 1994 after completing one of the toughest endurance regimens in the region. He served across Jaffna, Vavuniya, and the Eastern Province for over 14 years.',
      si: 'ගාල්ල බද්දේගම උපත ලද සැරයන් කේ.ජී. ශාන්ත 1994 දී ඌව කුඩාඔය කමාන්ඩෝ පුහුණු පාසලෙන් අතිශය දුෂ්කර පුහුණුව නිම කර කමාන්ඩෝ හිස්වැසුම දිනාගත්තේය. වසර 14කට අධික කාලයක් උතුරු හා නැගෙනහිර ක්‍රියාන්විත රැසක සේවය කළේය.',
      ta: 'காலி பத்தேகமவில் பிறந்த சார்ஜென்ட் சாந்த, 1994 இல் குடாஓயாவில் கடுமையான பயிற்சியை முடித்து கமாண்டோ படைப்பிரிவில் இணைந்தார். 14 ஆண்டுகளுக்கு மேலாக வடக்கு மற்றும் கிழக்கு நடவடிக்கைகளில் பணியாற்றினார்.',
    },
    circumstancesOfSacrifice: {
      operation: {
        en: 'Eastern Liberation — Thoppigala Ridge Offensive',
        si: 'නැගෙනහිර මානුෂීය මෙහෙයුම — තොප්පිගල කඳු වැටිය',
        ta: 'கிழக்கு மீட்பு நடவடிக்கை — தொப்பிக்கல மலைத்தொடர் சமர்',
      },
      location: {
        en: 'Thoppigala (Baron’s Cap) Sector, Batticaloa District',
        si: 'තොප්පිගල කලාපය, මඩකලපුව දිස්ත්‍රික්කය',
        ta: 'தொப்பிக்கல பகுதி, மட்டக்களப்பு மாவட்டம்',
      },
      narrative: {
        en: 'During the arduous advance through rocky caves and dense thorn jungle toward the Thoppigala stronghold in April 2007, Sergeant Shantha led his eight-man commando squad to flank an entrenched mortar position. Drawing fire onto himself during the ascent, he disabled the emplacement with a close-range charge before falling in action.',
        si: '2007 අප්‍රේල් මාසයේ තොප්පිගල කඳු වැටිය අත්පත් කරගැනීමේ දුෂ්කර මෙහෙයුම අතරතුර, ගල් ගුහා සහ ඝන වනාන්තරය මැදින් සතුරු මෝටාර් ස්ථානයක් වටලා පහර දීමට සිය අට දෙනාගේ කමාන්ඩෝ කණ්ඩායම මෙහෙයවූ සැරයන් ශාන්ත, එම සතුරු බලකොටුව අඩපණ කරමින් සිටියදී මව්බිම වෙනුවෙන් දිවි පිදීය.',
        ta: '2007 ஏப்ரல் மாதம் தொப்பிக்கல பாறைக் குகைகள் மற்றும் அடர் காடுகளுக்கு ஊடாக முன்னேறிய போது, எதிரியின் மோட்டார் தாக்குதல் தளத்தை முறியடிக்கத் தன் 8 பேர் கொண்ட கமாண்டோ அணியை வழிநடத்தித் தாக்குதல் நடத்தி வீரமரணம் அடைந்தார்.',
      },
    },
    portraitImage: '/src/assets/images/hero_portrait_commando_1796148838406.jpg',
    portraitCropClass: 'object-[50%_12%] scale-105',
    galleryImage: '/src/assets/images/gallery_medals_tribute_1796147611162.jpg',
    galleryCaption: {
      en: 'Honoring the Maroon Berets of the Sri Lanka Army Commando Regiment.',
      si: 'ශ්‍රී ලංකා යුද හමුදා කමාන්ඩෝ රෙජිමේන්තුවේ වීරෝදාර සෙබළුන්ට උපහාර.',
      ta: 'இலங்கை இராணுவ கமாண்டோ படைப்பிரிவு வீரர்களுக்கான அஞ்சலி.',
    },
    quote: {
      en: 'Nothing is impossible—the spirit carried across every ridge and forest.',
      si: 'කළ නොහැක්කක් නොමැත — සෑම කඳු වැටියකම රැව් දුන් කමාන්ඩෝ ජීව ගුණය.',
      ta: 'முடியாதது எதுவுமில்லை — ஒவ்வொரு மலைத்தொடரிலும் எதிரொலித்த கமாண்டோ உணர்வு.',
    },
  },
  ...HEROES_EXTENDED,
  ...HEROES_POLICE,
  ...HEROES_HISTORICAL,
  ...HEROES_REGIMENTAL_ARCHIVE,
];
