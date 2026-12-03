import type { ForceBranch, Language } from '../types/memorial';

export interface UIStrings {
  brandTitle: string;
  nav: {
    home: string;
    honorRoll: string;
    medals: string;
    tributeWall: string;
    primaryCta: string;
  };
  ribbon: {
    archivalNote: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    exploreCta: string;
    galleryCta: string;
    monumentCaption: string;
    badgesTitle: string;
    metrics: {
      forcesTitle: string;
      forcesValue: string;
      profilesTitle: string;
      profilesValue: string;
      medalsTitle: string;
      medalsValue: string;
      languagesTitle: string;
      languagesValue: string;
    };
  };
  honorRoll: {
    kicker: string;
    title: string;
    subtitle: string;
    featuredSubtitle: string;
    searchPlaceholder: string;
    selectForce: string;
    allForces: string;
    army: string;
    navy: string;
    airForce: string;
    police: string;
    regimentFilterAll: string;
    resultsCount: string;
    noResults: string;
    resetFilters: string;
    readBiography: string;
    enlistedLabel: string;
    sacrificeLabel: string;
    hometownLabel: string;
    schoolLabel: string;
    viewMoreCta: string;
    backToHome: string;
    paginationPrev: string;
    paginationNext: string;
    paginationStatus: string;
  };
  pages: {
    sectionsKicker: string;
    sectionsTitle: string;
    medalsCardCta: string;
    tributeCardCta: string;
    tributeSummary: string;
    medalsSummary: string;
  };
  dossier: {
    close: string;
    previousHero: string;
    nextHero: string;
    serviceNumber: string;
    forceBranch: string;
    regimentUnit: string;
    enlistmentDate: string;
    sacrificeDate: string;
    serviceTime: string;
    ageAtSacrifice: string;
    yearSingular: string;
    years: string;
    monthSingular: string;
    months: string;
    hometownTitle: string;
    schoolTitle: string;
    coursesTitle: string;
    earlyLifeTitle: string;
    sacrificeTitle: string;
    operationLabel: string;
    locationLabel: string;
    medalsTitle: string;
    citationNoteTitle: string;
    backToRoll: string;
  };
  medalsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    meaningLabel: string;
  };
  tributeSection: {
    kicker: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    recentTributesTitle: string;
  };
  footer: {
    dedication: string;
    backToTop: string;
  };
}

export const FORCE_LABELS: Record<ForceBranch, Record<Language, string>> = {
  Army: {
    en: 'Sri Lanka Army',
    si: 'ශ්‍රී ලංකා යුද හමුදාව',
    ta: 'இலங்கை இராணுவம்',
  },
  Navy: {
    en: 'Sri Lanka Navy',
    si: 'ශ්‍රී ලංකා නාවික හමුදාව',
    ta: 'இலங்கை கடற்படை',
  },
  'Air Force': {
    en: 'Sri Lanka Air Force',
    si: 'ශ්‍රී ලංකා ගුවන් හමුදාව',
    ta: 'இலங்கை விமானப்படை',
  },
  Police: {
    en: 'Sri Lanka Police',
    si: 'ශ්‍රී ලංකා පොලිසිය',
    ta: 'இலங்கை காவல்துறை',
  },
};

export const UI_TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    brandTitle: 'Sri Lanka War Heroes',
    nav: {
      home: 'Home',
      honorRoll: 'Honor Roll',
      medals: 'Medals & Honors',
      tributeWall: 'Tribute Wall',
      primaryCta: 'Leave a Tribute',
    },
    ribbon: {
      archivalNote: 'Honoring Our Fallen Heroes · Army · Navy · Air Force · Police',
      languageLabel: 'Language',
    },
    hero: {
      kicker: 'Sri Lankan Armed Forces & Police Tribute',
      headline: 'In Eternal Honor of Those Who Gave All',
      subheadline:
        'Honoring and preserving the full life stories, military and police training, regimental service, gallantry medals, and supreme sacrifices of Sri Lanka’s fallen heroes.',
      exploreCta: 'Explore Honor Roll',
      galleryCta: 'Medals & Honors',
      monumentCaption: 'Stone memorial plinth and ceremonial tribute monument in eternal remembrance.',
      badgesTitle: 'Official Insignia of Sri Lanka’s Forces',
      metrics: {
        forcesTitle: 'Security Services',
        forcesValue: '04 Branches',
        profilesTitle: 'Documented Dossiers',
        profilesValue: '169 Heroes',
        medalsTitle: 'Valor Decorations',
        medalsValue: '10 Medals',
        languagesTitle: 'Memorial Languages',
        languagesValue: 'EN · සිං · தமி',
      },
    },
    honorRoll: {
      kicker: '01. Biographical Service Records',
      title: 'The Roll of Honor',
      subtitle:
        'Select any hero to examine their complete service record: hometown and school, enlistment date, completed military or police courses, regiment or unit, valor medals, and the circumstances of their sacrifice.',
      featuredSubtitle:
        'A featured selection from the national archive of fallen Armed Forces and Police heroes. Open the complete Honor Roll to search and filter all {count} documented biographies.',
      searchPlaceholder: 'Search by name, regiment, school, or hometown...',
      selectForce: 'Select Force',
      allForces: 'All Forces',
      army: 'Sri Lanka Army',
      navy: 'Sri Lanka Navy',
      airForce: 'Sri Lanka Air Force',
      police: 'Sri Lanka Police',
      regimentFilterAll: 'All Regiments & Units',
      resultsCount: 'Showing {count} service records',
      noResults: 'No hero records match the selected filters.',
      resetFilters: 'Reset Filters',
      readBiography: 'Read Full Biography',
      enlistedLabel: 'Enlisted',
      sacrificeLabel: 'Fell in Action',
      hometownLabel: 'Hometown',
      schoolLabel: 'School',
      viewMoreCta: 'View More ({count} Heroes)',
      backToHome: 'Return to Home',
      paginationPrev: 'Previous',
      paginationNext: 'Next',
      paginationStatus: 'Page {current} of {total}',
    },
    pages: {
      sectionsKicker: 'Memorial Sections',
      sectionsTitle: 'Explore Valor Decorations & Remembrance Wall',
      medalsCardCta: 'Open Medals & Honors Page',
      tributeCardCta: 'Open Tribute Wall Page',
      medalsSummary:
        'Inspect Sri Lanka’s highest gallantry orders, campaign clasps, and Police valor honors in full detail.',
      tributeSummary:
        'Read heartfelt messages from across the nation and inscribe your own note of remembrance.',
    },
    dossier: {
      close: 'Close Dossier',
      previousHero: 'Previous Hero',
      nextHero: 'Next Hero',
      serviceNumber: 'Service Number',
      forceBranch: 'Service Branch',
      regimentUnit: 'Regiment / Unit',
      enlistmentDate: 'Date of Enlistment',
      sacrificeDate: 'Date of Ultimate Sacrifice',
      serviceTime: 'Service Time',
      ageAtSacrifice: 'Age at Sacrifice',
      yearSingular: 'year',
      years: 'years',
      monthSingular: 'month',
      months: 'months',
      hometownTitle: 'Village, City & Province',
      schoolTitle: 'Alma Mater / School Attended',
      coursesTitle: 'Service Training & Courses Completed',
      earlyLifeTitle: 'Early Life & Service Record',
      sacrificeTitle: 'Circumstances of Ultimate Sacrifice',
      operationLabel: 'Operation / Duty',
      locationLabel: 'Location',
      medalsTitle: 'Medals & Gallantry Decorations',
      citationNoteTitle: 'Official Valor Citation Summary',
      backToRoll: 'Return to Honor Roll',
    },
    medalsSection: {
      kicker: '02. Orders & Decorations',
      title: 'Medals of Valor & Distinguished Service',
      subtitle:
        'An illustrated guide to the gallantry and campaign medals awarded by the Democratic Socialist Republic of Sri Lanka to recognize extraordinary courage across the Armed Forces and Police.',
      meaningLabel: 'Citation Meaning',
    },
    tributeSection: {
      kicker: '03. Eternal Remembrance',
      title: 'Inscribe a Message of Tribute',
      subtitle:
        'Share a respectful message honoring the courage, devotion, and ultimate sacrifice of Sri Lanka’s fallen Armed Forces and Police heroes.',
      formTitle: 'Inscribe a Message of Remembrance',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Kasun Perera',
      cityLabel: 'City or Town',
      cityPlaceholder: 'e.g. Kandy, Colombo, Jaffna',
      messageLabel: 'Tribute Message',
      messagePlaceholder: 'Write a respectful note honoring their courage and service...',
      submitButton: 'Post Tribute',
      recentTributesTitle: 'Community Remembrance Wall',
    },
    footer: {
      dedication: 'Dedicated to the enduring memory of all Sri Lankan Armed Forces and Police heroes who laid down their lives for the nation.',
      backToTop: 'Back to Top',
    },
  },
  si: {
    brandTitle: 'ශ්‍රී ලංකා රණවිරුවෝ',
    nav: {
      home: 'මුල් පිටුව',
      honorRoll: 'රණවිරු නාමාවලිය',
      medals: 'පදක්කම් විස්තර',
      tributeWall: 'උපහාර පවුර',
      primaryCta: 'උපහාරයක් තබන්න',
    },
    ribbon: {
      archivalNote: 'ශ්‍රී ලංකා රණවිරු උපහාරය · යුද · නාවික · ගුවන් · පොලිස්',
      languageLabel: 'භාෂාව',
    },
    hero: {
      kicker: 'ශ්‍රී ලංකා ත්‍රිවිධ හමුදා සහ පොලිස් රණවිරු උපහාරය',
      headline: 'මව්බිම වෙනුවෙන් දිවි පිදූ විරුවන්ට සදාතනික ගෞරවය',
      subheadline:
        'ශ්‍රී ලංකාවේ ත්‍රිවිධ හමුදා සහ පොලිස් වීරෝදාර රණවිරුවන්ගේ ජීවන තොරතුරු, පුහුණු පාඨමාලා, රෙජිමේන්තු සේවය, ලැබූ පදක්කම් සහ මව්බිම වෙනුවෙන් දිවි පිදූ ආකාරය ගෞරවයෙන් සිහිපත් කරන වෙබ් අඩවියයි.',
      exploreCta: 'රණවිරු නාමාවලිය බලන්න',
      galleryCta: 'පදක්කම් විස්තර',
      monumentCaption: 'දිවි පිදූ රණවිරුවන් සදාතනිකව සිහිපත් කරන ශෛලමය ස්මාරකය.',
      badgesTitle: 'ශ්‍රී ලංකා ආරක්ෂක අංශවල නිල ලාංඡන',
      metrics: {
        forcesTitle: 'ආරක්ෂක අංශ',
        forcesValue: 'අංශ 04',
        profilesTitle: 'සම්පූර්ණ විස්තර',
        profilesValue: 'විරුවන් 169',
        medalsTitle: 'ගෞරව පදක්කම්',
        medalsValue: 'පදක්කම් 10',
        languagesTitle: 'භාෂා ත්‍රිත්වය',
        languagesValue: 'EN · සිං · தமி',
      },
    },
    honorRoll: {
      kicker: '01. සම්පූර්ණ සේවා හා ජීවන වාර්තා',
      title: 'ගෞරවනීය රණවිරු නාමාවලිය',
      subtitle:
        'රණවිරුවෙකු තෝරා ඔවුන්ගේ උපන් ගම, පාසල, සේවයට බැඳුණු දිනය, සම්පූර්ණ කළ පාඨමාලා, රෙජිමේන්තුව, ලැබූ පදක්කම් සහ මව්බිම වෙනුවෙන් දිවි පිදූ ආකාරය පිළිබඳ සම්පූර්ණ විස්තරය කියවන්න.',
      featuredSubtitle:
        'රණවිරු ලේඛනාගාරයේ ප්‍රධාන විරුවන් කිහිපදෙනෙකු මෙහි දැක්වේ. රණවිරුවන් {count} දෙනාගේම සම්පූර්ණ නාමාවලිය බැලීමට සහ සෙවීමට පහත බොත්තම ඔබන්න.',
      searchPlaceholder: 'නම, රෙජිමේන්තුව, පාසල හෝ ගම අනුව සොයන්න...',
      selectForce: 'ආරක්ෂක අංශය තෝරන්න',
      allForces: 'සියලුම අංශ',
      army: 'ශ්‍රී ලංකා යුද හමුදාව',
      navy: 'ශ්‍රී ලංකා නාවික හමුදාව',
      airForce: 'ශ්‍රී ලංකා ගුවන් හමුදාව',
      police: 'ශ්‍රී ලංකා පොලිසිය',
      regimentFilterAll: 'සියලුම රෙජිමේන්තු හා ඒකක',
      resultsCount: 'රණවිරු වාර්තා {count} ක් පෙන්වයි',
      noResults: 'තෝරාගත් නිර්ණායකවලට ගැළපෙන වාර්තා හමු නොවීය.',
      resetFilters: 'පෙරහන් ඉවත් කරන්න',
      readBiography: 'සම්පූර්ණ චරිතාපදානය කියවන්න',
      enlistedLabel: 'බැඳුණු දිනය',
      sacrificeLabel: 'දිවි පිදූ දිනය',
      hometownLabel: 'ගම / නගරය',
      schoolLabel: 'පාසල',
      viewMoreCta: 'තවත් බලන්න (විරුවන් {count})',
      backToHome: 'මුල් පිටුවට ආපසු යන්න',
      paginationPrev: 'පෙර පිටුව',
      paginationNext: 'ඊළඟ පිටුව',
      paginationStatus: 'පිටුව {current} / {total}',
    },
    pages: {
      sectionsKicker: 'විශේෂ පිටු',
      sectionsTitle: 'පදක්කම් විස්තර සහ උපහාර පවුර වෙත පිවිසෙන්න',
      medalsCardCta: 'පදක්කම් විස්තර පිටුවට යන්න',
      tributeCardCta: 'උපහාර පවුර පිටුවට යන්න',
      medalsSummary:
        'ශ්‍රී ලංකාවේ ඉහළම වීරත්ව සහ සේවා පදක්කම් පිළිබඳ විස්තර සහ අර්ථයන් වෙනම පිටුවකින් නරඹන්න.',
      tributeSummary:
        'දේශයේ රණවිරුවන් වෙනුවෙන් ජනතාව තැබූ උපහාර කියවා ඔබේ උපහාර සටහනද එක් කරන්න.',
    },
    dossier: {
      close: 'වසන්න',
      previousHero: 'පෙර විරුවා',
      nextHero: 'ඊළඟ විරුවා',
      serviceNumber: 'සේවා අංකය',
      forceBranch: 'ආරක්ෂක අංශය',
      regimentUnit: 'රෙජිමේන්තුව / ඒකකය',
      enlistmentDate: 'සේවයට බැඳුණු දිනය',
      sacrificeDate: 'දිවි පිදූ දිනය',
      serviceTime: 'සේවා කාලය',
      ageAtSacrifice: 'දිවි පිදූ වයස',
      yearSingular: 'වසර',
      years: 'වසර',
      monthSingular: 'මාස',
      months: 'මාස',
      hometownTitle: 'උපන් ගම, නගරය සහ පළාත',
      schoolTitle: 'අධ්‍යාපනය ලැබූ පාසල',
      coursesTitle: 'සම්පූර්ණ කළ පුහුණු පාඨමාලා',
      earlyLifeTitle: 'මුල් ජීවිතය සහ සේවා වාර්තාව',
      sacrificeTitle: 'දේශය වෙනුවෙන් දිවි පිදූ ආකාරය',
      operationLabel: 'මෙහෙයුම / රාජකාරිය',
      locationLabel: 'ස්ථානය',
      medalsTitle: 'ලැබූ පදක්කම් සහ ගෞරව සම්මාන',
      citationNoteTitle: 'වීරත්ව ප්‍රශංසා සාරාංශය',
      backToRoll: 'නාමාවලියට ආපසු යන්න',
    },
    medalsSection: {
      kicker: '02. වීරත්ව සහ සේවා පදක්කම්',
      title: 'පදක්කම් සහ ගෞරව සම්මාන විස්තර',
      subtitle:
        'අසමසම වීරත්වය, නිර්භීතභාවය සහ විශිෂ්ට සේවය වෙනුවෙන් ශ්‍රී ලංකා රජය විසින් ත්‍රිවිධ හමුදා සහ පොලිස් විරුවන් වෙත පිරිනමනු ලබන ප්‍රධාන පදක්කම් පිළිබඳ විස්තරය.',
      meaningLabel: 'පදක්කමේ අර්ථය',
    },
    tributeSection: {
      kicker: '03. සදාතනික සිහිවටනය',
      title: 'ඔබේ උපහාරය එක් කරන්න',
      subtitle:
        'දේශයේ නිදහස සහ සාමය වෙනුවෙන් දිවි පිදූ ත්‍රිවිධ හමුදා සහ පොලිස් රණවිරුවන් සිහිපත් කරමින් ඔබේ ගෞරවනීය උපහාර සටහන මෙහි තබන්න.',
      formTitle: 'උපහාර සටහනක් තබන්න',
      nameLabel: 'ඔබේ නම',
      namePlaceholder: 'උදා: කසුන් පෙරේරා',
      cityLabel: 'නගරය / ප්‍රදේශය',
      cityPlaceholder: 'උදා: මහනුවර, කොළඹ, ගාල්ල',
      messageLabel: 'උපහාර පණිවිඩය',
      messagePlaceholder: 'රණවිරුවන්ගේ උතුම් පරිත්‍යාගය අගය කරමින් සටහනක් ලියන්න...',
      submitButton: 'උපහාරය පළ කරන්න',
      recentTributesTitle: 'ජනතා උපහාර පවුර',
    },
    footer: {
      dedication: 'මව්බිමේ සාමය සහ ඒකීයභාවය වෙනුවෙන් දිවි පිදූ සියලුම ශ්‍රී ලංකා ත්‍රිවිධ හමුදා සහ පොලිස් රණවිරුවන්ට උපහාර පිණිසයි.',
      backToTop: 'ඉහළට යන්න',
    },
  },
  ta: {
    brandTitle: 'இலங்கை போர் வீரர்கள்',
    nav: {
      home: 'முகப்பு',
      honorRoll: 'வீரர்கள் பட்டியல்',
      medals: 'பதக்கங்கள்',
      tributeWall: 'அஞ்சலிச் சுவர்',
      primaryCta: 'அஞ்சலி செலுத்துக',
    },
    ribbon: {
      archivalNote: 'தேசிய போர் வீரர்கள் நினைவகம் · இராணுவம் · கடற்படை · விமானப்படை · காவல்துறை',
      languageLabel: 'மொழி',
    },
    hero: {
      kicker: 'இலங்கை ஆயுதப்படைகள் மற்றும் காவல்துறை நினைவகம்',
      headline: 'தேசத்திற்காக உயிர் நீத்த வீரர்களுக்கு நித்திய மரியாதை',
      subheadline:
        'இலங்கை ஆயுதப்படைகள் மற்றும் காவல்துறைப் போர் வீரர்களின் வாழ்க்கை வரலாறு, பயிற்சிகள், படைப்பிரிவு சேவை, பெற்ற வீரப் பதக்கங்கள் மற்றும் தியாகங்களை மரியாதையுடன் நினைவுகூரும் தொகுப்பு.',
      exploreCta: 'வீரர்கள் பட்டியலைப் பார்க்க',
      galleryCta: 'பதக்கங்கள்',
      monumentCaption: 'உயிர் நீத்த வீரர்களின் நினைவாக அமைக்கப்பட்ட கல் நினைவுச்சின்னம்.',
      badgesTitle: 'இலங்கை பாதுகாப்புப் படைகளின் உத்தியோகபூர்வ சின்னங்கள்',
      metrics: {
        forcesTitle: 'பாதுகாப்புப் பிரிவுகள்',
        forcesValue: '04 பிரிவுகள்',
        profilesTitle: 'முழு ஆவணங்கள்',
        profilesValue: '169 வீரர்கள்',
        medalsTitle: 'வீரப் பதக்கங்கள்',
        medalsValue: '10 பதக்கங்கள்',
        languagesTitle: 'மும்மொழி ஆவணம்',
        languagesValue: 'EN · සිං · தமி',
      },
    },
    honorRoll: {
      kicker: '01. சேவை மற்றும் வாழ்க்கை வரலாறு',
      title: 'மரியாதைக்குரிய வீரர்கள் பட்டியல்',
      subtitle:
        'ஒரு வீரரைத் தேர்ந்தெடுத்து அவரது சொந்த ஊர், பாடசாலை, சேவையில் சேர்ந்த திகதி, முடித்த பயிற்சிகள், படைப்பிரிவு, பதக்கங்கள் மற்றும் வீரமரணம் அடைந்த விதம் ஆகியவற்றைப் படிக்கவும்.',
      featuredSubtitle:
        'ஆயுதப்படை மற்றும் காவல்துறை வீரர்களின் தேசிய ஆவணக் காப்பகத்திலிருந்து முக்கிய வீரர்கள் இங்கே காட்டப்பட்டுள்ளனர். அனைத்து {count} வீரர்களின் வரலாற்றையும் காண கீழே உள்ள பொத்தானை அழுத்தவும்.',
      searchPlaceholder: 'பெயர், படைப்பிரிவு, பாடசாலை அல்லது ஊர் மூலம் தேடுக...',
      selectForce: 'பிரிவைத் தேர்ந்தெடுக்கவும்',
      allForces: 'அனைத்துப் பிரிவுகளும்',
      army: 'இலங்கை இராணுவம்',
      navy: 'இலங்கை கடற்படை',
      airForce: 'இலங்கை விமானப்படை',
      police: 'இலங்கை காவல்துறை',
      regimentFilterAll: 'அனைத்துப் படைப்பிரிவுகளும்',
      resultsCount: '{count} வீரர்களின் ஆவணங்கள் காட்டப்படுகின்றன',
      noResults: 'தேர்ந்தெடுக்கப்பட்ட பிரிவில் ஆவணங்கள் இல்லை.',
      resetFilters: 'வடிகட்டிகளை நீக்குக',
      readBiography: 'முழு வரலாற்றைப் படிக்க',
      enlistedLabel: 'சேர்ந்த திகதி',
      sacrificeLabel: 'வீரமரணம்',
      hometownLabel: 'சொந்த ஊர்',
      schoolLabel: 'பாடசாலை',
      viewMoreCta: 'மேலும் பார்க்க ({count} வீரர்கள்)',
      backToHome: 'முகப்புக்குத் திரும்பு',
      paginationPrev: 'முந்தைய',
      paginationNext: 'அடுத்த',
      paginationStatus: 'பக்கம் {current} / {total}',
    },
    pages: {
      sectionsKicker: 'சிறப்புப் பக்கங்கள்',
      sectionsTitle: 'பதக்கங்கள் மற்றும் அஞ்சலிச் சுவரைப் பார்வையிடுக',
      medalsCardCta: 'பதக்கங்கள் பக்கத்திற்குச் செல்ல',
      tributeCardCta: 'அஞ்சலிச் சுவர் பக்கத்திற்குச் செல்ல',
      medalsSummary:
        'இலங்கையின் உயரிய வீரப் பதக்கங்கள் மற்றும் சேவை விருதுகளின் விவரங்களைத் தனிப் பக்கத்தில் காண்க.',
      tributeSummary:
        'நாட்டு மக்களின் அஞ்சலிச் செய்திகளைப் படித்து உங்கள் அஞ்சலிச் செய்தியையும் பதிவு செய்யுங்கள்.',
    },
    dossier: {
      close: 'மூடுக',
      previousHero: 'முந்தைய வீரர்',
      nextHero: 'அடுத்த வீரர்',
      serviceNumber: 'சேவை எண்',
      forceBranch: 'பாதுகாப்புப் பிரிவு',
      regimentUnit: 'படைப்பிரிவு / அலகு',
      enlistmentDate: 'சேவையில் சேர்ந்த திகதி',
      sacrificeDate: 'வீரமரணம் அடைந்த திகதி',
      serviceTime: 'சேவைக்காலம்',
      ageAtSacrifice: 'வீரமரண வயது',
      yearSingular: 'ஆண்டு',
      years: 'ஆண்டுகள்',
      monthSingular: 'மாதம்',
      months: 'மாதங்கள்',
      hometownTitle: 'சொந்த ஊர், நகரம் மற்றும் மாகாணம்',
      schoolTitle: 'கல்வி பயின்ற பாடசாலை',
      coursesTitle: 'முடித்த பயிற்சி நெறிகள்',
      earlyLifeTitle: 'ஆரம்ப வாழ்க்கை மற்றும் சேவை வரலாறு',
      sacrificeTitle: 'போர்க்களத்தில் உயிர் நீத்த வரலாறு',
      operationLabel: 'நடவடிக்கை / கடமை',
      locationLabel: 'இடம்',
      medalsTitle: 'பெற்ற வீரப் பதக்கங்கள் மற்றும் கௌரவங்கள்',
      citationNoteTitle: 'வீர விருது சுருக்கம்',
      backToRoll: 'பட்டியலுக்குத் திரும்பு',
    },
    medalsSection: {
      kicker: '02. பதக்கங்கள் மற்றும் கௌரவங்கள்',
      title: 'வீரம் மற்றும் சிறப்புச் சேவைப் பதக்கங்கள்',
      subtitle:
        'அசாத்திய துணிச்சல் மற்றும் தேசப்பற்றுக்காக இலங்கை அரசால் ஆயுதப்படை மற்றும் காவல்துறை வீரர்களுக்கு வழங்கப்படும் முக்கிய பதக்கங்களின் விளக்கம்.',
      meaningLabel: 'பதக்கத்தின் பொருள்',
    },
    tributeSection: {
      kicker: '03. நித்திய நினைவேந்தல்',
      title: 'உங்கள் அஞ்சலியைப் பதியுங்கள்',
      subtitle:
        'தேசத்திற்காக உயிர் நீத்த ஆயுதப்படை மற்றும் காவல்துறை வீரர்களின் தியாகத்தைப் போற்றும் உங்கள் மரியாதையான அஞ்சலிச் செய்தியைப் பதியுங்கள்.',
      formTitle: 'அஞ்சலிச் செய்தியைப் பதியுங்கள்',
      nameLabel: 'உங்கள் பெயர்',
      namePlaceholder: 'எ.கா: கசுன் பெரேரா',
      cityLabel: 'நகரம் / ஊர்',
      cityPlaceholder: 'எ.கா: கண்டி, கொழும்பு, யாழ்ப்பாணம்',
      messageLabel: 'அஞ்சலிச் செய்தி',
      messagePlaceholder: 'வீரர்களின் தியாகத்தைப் போற்றும் மரியாதையான செய்தியை எழுதுங்கள்...',
      submitButton: 'அஞ்சலியைப் பதிவிடு',
      recentTributesTitle: 'மக்கள் அஞ்சலிச் சுவர்',
    },
    footer: {
      dedication: 'தேசத்திற்காக தம் உயிரை அர்ப்பணித்த அனைத்து இலங்கை ஆயுதப்படை மற்றும் காவல்துறை வீரர்களின் நித்திய நினைவுக்கு அர்ப்பணிக்கப்பட்டது.',
      backToTop: 'மேலே செல்ல',
    },
  },
};
