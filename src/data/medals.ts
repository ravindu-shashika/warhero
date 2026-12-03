import type { Medal, MedalId } from '../types/memorial';

export const MEDALS: Record<MedalId, Medal> = {
  pwv: {
    id: 'pwv',
    code: 'PWV',
    metalTone: 'gold',
    ribbonColors: ['#5C1212', '#C69839', '#5C1212'],
    tierLabel: {
      en: 'Highest Valor Decoration',
      si: 'උත්තම වීරත්ව පදක්කම',
      ta: 'உயர்நிலை வீர விருது',
    },
    name: {
      en: 'Parama Weera Vibhushanaya (PWV)',
      si: 'පරම වීර විභූෂණය (PWV)',
      ta: 'பரம வீர விபூஷணம் (PWV)',
    },
    meaning: {
      en: 'Decoration of Supreme Heroism',
      si: 'උතුම්ම වීරත්වයේ අභිෂේකය',
      ta: 'உன்னத வீரத்தின் அலங்காரம்',
    },
    description: {
      en: 'Sri Lanka’s highest military decoration for gallantry, awarded for individual acts of supreme heroism and self-sacrifice in the face of the enemy above and beyond the call of duty.',
      si: 'සතුරා ඉදිරියේදී තම ජීවිතය පවා නොතකා දැක්වූ අසමසම වීරත්වය සහ ආත්ම පරිත්‍යාගය වෙනුවෙන් පිරිනමනු ලබන ශ්‍රී ලංකාවේ ඉහළම යුද සම්මානයයි.',
      ta: 'கடமையின் எல்லைக்கு அப்பால் எதிரியின் முன் காட்டிய தன்னலமற்ற உச்சபட்ச வீரத்திற்காக வழங்கப்படும் இலங்கையின் மிக உயர்ந்த இராணுவ விருது.',
    },
  },
  wwv: {
    id: 'wwv',
    code: 'WWV',
    metalTone: 'silver',
    ribbonColors: ['#7F1D1D', '#FFFFFF', '#7F1D1D'],
    tierLabel: {
      en: 'Gallantry Decoration',
      si: 'වීරත්ව පදක්කම',
      ta: 'துணிச்சல் விருது',
    },
    name: {
      en: 'Weera Wickrama Vibhushanaya (WWV)',
      si: 'වීර වික්‍රම විභූෂණය (WWV)',
      ta: 'வீர விக்ரம விபூஷணம் (WWV)',
    },
    meaning: {
      en: 'Decoration of Heroic Courage',
      si: 'වීරෝදාර නිර්භීතභාවයේ සම්මානය',
      ta: 'வீர தீர துணிச்சல் விருது',
    },
    description: {
      en: 'Awarded to officers and soldiers of the armed forces for conspicuous acts of gallantry and resolute leadership under direct enemy fire.',
      si: 'සතුරු ප්‍රහාර මධ්‍යයේ දැක්වූ විශිෂ්ට නිර්භීතභාවය සහ නායකත්වය උදෙසා ත්‍රිවිධ හමුදා සාමාජිකයන්ට පිරිනමනු ලබන උසස් සම්මානයකි.',
      ta: 'எதிரிகளின் நேரடித் தாக்குதலின் கீழ் காட்டிய தனித்துவமான துணிச்சல் மற்றும் தலைமைத்துவத்திற்காக வழங்கப்படும் உயர் விருது.',
    },
  },
  rwp: {
    id: 'rwp',
    code: 'RWP',
    metalTone: 'silver',
    ribbonColors: ['#8B1E1E', '#EAB308', '#1E3A8A', '#EAB308', '#8B1E1E'],
    tierLabel: {
      en: 'Combat Valor Medal',
      si: 'සටන් වීරත්ව පදක්කම',
      ta: 'போர்க்கள வீரப் பதக்கம்',
    },
    name: {
      en: 'Rana Wickrama Padakkama (RWP)',
      si: 'රණ වික්‍රම පදක්කම (RWP)',
      ta: 'ரண விக்ரம பதக்கம் (RWP)',
    },
    meaning: {
      en: 'Combat Gallantry Medal',
      si: 'රණබිමේ වික්‍රමාන්විත පදක්කම',
      ta: 'போர்க்கள தீரப் பதக்கம்',
    },
    description: {
      en: 'Conferred for individual or collective acts of bravery in the face of the enemy during active combat operations.',
      si: 'ක්‍රියාන්විත සේවයේදී සතුරාට මුහුණ දෙමින් දැක්වූ වික්‍රමාන්විත නිර්භීතභාවය වෙනුවෙන් පිරිනමනු ලබන පදක්කමයි.',
      ta: 'நேரடிப் போர் நடவடிக்கைகளின் போது எதிரிக்கு எதிராகக் காட்டிய துணிச்சலான செயல்களுக்காக வழங்கப்படும் பதக்கம்.',
    },
  },
  rsp: {
    id: 'rsp',
    code: 'RSP',
    metalTone: 'bronze',
    ribbonColors: ['#14532D', '#F59E0B', '#7F1D1D'],
    tierLabel: {
      en: 'Combat Bravery Medal',
      si: 'සටන් නිර්භීත පදක්කම',
      ta: 'போர் துணிச்சல் பதக்கம்',
    },
    name: {
      en: 'Rana Sura Padakkama (RSP)',
      si: 'රණ ශූර පදක්කම (RSP)',
      ta: 'ரண சூர பதக்கம் (RSP)',
    },
    meaning: {
      en: 'Combat Bravery & Devotion Medal',
      si: 'රණබිමේ ශූරත්ව පදක්කම',
      ta: 'போர்க்கள சாகசப் பதக்கம்',
    },
    description: {
      en: 'Awarded to service personnel who display distinguished courage, steadfast determination, and selfless conduct in combat zones.',
      si: 'සටන් කලාපවලදී දැක්වූ ධෛර්යය, කැපවීම සහ නිර්භීත ක්‍රියාකාරකම් අගයමින් පිරිනමනු ලබන පදක්කමකි.',
      ta: 'போர் பகுதிகளில் காட்டிய உறுதி, அர்ப்பணிப்பு மற்றும் துணிச்சலான செயல்பாடுகளுக்காக வழங்கப்படும் பதக்கம்.',
    },
  },
  vsv: {
    id: 'vsv',
    code: 'VSV',
    metalTone: 'gold',
    ribbonColors: ['#1E3A8A', '#C69839', '#7F1D1D'],
    tierLabel: {
      en: 'Distinguished Senior Service',
      si: 'විශිෂ්ට සේවා සම්මානය',
      ta: 'சிறப்புச் சேவை அலங்காரம்',
    },
    name: {
      en: 'Vishishta Seva Vibhushanaya (VSV)',
      si: 'විශිෂ්ට සේවා විභූෂණය (VSV)',
      ta: 'விசிஷ்ட சேவா விபூஷணம் (VSV)',
    },
    meaning: {
      en: 'Distinguished Service Decoration',
      si: 'විශිෂ්ට හමුදා සේවා විභූෂණය',
      ta: 'மேன்மைமிகு சேவை விருது',
    },
    description: {
      en: 'Awarded to senior officers for at least 25 years of unblemished, exceptional service and strategic leadership across Sri Lanka’s Armed Forces.',
      si: 'වසර 25කට නොඅඩු කාලයක් ත්‍රිවිධ හමුදාවේ නොකැළැල් සහ විශිෂ්ට නායකත්ව සේවයක් ඉටු කළ ජ්‍යෙෂ්ඨ නිලධාරීන් වෙත පිරිනමනු ලැබේ.',
      ta: 'ஆயுதப்படைகளில் குறைந்தது 25 ஆண்டுகள் மாசற்ற மற்றும் சிறப்பான தலைமைத்துவ சேவை வழங்கிய மூத்த அதிகாரிகளுக்கு வழங்கப்படுகிறது.',
    },
  },
  usp: {
    id: 'usp',
    code: 'USP',
    metalTone: 'silver',
    ribbonColors: ['#292524', '#C69839', '#292524'],
    tierLabel: {
      en: 'Meritorious Service',
      si: 'උත්තම සේවා පදක්කම',
      ta: 'சிறப்புச் சேவைப் பதக்கம்',
    },
    name: {
      en: 'Utthama Seva Padakkama (USP)',
      si: 'උත්තම සේවා පදක්කම (USP)',
      ta: 'உத்தம சேவா பதக்கம் (USP)',
    },
    meaning: {
      en: 'Meritorious Service Medal',
      si: 'උතුම් කැපවුණු සේවා පදක්කම',
      ta: 'உன்னத சேவைப் பதக்கம்',
    },
    description: {
      en: 'Conferred in recognition of 15 years or more of loyal, disciplined, and valuable service of high character.',
      si: 'වසර 15කට නොඅඩු කාලයක් විනයගරුක හා ප්‍රශංසනීය සේවයක් ඉටු කළ නිලධාරීන් සහ සෙසු නිලයන් වෙත පිරිනමනු ලැබේ.',
      ta: '15 ஆண்டுகள் அல்லது அதற்கு மேல் ஒழுக்கமும் அர்ப்பணிப்பும் கொண்ட சிறந்த சேவைக்காக வழங்கப்படும் பதக்கம்.',
    },
  },
  slp_gallantry: {
    id: 'slp_gallantry',
    code: 'PWV-P',
    metalTone: 'gold',
    ribbonColors: ['#0F294A', '#C69839', '#8D153A', '#C69839', '#0F294A'],
    tierLabel: {
      en: 'Police Gallantry Decoration',
      si: 'පොලිස් වීරත්ව පදක්කම',
      ta: 'காவல்துறை வீரப் பதக்கம்',
    },
    name: {
      en: 'Sri Lanka Police Weeratha Vibhushanaya',
      si: 'ශ්‍රී ලංකා පොලිස් වීරතා විභූෂණය',
      ta: 'இலங்கை காவல்துறை வீரதா விபூஷணம்',
    },
    meaning: {
      en: 'Police Heroism & Valor Decoration',
      si: 'පොලිස් වීරෝදාර සේවා අභිෂේකය',
      ta: 'காவல்துறை உன்னத வீர விருது',
    },
    description: {
      en: 'Awarded to Sri Lanka Police and Special Task Force (STF) officers for conspicuous bravery, selfless duty, and supreme sacrifice in defending civilians and national security.',
      si: 'සිවිල් ජනතාව සහ ජාතික ආරක්ෂාව රැකගැනීම වෙනුවෙන් අසමසම නිර්භීතභාවය සහ ආත්ම පරිත්‍යාගය දැක්වූ ශ්‍රී ලංකා පොලිස් සහ විශේෂ කාර්ය බලකා (STF) නිලධාරීන්ට පිරිනමනු ලබන උත්තම සම්මානයයි.',
      ta: 'பொதுமக்களையும் தேசிய பாதுகாப்பையும் காக்கத் தம் உயிரைப் பொருட்படுத்தாது துணிச்சலாகச் செயலாற்றிய இலங்கை காவல்துறை மற்றும் விசேட அதிரடிப்படை (STF) அதிகாரிகளுக்கு வழங்கப்படும் உயரிய விருது.',
    },
  },
  purna_bhumi: {
    id: 'purna_bhumi',
    code: 'PBP',
    metalTone: 'bronze',
    ribbonColors: ['#78350F', '#D97706', '#14532D'],
    tierLabel: {
      en: 'Operational Campaign Medal',
      si: 'මෙහෙයුම් සේවා පදක්කම',
      ta: 'படை நடவடிக்கை பதக்கம்',
    },
    name: {
      en: 'Purna Bhumi Padakkama',
      si: 'පූර්ණ භූමි පදක්කම',
      ta: 'பூர்ண பூமி பதக்கம்',
    },
    meaning: {
      en: 'Territorial Integrity Campaign Medal',
      si: 'දේශයේ භෞමික අඛණ්ඩතාව සුරැකීමේ පදක්කම',
      ta: 'நாட்டின் ஒருமைப்பாடு பாதுகாப்பு பதக்கம்',
    },
    description: {
      en: 'Awarded to personnel who actively served in operational areas defending Sri Lanka’s sovereignty and territorial integrity.',
      si: 'ශ්‍රී ලංකාවේ භෞමික අඛණ්ඩතාව සහ ස්වෛරීභාවය ආරක්ෂා කිරීමේ මෙහෙයුම් ප්‍රදේශවල ක්‍රියාකාරීව සේවය කළ රණවිරුවන්ට පිරිනමන ලදී.',
      ta: 'இலங்கையின் இறையாண்மை மற்றும் ஆட்புல ஒருமைப்பாட்டைப் பாதுகாக்கும் போர் நடவடிக்கைகளில் பங்கேற்ற வீரர்களுக்கு வழங்கப்பட்டது.',
    },
  },
  north_east: {
    id: 'north_east',
    code: 'NEOM',
    metalTone: 'bronze',
    ribbonColors: ['#3F6212', '#F59E0B', '#991B1B'],
    tierLabel: {
      en: 'Campaign Service Medal',
      si: 'උතුරු නැගෙනහිර මෙහෙයුම් පදක්කම',
      ta: 'வடக்கு-கிழக்கு நடவடிக்கை பதக்கம்',
    },
    name: {
      en: 'North and East Operations Medal',
      si: 'උතුරු සහ නැගෙනහිර මෙහෙයුම් පදක්කම',
      ta: 'வடக்கு மற்றும் கிழக்கு நடவடிக்கைப் பதக்கம்',
    },
    meaning: {
      en: 'Northern & Eastern Theatre Service',
      si: 'උතුරු නැගෙනහිර ක්‍රියාන්විත සේවා පදක්කම',
      ta: 'வடக்கு கிழக்கு கள சேவைப் பதக்கம்',
    },
    description: {
      en: 'Recognizes sustained operational duty during the Northern and Eastern provinces military campaigns.',
      si: 'උතුරු සහ නැගෙනහිර පළාත්වල පැවති ක්‍රියාන්විත මෙහෙයුම්වලදී දැක්වූ අඛණ්ඩ සේවය අගයමින් පිරිනමන ලදී.',
      ta: 'வடக்கு மற்றும் கிழக்கு மாகாணங்களில் நடைபெற்ற இராணுவ நடவடிக்கைகளில் தொடர்ந்து பணியாற்றியதை கௌரவிக்கும் பதக்கம்.',
    },
  },
  humanitarian: {
    id: 'humanitarian',
    code: 'HOM',
    metalTone: 'silver',
    ribbonColors: ['#1E40AF', '#FFFFFF', '#991B1B', '#EAB308'],
    tierLabel: {
      en: 'Campaign Medal (2006–2009)',
      si: 'මානුෂීය මෙහෙයුම් පදක්කම',
      ta: 'மனிதாபிமான நடவடிக்கைப் பதக்கம்',
    },
    name: {
      en: 'East & Wanni Humanitarian Operations Medal',
      si: 'නැගෙනහිර සහ වන්නි මානුෂීය මෙහෙයුම් පදක්කම',
      ta: 'கிழக்கு மற்றும் வன்னி மனிதாபிமான நடவடிக்கைப் பதக்கம்',
    },
    meaning: {
      en: 'Humanitarian Liberation Operations',
      si: 'මානුෂීය මුදාගැනීමේ මෙහෙයුම් සේවය',
      ta: 'மனிதாபிமான மீட்பு நடவடிக்கை',
    },
    description: {
      en: 'Awarded to members of the Armed Forces who served in the Eastern and Northern (Wanni) humanitarian operations between 2006 and 2009.',
      si: '2006 සිට 2009 දක්වා නැගෙනහිර සහ වන්නි මානුෂීය මෙහෙයුම්වලදී සිවිල් ජනතාව මුදාගැනීමට සහ රට එක්සේසත් කිරීමට දායක වූ රණවිරුවන්ට පිරිනමන ලදී.',
      ta: '2006 முதல் 2009 வரை கிழக்கு மற்றும் வன்னி மனிதாபிமான நடவடிக்கைகளில் பணியாற்றிய ஆயுதப்படை வீரர்களுக்கு வழங்கப்பட்டது.',
    },
  },
};

export const MEDAL_LIST: Medal[] = Object.values(MEDALS);
