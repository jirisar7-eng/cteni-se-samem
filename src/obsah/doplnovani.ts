// Doplnovani chybejiciho slova (cloze) napric rocniky.
// 1. stupen: dite vybere vhodne emoji ze 3 moznosti (vyjimka Jiriho
// 18. 12. 2026 ze zakazu emoji jako obsahu, jen pro tento typ ulohy);
// po spravne volbe se ukaze i slovo textem + poslech.
// 3.-5. rocnik: vedle emoji i varianta vyberu slova ze seznamu.
// 2. stupen: zak slovo bud sam napise, nebo vybere ze seznamu slov.
import type { Jazyk } from './typy.ts';

// Jednoznacne mapovani slovo -> emoji pro 1. stupen.
export const EMOJI_SLOV: Record<Jazyk, Record<string, string>> = {
  cs: {
    jablko: '🍎', auto: '🚗', pes: '🐶', kočka: '🐱', ryba: '🐟', pták: '🐦',
    slunce: '☀️', měsíc: '🌙', kniha: '📖', míč: '⚽', květina: '🌸', strom: '🌳',
    dům: '🏠', vlak: '🚆', kolo: '🚲', banán: '🍌', hruška: '🍐', mrkev: '🥕',
    mléko: '🥛', chléb: '🍞', vejce: '🥚', sníh: '❄️', hvězda: '⭐', klíč: '🔑',
    dveře: '🚪', židle: '🪑', balón: '🎈', motýl: '🦋', včela: '🐝', kůň: '🐴',
    kráva: '🐄', ovce: '🐑', slepice: '🐔', srdce: '❤️', voda: '💧', loď: '⛵',
    letadlo: '✈️', jahoda: '🍓',
  },
  sk: {
    jablko: '🍎', auto: '🚗', pes: '🐶', mačka: '🐱', ryba: '🐟', vták: '🐦',
    slnko: '☀️', mesiac: '🌙', kniha: '📖', lopta: '⚽', kvet: '🌸', strom: '🌳',
    dom: '🏠', vlak: '🚆', bicykel: '🚲', banán: '🍌', hruška: '🍐', mrkva: '🥕',
    mlieko: '🥛', chlieb: '🍞', vajce: '🥚', sneh: '❄️', hviezda: '⭐', kľúč: '🔑',
    dvere: '🚪', stolička: '🪑', balón: '🎈', motýľ: '🦋', včela: '🐝', kôň: '🐴',
    krava: '🐄', ovca: '🐑', sliepka: '🐔', srdce: '❤️', voda: '💧', loď: '⛵',
    lietadlo: '✈️', jahoda: '🍓',
  },
};

export interface Doplnovacka {
  temaId: string;
  // Veta s mezerou ___ pro chybejici slovo.
  veta: Record<Jazyk, string>;
  // Cilove slovo (u emoji varianty musi byt v EMOJI_SLOV).
  slovo: Record<Jazyk, string>;
  // Dve slova, ktera do vety smysluplne nepatri (distraktory).
  spatna: Record<Jazyk, [string, string]>;
  // Prijatelne synonyma/varianty pro psanou odpoved na 2. stupni.
  prijatelne?: Record<Jazyk, string[]>;
}

// 1. stupen: vety pro emoji variantu (1.-2. rocnik) a slovni variantu (3.-5.).
export const DOPLNOVACKY_1_STUPEN: Doplnovacka[] = [
  { temaId: 'r1-vety-porozumeni', veta: { cs: 'Sam jí ___.', sk: 'Sam je ___.' }, slovo: { cs: 'jablko', sk: 'jablko' }, spatna: { cs: ['auto', 'pes'], sk: ['auto', 'pes'] } },
  { temaId: 'r1-vety-porozumeni', veta: { cs: 'Na obloze svítí ___.', sk: 'Na oblohe svieti ___.' }, slovo: { cs: 'slunce', sk: 'slnko' }, spatna: { cs: ['kniha', 'židle'], sk: ['kniha', 'stolička'] } },
  { temaId: 'r1-vety-porozumeni', veta: { cs: 'V rybníku plave ___.', sk: 'V rybníku pláva ___.' }, slovo: { cs: 'ryba', sk: 'ryba' }, spatna: { cs: ['vlak', 'květina'], sk: ['vlak', 'kvet'] } },
  { temaId: 'r1-vety-porozumeni', veta: { cs: 'Táta čte ___.', sk: 'Otec číta ___.' }, slovo: { cs: 'kniha', sk: 'kniha' }, spatna: { cs: ['banán', 'dům'], sk: ['banán', 'dom'] } },
  { temaId: 'r1-vety-porozumeni', veta: { cs: 'V zimě padá ___.', sk: 'V zime padá ___.' }, slovo: { cs: 'sníh', sk: 'sneh' }, spatna: { cs: ['míč', 'klíč'], sk: ['lopta', 'kľúč'] } },
  { temaId: 'r2-porozumeni-textu', veta: { cs: 'Na louce se pase ___.', sk: 'Na lúke sa pasie ___.' }, slovo: { cs: 'kůň', sk: 'kôň' }, spatna: { cs: ['letadlo', 'vejce'], sk: ['lietadlo', 'vajce'] } },
  { temaId: 'r2-porozumeni-textu', veta: { cs: 'Ráno piju teplé ___.', sk: 'Ráno pijem teplé ___.' }, slovo: { cs: 'mléko', sk: 'mlieko' }, spatna: { cs: ['strom', 'balón'], sk: ['strom', 'balón'] } },
  { temaId: 'r2-porozumeni-textu', veta: { cs: 'Sam jede na výlet ___.', sk: 'Sam ide na výlet ___.' }, slovo: { cs: 'vlak', sk: 'vlak' }, spatna: { cs: ['jahoda', 'včela'], sk: ['jahoda', 'včela'] } },
  { temaId: 'r2-porozumeni-textu', veta: { cs: 'V noci na obloze svítí ___.', sk: 'V noci na oblohe svieti ___.' }, slovo: { cs: 'měsíc', sk: 'mesiac' }, spatna: { cs: ['mrkev', 'loď'], sk: ['mrkva', 'loď'] } },
  { temaId: 'r2-porozumeni-textu', veta: { cs: 'Kočka chytá ___.', sk: 'Mačka chytá ___.' }, slovo: { cs: 'motýl', sk: 'motýľ' }, spatna: { cs: ['dveře', 'chléb'], sk: ['dvere', 'chlieb'] } },
  { temaId: 'r3-porozumeni', veta: { cs: 'Včela sbírá nektar z ___.', sk: 'Včela zbiera nektár z ___.' }, slovo: { cs: 'květina', sk: 'kvet' }, spatna: { cs: ['auto', 'hvězda'], sk: ['auto', 'hviezda'] } },
  { temaId: 'r3-porozumeni', veta: { cs: 'Dveře odemkneme ___.', sk: 'Dvere odomkneme ___.' }, slovo: { cs: 'klíč', sk: 'kľúč' }, spatna: { cs: ['hruška', 'srdce'], sk: ['hruška', 'srdce'] } },
  { temaId: 'r4-porozumeni-informace', veta: { cs: 'Po řece pluje ___.', sk: 'Po rieke pláva ___.' }, slovo: { cs: 'loď', sk: 'loď' }, spatna: { cs: ['židle', 'banán'], sk: ['stolička', 'banán'] } },
  { temaId: 'r4-porozumeni-informace', veta: { cs: 'Slepice snesla ___.', sk: 'Sliepka zniesla ___.' }, slovo: { cs: 'vejce', sk: 'vajce' }, spatna: { cs: ['kolo', 'měsíc'], sk: ['bicykel', 'mesiac'] } },
  { temaId: 'r5-porozumeni', veta: { cs: 'Kráva dává ___.', sk: 'Krava dáva ___.' }, slovo: { cs: 'mléko', sk: 'mlieko' }, spatna: { cs: ['letadlo', 'balón'], sk: ['lietadlo', 'balón'] } },
  { temaId: 'r5-porozumeni', veta: { cs: 'Na zahradě roste vysoký ___.', sk: 'V záhrade rastie vysoký ___.' }, slovo: { cs: 'strom', sk: 'strom' }, spatna: { cs: ['ryba', 'klíč'], sk: ['ryba', 'kľúč'] } },
];

// 2. stupen: doplnovani spravneho tvaru slova (tvaroslovi, pravopis, slovni
// zasoba). Zak pise sam, nebo vybira ze seznamu.
export const DOPLNOVACKY_2_STUPEN: Doplnovacka[] = [
  { temaId: 'r6-tvaroslovi-jmena', veta: { cs: 'Šli jsme k ___ na návštěvu. (babička)', sk: 'Išli sme k ___ na návštevu. (babka)' }, slovo: { cs: 'babičce', sk: 'babke' }, spatna: { cs: ['babička', 'babičkou'], sk: ['babka', 'babkou'] } },
  { temaId: 'r6-tvaroslovi-jmena', veta: { cs: 'Viděl jsem dva ___. (pes)', sk: 'Videl som dvoch ___. (pes)' }, slovo: { cs: 'psy', sk: 'psov' }, spatna: { cs: ['psa', 'psovi'], sk: ['psa', 'psovi'] } },
  { temaId: 'r6-slovesa', veta: { cs: 'Zítra ___ do školy dřív. (jít, já)', sk: 'Zajtra ___ do školy skôr. (ísť, ja)' }, slovo: { cs: 'půjdu', sk: 'pôjdem' }, spatna: { cs: ['šel', 'jdu'], sk: ['išiel', 'idem'] } },
  { temaId: 'r6-porozumeni', veta: { cs: 'Text, který stručně shrnuje hlavní myšlenky, se nazývá ___.', sk: 'Text, ktorý stručne zhrňuje hlavné myšlienky, sa nazýva ___.' }, slovo: { cs: 'výtah', sk: 'výťah' }, spatna: { cs: ['úvaha', 'popis'], sk: ['úvaha', 'opis'] }, prijatelne: { cs: ['shrnutí'], sk: ['zhrnutie'] } },
  { temaId: 'r7-slovesa-vid', veta: { cs: 'Sloveso „napsat“ je vidu ___.', sk: 'Sloveso „napísať“ je vidu ___.' }, slovo: { cs: 'dokonavého', sk: 'dokonavého' }, spatna: { cs: ['nedokonavého', 'přítomného'], sk: ['nedokonavého', 'prítomného'] }, prijatelne: { cs: ['dokonavý'], sk: ['dokonavý'] } },
  { temaId: 'r7-vyznam-slova', veta: { cs: 'Slova opačného významu se nazývají ___.', sk: 'Slová opačného významu sa nazývajú ___.' }, slovo: { cs: 'antonyma', sk: 'antonymá' }, spatna: { cs: ['synonyma', 'homonyma'], sk: ['synonymá', 'homonymá'] } },
  { temaId: 'r7-tvaroslovi-jmena', veta: { cs: 'Druhý stupeň přídavného jména „dobrý“ je ___.', sk: 'Druhý stupeň prídavného mena „dobrý“ je ___.' }, slovo: { cs: 'lepší', sk: 'lepší' }, spatna: { cs: ['dobřejší', 'nejlepší'], sk: ['dobrejší', 'najlepší'] } },
  { temaId: 'r8-prejata-slova', veta: { cs: 'Slovo přejaté z cizího jazyka, např. „fotbal“, patří mezi slova ___.', sk: 'Slovo prevzaté z cudzieho jazyka, napr. „futbal“, patrí medzi slová ___.' }, slovo: { cs: 'přejatá', sk: 'prevzaté' }, spatna: { cs: ['domácí', 'zdrobnělá'], sk: ['domáce', 'zdrobnené'] }, prijatelne: { cs: ['cizí'], sk: ['cudzie'] } },
  { temaId: 'r8-skladba-souveti', veta: { cs: 'Věta, která nemůže stát sama, se nazývá věta ___.', sk: 'Veta, ktorá nemôže stáť sama, sa nazýva veta ___.' }, slovo: { cs: 'vedlejší', sk: 'vedľajšia' }, spatna: { cs: ['hlavní', 'jednočlenná'], sk: ['hlavná', 'jednočlenná'] } },
  { temaId: 'r8-porozumeni', veta: { cs: 'Krátká novinářská zpráva o události se nazývá ___.', sk: 'Krátka novinárska správa o udalosti sa nazýva ___.' }, slovo: { cs: 'zpráva', sk: 'správa' }, spatna: { cs: ['úvaha', 'báseň'], sk: ['úvaha', 'báseň'] } },
  { temaId: 'r9-tvaroslovi', veta: { cs: 'Věta „Děti si hrály.“ má v příčestí koncovku -___.', sk: 'Veta „Deti sa hrali.“ má v minulom čase koncovku -___.' }, slovo: { cs: 'ly', sk: 'li' }, spatna: { cs: ['li', 'la'], sk: ['ly', 'la'] } },
  { temaId: 'r9-vyznam-slova', veta: { cs: 'Odborný název pro pojem v určitém oboru se nazývá ___.', sk: 'Odborný názov pre pojem v určitom odbore sa nazýva ___.' }, slovo: { cs: 'termín', sk: 'termín' }, spatna: { cs: ['slang', 'nářečí'], sk: ['slang', 'nárečie'] }, prijatelne: { cs: ['odborný název'], sk: ['odborný názov'] } },
  { temaId: 'r9-skladba', veta: { cs: 'Přímá řeč se v textu označuje ___.', sk: 'Priama reč sa v texte označuje ___.' }, slovo: { cs: 'uvozovkami', sk: 'úvodzovkami' }, spatna: { cs: ['závorkami', 'pomlčkami'], sk: ['zátvorkami', 'pomlčkami'] } },
  { temaId: 'r9-porozumeni-medialni', veta: { cs: 'Informaci z internetu si vždy ___ z více zdrojů.', sk: 'Informáciu z internetu si vždy ___ z viacerých zdrojov.' }, slovo: { cs: 'ověřím', sk: 'overím' }, spatna: { cs: ['přepošlu', 'smažu'], sk: ['prepošlem', 'vymažem'] }, prijatelne: { cs: ['zkontroluji', 'ověříme'], sk: ['skontrolujem', 'overíme'] } },
];

function bezDiakritiky(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export type VysledekPsaneOdpovedi = 'presna' | 'bez-diakritiky' | 'spatna';

// Kontrola psane odpovedi: presna shoda vcetne diakritiky je spravna;
// odpoved bez diakritiky se prijme s jemnou pripominkou spravneho tvaru;
// velka/mala pismena se neresi. Synonyma z dat plati stejne.
export function overPsanouOdpoved(
  vstup: string, spravna: string, prijatelne: string[] = [],
): VysledekPsaneOdpovedi {
  const cisty = vstup.trim().toLowerCase().replace(/\s+/g, ' ');
  if (cisty.length === 0) return 'spatna';
  const kandidati = [spravna, ...prijatelne].map((k) => k.trim().toLowerCase());
  if (kandidati.includes(cisty)) return 'presna';
  const vstupBez = bezDiakritiky(cisty);
  if (kandidati.some((k) => bezDiakritiky(k) === vstupBez)) return 'bez-diakritiky';
  return 'spatna';
}
