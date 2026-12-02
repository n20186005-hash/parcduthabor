export const nearbyLocales = ['fr', 'en', 'zh', 'de', 'it', 'es'] as const;
export type NearbyLocale = (typeof nearbyLocales)[number];
export type Category = 'gardens' | 'heritage' | 'culture' | 'squares';
export type PlaceCopy = {
  history: string;
  highlights: string;
  visit: string;
  photo: string;
};
export type Place = {
  slug: string;
  name: string;
  displayNames?: Partial<Record<NearbyLocale, string>>;
  category: Category;
  location: string;
  gate: 'west' | 'east' | 'south' | 'north';
  waypoint: string;
  access: 'outside' | 'park' | 'venue' | 'church' | 'market';
  manager?: string;
  source: string;
  source2?: string;
  related: string[];
  image?: { url: string; credit: string; source: string; license: string; licenseUrl: string };
  copy: Record<NearbyLocale, PlaceCopy>;
};

export const commonSources = {
  squares: 'https://www.tourisme-rennes.com/incontournables/visiter-rennes-a-pied/',
  parkList: 'https://www.tourisme-rennes.com/decouvrir-rennes/nature/liste-jardins-parcs/',
  parks: 'https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/',
  monuments: 'https://www.tourisme-rennes.com/decouvrir-rennes/histoire/monuments/',
  churches: 'https://www.tourisme-rennes.com/decouvrir-rennes/histoire/eglises-parcours-patrimoine/',
  museums: 'https://www.tourisme-rennes.com/decouvrir-rennes/culture/musees-rennes/',
  heritage: 'https://www.tourisme-rennes.com/decouvrir-rennes/actualites/programme-jemp-35/',
};
