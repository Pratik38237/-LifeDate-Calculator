import type { TranslationKey } from '../i18n/translations';

export type SectionId = 'single' | 'compare' | 'anniversary' | 'pregnancy' | 'school' | 'embed';

export interface SectionConfig {
  id: SectionId;
  path: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

export const SECTIONS: SectionConfig[] = [
  { id: 'single', path: '/', titleKey: 'modeSingle', descKey: 'sectionSingleDesc' },
  { id: 'compare', path: '/compare', titleKey: 'modeCompare', descKey: 'sectionCompareDesc' },
  { id: 'anniversary', path: '/anniversary', titleKey: 'modeAnniversary', descKey: 'sectionAnniversaryDesc' },
  { id: 'pregnancy', path: '/pregnancy', titleKey: 'modePregnancy', descKey: 'sectionPregnancyDesc' },
  { id: 'school', path: '/school', titleKey: 'modeSchool', descKey: 'sectionSchoolDesc' },
  { id: 'embed', path: '/embed', titleKey: 'modeEmbed', descKey: 'sectionEmbedDesc' },
];

export function getSectionByPath(pathname: string): SectionConfig {
  return SECTIONS.find((section) => section.path === pathname) ?? SECTIONS[0];
}
