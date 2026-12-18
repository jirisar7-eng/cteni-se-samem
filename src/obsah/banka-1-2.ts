// Kuratorovane pojmy a ulohy pro 1.-2. rocnik (vlastni texty a ulohy).
import type { PojmyMap, UlohaRadek } from './banka-typy.ts';

export const POJMY_1_2: PojmyMap = {
  'r1-vety-porozumeni': [
    ['věta', 'skupina slov, která něco sděluje a končí tečkou, otazníkem nebo vykřičníkem', 'veta', 'skupina slov, ktorá niečo oznamuje a končí bodkou, otáznikom alebo výkričníkom'],
    ['slovo', 'část věty, kterou píšeme zvlášť', 'slovo', 'časť vety, ktorú píšeme zvlášť'],
  ],
  'r1-dlouhe-kratke': [
    ['dlouhá samohláska', 'samohláska s čárkou, vyslovujeme ji dlouze', 'dlhá samohláska', 'samohláska s dĺžňom, vyslovujeme ju dlho'],
    ['krátká samohláska', 'samohláska bez čárky, vyslovujeme ji krátce', 'krátka samohláska', 'samohláska bez dĺžňa, vyslovujeme ju krátko'],
  ],
  'r1-pozdrav': [
    ['pozdrav', 'slova, kterými se vítáme, například Dobrý den', 'pozdrav', 'slová, ktorými sa vítame, napríklad Dobrý deň'],
    ['představení', 'řekneme své jméno, například Jmenuji se Ema', 'predstavenie', 'povieme svoje meno, napríklad Volám sa Ema'],
  ],
  'r1-vypraveni-obrazek': [
    ['vyprávění', 'povídání o tom, co se stalo', 'rozprávanie', 'rozprávanie o tom, čo sa stalo'],
    ['obrázek', 'kresba, podle které vyprávíme', 'obrázok', 'kresba, podľa ktorej rozprávame'],
  ],
  'r1-pohadka-rikadlo': [
    ['pohádka', 'vymyšlený příběh, kde dobro vítězí nad zlem', 'rozprávka', 'vymyslený príbeh, kde dobro víťazí nad zlom'],
    ['říkadlo', 'krátká veselá básnička, často k rozpočítávání', 'riekanka', 'krátka veselá básnička, často na rozpočítavanie'],
  ],
  'r1-postavy': [
    ['postava', 'osoba nebo zvíře, které v příběhu vystupuje', 'postava', 'osoba alebo zviera, ktoré v príbehu vystupuje'],
    ['hrdina', 'hlavní postava příběhu', 'hrdina', 'hlavná postava príbehu'],
  ],
  'r2-porozumeni-textu': [
    ['porozumění', 'rozumíme tomu, co čteme', 'porozumenie', 'rozumieme tomu, čo čítame'],
    ['informace', 'zpráva nebo údaj, který se z textu dozvíme', 'informácia', 'správa alebo údaj, ktorý sa z textu dozvieme'],
  ],
  'r2-druhy-vet': [
    ['věta oznamovací', 'věta, která něco oznamuje a končí tečkou', 'oznamovacia veta', 'veta, ktorá niečo oznamuje a končí bodkou'],
    ['věta tázací', 'věta, kterou se ptáme a končí otazníkem', 'opytovacia veta', 'veta, ktorou sa pýtame a končí otáznikom'],
  ],
  'r2-pravopis-u': [
    ['ú na začátku slova', 'na začátku slova píšeme ú s čárkou, například úkol', 'ú na začiatku slova', 'na začiatku slova píšeme ú s dĺžňom, napríklad úloha'],
    ['ů uprostřed slova', 'uprostřed a na konci slova píšeme ů s kroužkem, například dům', 'ú v slovenčine', 'v slovenčine píšeme ú s dĺžňom, napríklad dom má krátke o a úloha dlhé ú'],
  ],
  'r2-slabiky-de-te-ne': [
    ['slabika dě', 'slabiku dě vyslovujeme měkce a píšeme s háčkem nad e', 'mäkká spoluhláska', 'spoluhláska ď, ť, ň, ľ sa vyslovuje mäkko'],
    ['slabika mě', 've slabice mě píšeme ě, například měsíc', 'slabika de, te, ne, le', 'slabiky de, te, ne, le vyslovujeme mäkko, ale píšeme bez mäkčeňa'],
  ],
  'r2-popis': [
    ['popis', 'text, který říká, jak něco vypadá', 'opis', 'text, ktorý hovorí, ako niečo vyzerá'],
    ['vlastnost', 'jaký někdo nebo něco je, například velký nebo hodný', 'vlastnosť', 'aký niekto alebo niečo je, napríklad veľký alebo dobrý'],
  ],
  'r2-vzkaz-pozvanka': [
    ['vzkaz', 'krátká zpráva pro někoho, kdo právě není u nás', 'odkaz', 'krátka správa pre niekoho, kto práve nie je pri nás'],
    ['pozvánka', 'text, kterým někoho zveme, například na oslavu', 'pozvánka', 'text, ktorým niekoho pozývame, napríklad na oslavu'],
  ],
  'r2-basen-vers': [
    ['verš', 'jeden řádek básně', 'verš', 'jeden riadok básne'],
    ['rým', 'slova na konci veršů, která znějí podobně', 'rým', 'slová na konci veršov, ktoré znejú podobne'],
  ],
  'r2-bajka': [
    ['bajka', 'krátký příběh, často o zvířatech, s poučením', 'bájka', 'krátky príbeh, často o zvieratách, s poučením'],
    ['poučení', 'co si z příběhu máme zapamatovat', 'poučenie', 'čo si z príbehu máme zapamätať'],
  ],
};

const ULOHY_CS: string[][] = [
  ['r1-vety-porozumeni', 'Která věta je napsaná správně?', 'Sam běží domů.', 'Sam běží domů', 'běží Sam domů.'],
  ['r1-vety-porozumeni', 'Kolik slov má věta „Máma vaří polévku.“?', '3', '2', '4'],
  ['r1-vety-porozumeni', 'Co dělá Sam ve větě „Sam čte knihu.“?', 'čte', 'spí', 'jí'],
  ['r1-dlouhe-kratke', 'Ve kterém slově je dlouhá samohláska?', 'máma', 'mama', 'pes'],
  ['r1-dlouhe-kratke', 'Které slovo má krátkou samohlásku?', 'les', 'lés', 'dům'],
  ['r1-dlouhe-kratke', 'Jak vyslovujeme Á?', 'dlouze', 'krátce', 'vůbec'],
  ['r1-pozdrav', 'Jak pozdravíme paní učitelku ráno?', 'Dobrý den.', 'Ahoj, čau.', 'Na shledanou.'],
  ['r1-pozdrav', 'Co řekneme, když odcházíme?', 'Na shledanou.', 'Dobrý den.', 'Prosím.'],
  ['r1-pozdrav', 'Jak se představíme?', 'Jmenuji se Ema.', 'Ema jsem kniha.', 'Jsem hezká.'],
  ['r1-vypraveni-obrazek', 'Co řekneme nejdřív, když vyprávíme podle obrázku?', 'Kdo na obrázku je a kde je.', 'Konec příběhu.', 'Nic.'],
  ['r1-vypraveni-obrazek', 'Na obrázku Sam sbírá jablka. Co Sam dělá?', 'sbírá jablka', 'spí', 'plave'],
  ['r1-vypraveni-obrazek', 'Proč vyprávíme podle obrázku v pořadí?', 'Aby příběh dával smysl.', 'Aby byl delší.', 'Aby nikdo nerozuměl.'],
  ['r1-pohadka-rikadlo', 'Kdo často vystupuje v pohádce?', 'princezna a drak', 'řidič autobusu', 'paní prodavačka'],
  ['r1-pohadka-rikadlo', 'Jak pohádka obvykle končí?', 'Dobro zvítězí.', 'Všichni usnou navždy.', 'Bez konce.'],
  ['r1-pohadka-rikadlo', 'K čemu slouží rozpočítávadlo?', 'Vybereme, kdo začne hru.', 'Uvaříme polévku.', 'Změříme délku.'],
  ['r1-postavy', 'Kdo je hlavní postava příběhu o Samovi a ztraceném míči?', 'Sam', 'míč', 'zahrada'],
  ['r1-postavy', 'Co je postava?', 'Osoba nebo zvíře v příběhu.', 'Stránka knihy.', 'Nadpis.'],
  ['r1-postavy', 'Která postava je zvíře?', 'pes Sam', 'král', 'princezna'],
  ['r2-porozumeni-textu', 'Sam našel pod stromem červený míč. Kde Sam míč našel?', 'pod stromem', 'v řece', 'na střeše'],
  ['r2-porozumeni-textu', 'Ema si vzala deštník, protože pršelo. Proč si Ema vzala deštník?', 'protože pršelo', 'protože svítilo slunce', 'protože měla hlad'],
  ['r2-porozumeni-textu', 'Co uděláme, když textu nerozumíme?', 'Přečteme ho znovu pomalu.', 'Knihu zavřeme navždy.', 'Přeskočíme všechny stránky.'],
  ['r2-druhy-vet', 'Jaká je věta „Kolik je hodin?“?', 'tázací', 'oznamovací', 'rozkazovací'],
  ['r2-druhy-vet', 'Jaká je věta „Zavři dveře!“?', 'rozkazovací', 'tázací', 'oznamovací'],
  ['r2-druhy-vet', 'Jaká je věta „Dnes svítí slunce.“?', 'oznamovací', 'tázací', 'přací'],
  ['r2-pravopis-u', 'Které slovo je napsané správně?', 'úkol', 'ůkol', 'ukol'],
  ['r2-pravopis-u', 'Které slovo je napsané správně?', 'dům', 'dúm', 'dum'],
  ['r2-pravopis-u', 'Kde píšeme ů?', 'uprostřed a na konci slova', 'na začátku slova', 'nikde'],
  ['r2-slabiky-de-te-ne', 'Které slovo je napsané správně?', 'děti', 'deti', 'ďeti'],
  ['r2-slabiky-de-te-ne', 'Které slovo je napsané správně?', 'měsíc', 'mesíc', 'mňesíc'],
  ['r2-slabiky-de-te-ne', 'Které slovo je napsané správně?', 'tělo', 'telo', 'ťelo'],
  ['r2-popis', 'Co patří do popisu kočky?', 'Má hebkou srst a dlouhý ocas.', 'Včera jsem ji viděl.', 'Kočko, pojď sem!'],
  ['r2-popis', 'Které slovo popisuje, jaký Sam je?', 'hodný', 'běží', 'doma'],
  ['r2-popis', 'Proč při popisu postupujeme v pořadí?', 'Aby si čtenář věc dobře představil.', 'Aby popis byl kratší.', 'Aby nikdo nevěděl, co popisujeme.'],
  ['r2-vzkaz-pozvanka', 'Co musí být na pozvánce na oslavu?', 'kdy a kde oslava bude', 'jen obrázek', 'nic'],
  ['r2-vzkaz-pozvanka', 'Komu píšeme vzkaz?', 'Tomu, kdo právě není u nás.', 'Jen paní učitelce.', 'Nikomu.'],
  ['r2-vzkaz-pozvanka', 'Která věta patří na pozvánku?', 'Zvu tě v sobotu na oslavu.', 'Včera pršelo.', 'Kolik je hodin?'],
  ['r2-basen-vers', 'Co je verš?', 'jeden řádek básně', 'celá kniha', 'nadpis'],
  ['r2-basen-vers', 'Která slova se rýmují?', 'les – pes', 'les – strom', 'pes – kočka'],
  ['r2-basen-vers', 'Jak se jmenuje skupina veršů?', 'sloka', 'věta', 'kapitola'],
  ['r2-bajka', 'Kdo v bajce často vystupuje?', 'zvířata', 'auta', 'počítače'],
  ['r2-bajka', 'Co má bajka na konci?', 'poučení', 'recept', 'mapu'],
  ['r2-bajka', 'Liška v bajce pochválila vráně hlas, aby jí vypadl sýr. Jaká byla liška?', 'chytrá a lstivá', 'hodná a upřímná', 'unavená'],
];

import { SK_1_2 } from './banka-1-2-sk.ts';

// SK varianty jsou ve stejnem poradi jako ceske radky vyse.
export const ULOHY_1_2: UlohaRadek[] = ULOHY_CS.map((r, i) => {
  const sk = SK_1_2[i];
  if (!sk) throw new Error(`Chybi SK varianta ulohy c. ${i}: ${r[1]}`);
  return [...r, ...sk] as UlohaRadek;
});
