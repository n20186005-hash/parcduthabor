import type { Place } from './types';

function commonsPhoto(path: string, file: string, width: number, credit: string, version: string, license = 'by-sa'): NonNullable<Place['image']> {
  return {
    url: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/${width}px-${file}`,
    source: `https://commons.wikimedia.org/wiki/File:${file}`,
    credit,
    license: `CC ${license.toUpperCase()} ${version}`,
    licenseUrl: `https://creativecommons.org/licenses/${license}/${version}/`,
  };
}

export const photos: Record<string, NonNullable<Place['image']>> = {
  'saint-melaine': commonsPhoto('f/ff', 'Exterior_of_Notre-Dame-en-Saint-Melaine_de_Rennes_02.jpg', 500, 'John Samuel', '4.0'),
  'jardin-saint-georges': commonsPhoto('e/ed', 'Rennes_-_Jardins_Saint-Georges_-_1_-_20080706.jpg', 960, 'Sémhur', '3.0'),
  'parc-oberthur': commonsPhoto('8/86', 'Lac_du_parc_Oberth%C3%BCr.jpg', 960, 'Étienne André', '2.5'),
  'parlement-bretagne': commonsPhoto('f/fd', 'Palais_du_parlement_de_Bretagne,_Rennes.jpg', 960, 'Oakenchips', '3.0'),
  'piscine-saint-georges': commonsPhoto('e/e4', 'Piscine_saint_georges_facade.jpg', 960, 'Karsher', '3.0'),
  'portes-mordelaises': commonsPhoto('a/ab', 'Rennes_portes_mordelaises.jpg', 960, 'P. Danilo Royet', '3.0'),
  'champ-jacquet': commonsPhoto('5/50', 'Rennes_Place_du_Champ-Jacquet_1.jpg', 960, 'Zairon', '4.0'),
  'hotel-de-ville': commonsPhoto('2/26', 'Fa%C3%A7ade_de_l%E2%80%99h%C3%B4tel_de_ville_de_Rennes.jpg', 960, 'MTiyi', '4.0', 'by'),
  opera: commonsPhoto('c/cc', 'L%27Op%C3%A9ra_de_Rennes.jpg', 960, 'Maryna Marionneau', '4.0'),
  'marche-des-lices': commonsPhoto('6/6f', 'Rennes_lices.jpg', 960, 'Pymouss', '3.0'),
};
