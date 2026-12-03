export type Language = 'en' | 'si' | 'ta';

export type LocalizedText = Record<Language, string>;

export type ForceBranch = 'Army' | 'Navy' | 'Air Force' | 'Police';

export type MedalId =
  | 'pwv'
  | 'wwv'
  | 'rwp'
  | 'rsp'
  | 'vsv'
  | 'usp'
  | 'slp_gallantry'
  | 'purna_bhumi'
  | 'north_east'
  | 'humanitarian';

export interface Medal {
  id: MedalId;
  code: string;
  name: LocalizedText;
  meaning: LocalizedText;
  description: LocalizedText;
  ribbonColors: string[];
  metalTone: 'gold' | 'silver' | 'bronze';
  tierLabel: LocalizedText;
}

export interface MilitaryCourse {
  name: LocalizedText;
  institution: LocalizedText;
  year: string;
}

export interface HeroProfile {
  id: string;
  serviceNumber: string;
  rank: LocalizedText;
  name: LocalizedText;
  honorificTitle: LocalizedText;
  force: ForceBranch;
  regiment: LocalizedText;
  battalionOrUnit: LocalizedText;
  enlistmentDate: string;
  dateOfSacrifice: string;
  ageAtSacrifice: number;
  hometown: {
    village: LocalizedText;
    city: LocalizedText;
    province: LocalizedText;
  };
  school: LocalizedText;
  courses: MilitaryCourse[];
  medals: MedalId[];
  medalCitationNote: LocalizedText;
  earlyLifeAndService: LocalizedText;
  circumstancesOfSacrifice: {
    operation: LocalizedText;
    location: LocalizedText;
    narrative: LocalizedText;
  };
  portraitImage: string;
  portraitCropClass?: string;
  galleryImage: string;
  galleryCaption: LocalizedText;
  quote: LocalizedText;
}

export interface GalleryPlate {
  id: string;
  figureNumber: string;
  category: 'All' | 'Army' | 'Navy' | 'Air Force' | 'Commemoration';
  image: string;
  title: LocalizedText;
  locationAndDate: LocalizedText;
  caption: LocalizedText;
  spanWide?: boolean;
}

export interface TributeNote {
  id: string;
  author: string;
  city: string;
  language: Language;
  message: string;
  timestamp: string;
}
