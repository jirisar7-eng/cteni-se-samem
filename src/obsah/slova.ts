// Referencni seznam beznych slov CZ/SK pro start a 1. rocnik a obrazkove
// sceny z ekosystemu Sama. Obrazky ke slovum: jen sceny, ktere slovu presne
// odpovidaji; ostatni slova typograficky + poslech (obrazkovy dluh v README).
// Emoji se jako obsah nepouziva (vyjimka: doplnovani chybejiciho slova na
// 1. stupni, viz obsah/doplnovani.ts).
import type { Jazyk, ObrazekId } from './typy.ts';

export interface Slovo {
  cs: string;
  sk: string;
  obrazek?: ObrazekId;
}

export const SLOVA: Slovo[] = [
  { cs: 'jablko', sk: 'jablko', obrazek: 'jablka' },
  { cs: 'obchod', sk: 'obchod', obrazek: 'obchod' },
  { cs: 'kuchyně', sk: 'kuchyňa', obrazek: 'kuchyne' },
  { cs: 'dílna', sk: 'dielňa', obrazek: 'dilna' },
  { cs: 'cesta', sk: 'cesta', obrazek: 'vyprava' },
  { cs: 'dopis', sk: 'list', obrazek: 'dopis' },
  { cs: 'batoh', sk: 'batoh', obrazek: 'pokoj' },
  { cs: 'sníh', sk: 'sneh', obrazek: 'snih' },
  { cs: 'pes', sk: 'pes' }, { cs: 'kočka', sk: 'mačka' }, { cs: 'kůň', sk: 'kôň' },
  { cs: 'kráva', sk: 'krava' }, { cs: 'ovce', sk: 'ovca' }, { cs: 'koza', sk: 'koza' },
  { cs: 'slepice', sk: 'sliepka' }, { cs: 'kachna', sk: 'kačica' }, { cs: 'ryba', sk: 'ryba' },
  { cs: 'pták', sk: 'vták' }, { cs: 'motýl', sk: 'motýľ' }, { cs: 'včela', sk: 'včela' },
  { cs: 'hruška', sk: 'hruška' }, { cs: 'banán', sk: 'banán' }, { cs: 'jahoda', sk: 'jahoda' },
  { cs: 'mrkev', sk: 'mrkva' }, { cs: 'strom', sk: 'strom' }, { cs: 'květina', sk: 'kvet' },
  { cs: 'slunce', sk: 'slnko' }, { cs: 'měsíc', sk: 'mesiac' }, { cs: 'hvězda', sk: 'hviezda' },
  { cs: 'dům', sk: 'dom' }, { cs: 'auto', sk: 'auto' }, { cs: 'vlak', sk: 'vlak' },
  { cs: 'kolo', sk: 'bicykel' }, { cs: 'loď', sk: 'loď' }, { cs: 'letadlo', sk: 'lietadlo' },
  { cs: 'kniha', sk: 'kniha' }, { cs: 'míč', sk: 'lopta' }, { cs: 'balón', sk: 'balón' },
  { cs: 'klíč', sk: 'kľúč' }, { cs: 'dveře', sk: 'dvere' }, { cs: 'okno', sk: 'okno' },
  { cs: 'židle', sk: 'stolička' }, { cs: 'ruka', sk: 'ruka' }, { cs: 'oko', sk: 'oko' },
  { cs: 'nos', sk: 'nos' }, { cs: 'srdce', sk: 'srdce' }, { cs: 'déšť', sk: 'dážď' },
  { cs: 'oheň', sk: 'oheň' }, { cs: 'voda', sk: 'voda' }, { cs: 'mléko', sk: 'mlieko' },
  { cs: 'chléb', sk: 'chlieb' }, { cs: 'sýr', sk: 'syr' }, { cs: 'vejce', sk: 'vajce' },
  { cs: 'med', sk: 'med' }, { cs: 'škola', sk: 'škola' }, { cs: 'máma', sk: 'mama' },
  { cs: 'táta', sk: 'otec' }, { cs: 'les', sk: 'les' }, { cs: 'řeka', sk: 'rieka' },
  { cs: 'hora', sk: 'hora' }, { cs: 'zima', sk: 'zima' }, { cs: 'léto', sk: 'leto' },
];

export function slovaJazyka(jazyk: Jazyk): string[] {
  return SLOVA.map((s) => s[jazyk]);
}

export function slovaSObrazkem(): Slovo[] {
  return SLOVA.filter((s) => s.obrazek !== undefined);
}
