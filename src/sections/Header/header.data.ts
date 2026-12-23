import type { SectionsId, TranslationKey } from "@/types";

export interface NavItem {
  id: SectionsId,
  text: TranslationKey,
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', text: 'header.navs.about' },
  { id: 'workflow', text: 'header.navs.workflow' },
  { id: 'pricing', text: 'header.navs.pricing' },
  { id: 'reviews', text: 'header.navs.reviews' }
]