// Referencni seznamy slov podle slovnich druhu CZ/SK.
// Generator z nich tvori ulohy, testy z nich nezavisle overuji spravnost.
import type { Jazyk } from './typy.ts';

export const SLOVNI_DRUHY: Record<Jazyk, Record<string, string[]>> = {
  cs: {
    'podstatné jméno': ['pes', 'škola', 'řeka', 'radost', 'učitel', 'Praha', 'kniha', 'strom', 'láska', 'auto'],
    'přídavné jméno': ['velký', 'malý', 'rychlý', 'červený', 'hodný', 'dřevěný', 'veselý', 'tichý'],
    'zájmeno': ['já', 'ty', 'on', 'ona', 'my', 'vy', 'oni', 'kdo', 'co', 'ten', 'můj'],
    'číslovka': ['jeden', 'dva', 'tři', 'pět', 'první', 'druhý', 'mnoho', 'málo'],
    'sloveso': ['běží', 'čte', 'píše', 'spí', 'jí', 'zpívá', 'plave', 'učí se', 'svítí'],
    'příslovce': ['rychle', 'pomalu', 'doma', 'venku', 'dnes', 'včera', 'nahlas', 'tiše', 'daleko'],
    'předložka': ['na', 'v', 'u', 'k', 's', 'z', 'do', 'od', 'před', 'za', 'pod'],
    'spojka': ['a', 'i', 'ale', 'protože', 'když', 'nebo', 'aby', 'že'],
    'částice': ['ať', 'kéž', 'nechť', 'ano', 'ne'],
    'citoslovce': ['bum', 'au', 'mňau', 'haf', 'hurá', 'psst'],
  },
  sk: {
    'podstatné meno': ['pes', 'škola', 'rieka', 'radosť', 'učiteľ', 'Bratislava', 'kniha', 'strom', 'láska', 'auto'],
    'prídavné meno': ['veľký', 'malý', 'rýchly', 'červený', 'dobrý', 'drevený', 'veselý', 'tichý'],
    'zámeno': ['ja', 'ty', 'on', 'ona', 'my', 'vy', 'oni', 'kto', 'čo', 'ten', 'môj'],
    'číslovka': ['jeden', 'dva', 'tri', 'päť', 'prvý', 'druhý', 'mnoho', 'málo'],
    'sloveso': ['beží', 'číta', 'píše', 'spí', 'je', 'spieva', 'pláva', 'učí sa', 'svieti'],
    'príslovka': ['rýchlo', 'pomaly', 'doma', 'vonku', 'dnes', 'včera', 'nahlas', 'ticho', 'ďaleko'],
    'predložka': ['na', 'v', 'u', 'k', 's', 'z', 'do', 'od', 'pred', 'za', 'pod'],
    'spojka': ['a', 'i', 'ale', 'pretože', 'keď', 'alebo', 'aby', 'že'],
    'častica': ['nech', 'kiež', 'áno', 'nie'],
    'citoslovce': ['bum', 'au', 'mňau', 'haf', 'hurá', 'psst'],
  },
};
