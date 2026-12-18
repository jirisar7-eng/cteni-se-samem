// Kuratorovane pojmy a ulohy pro 3.-4. rocnik (vlastni texty a ulohy).
// SK varianty ve stejnem poradi v banka-3-4-sk.ts.
import type { PojmyMap, UlohaRadek } from './banka-typy.ts';
import { SK_3_4 } from './banka-3-4-sk.ts';

export const POJMY_3_4: PojmyMap = {
  'r3-porozumeni': [
    ['hlavní myšlenka', 'nejdůležitější sdělení textu', 'hlavná myšlienka', 'najdôležitejšie posolstvo textu'],
    ['nadpis', 'název textu, který napoví, o čem text je', 'nadpis', 'názov textu, ktorý napovie, o čom text je'],
  ],
  'r3-vyznam-slov': [
    ['synonyma', 'slova stejného nebo podobného významu', 'synonymá', 'slová rovnakého alebo podobného významu'],
    ['antonyma', 'slova opačného významu', 'antonymá', 'slová opačného významu'],
  ],
  'r3-podstatna-jmena': [
    ['rod podstatného jména', 'mužský, ženský nebo střední', 'rod podstatného mena', 'mužský, ženský alebo stredný'],
    ['pád', 'tvar podstatného jména podle otázky, například koho, čeho', 'pád', 'tvar podstatného mena podľa otázky, napríklad koho, čoho'],
  ],
  'r3-slovesa': [
    ['osoba slovesa', 'kdo děj vykonává: já, ty, on, my, vy, oni', 'osoba slovesa', 'kto dej vykonáva: ja, ty, on, my, vy, oni'],
    ['čas slovesa', 'minulý, přítomný nebo budoucí', 'čas slovesa', 'minulý, prítomný alebo budúci'],
  ],
  'r3-veta-souveti': [
    ['věta jednoduchá', 'věta s jedním přísudkem', 'jednoduchá veta', 'veta s jedným prísudkom'],
    ['souvětí', 'spojení dvou a více vět', 'súvetie', 'spojenie dvoch a viacerých viet'],
  ],
  'r3-vypravovani': [
    ['zápletka', 'část příběhu, kde se něco zkomplikuje', 'zápletka', 'časť príbehu, kde sa niečo skomplikuje'],
    ['osnova', 'krátké body, podle kterých vypravujeme', 'osnova', 'krátke body, podľa ktorých rozprávame'],
  ],
  'r3-popis-postupu': [
    ['pracovní postup', 'popis kroků, jak něco vyrobit nebo udělat', 'pracovný postup', 'opis krokov, ako niečo vyrobiť alebo urobiť'],
    ['krok postupu', 'jedna část postupu, například nejdřív, potom, nakonec', 'krok postupu', 'jedna časť postupu, napríklad najskôr, potom, nakoniec'],
  ],
  'r3-povest': [
    ['pověst', 'příběh spojený s místem nebo dávnou událostí, může mít pravdivé jádro', 'povesť', 'príbeh spojený s miestom alebo dávnou udalosťou, môže mať pravdivé jadro'],
    ['místní pověst', 'pověst o konkrétním místě, například o hradu nebo skále', 'miestna povesť', 'povesť o konkrétnom mieste, napríklad o hrade alebo skale'],
  ],
  'r3-pohadka-druhy': [
    ['lidová pohádka', 'pohádka, kterou si lidé vyprávěli po generace a autor není známý', 'ľudová rozprávka', 'rozprávka, ktorú si ľudia rozprávali po generácie a autor nie je známy'],
    ['autorská pohádka', 'pohádka, kterou napsal známý spisovatel', 'autorská rozprávka', 'rozprávka, ktorú napísal známy spisovateľ'],
  ],
  'r4-porozumeni-informace': [
    ['klíčová informace', 'důležitý údaj, který v textu hledáme', 'kľúčová informácia', 'dôležitý údaj, ktorý v texte hľadáme'],
    ['shrnutí', 'stručné zopakování hlavních informací vlastními slovy', 'zhrnutie', 'stručné zopakovanie hlavných informácií vlastnými slovami'],
  ],
  'r4-stavba-slova': [
    ['kořen slova', 'společná část příbuzných slov', 'koreň slova', 'spoločná časť príbuzných slov'],
    ['předpona', 'část slova před kořenem, například pře- ve slově přečíst', 'predpona', 'časť slova pred koreňom, napríklad pre- v slove prečítať'],
  ],
  'r4-vzory-podstatnych': [
    ['vzor podstatného jména', 'vzorové slovo, podle kterého skloňujeme další podstatná jména', 'vzor podstatného mena', 'vzorové slovo, podľa ktorého skloňujeme ďalšie podstatné mená'],
    ['skloňování', 'změna tvaru jména podle pádu a čísla', 'skloňovanie', 'zmena tvaru mena podľa pádu a čísla'],
  ],
  'r4-slovesa-zpusob': [
    ['způsob oznamovací', 'sloveso oznamuje děj, například čtu', 'oznamovací spôsob', 'sloveso oznamuje dej, napríklad čítam'],
    ['způsob rozkazovací', 'sloveso přikazuje, například čti!', 'rozkazovací spôsob', 'sloveso prikazuje, napríklad čítaj!'],
  ],
  'r4-podmet-prisudek': [
    ['podmět', 'kdo nebo co děj vykonává, ptáme se kdo, co', 'podmet', 'kto alebo čo dej vykonáva, pýtame sa kto, čo'],
    ['přísudek', 'co podmět dělá, obvykle sloveso', 'prísudok', 'čo podmet robí, zvyčajne sloveso'],
  ],
  'r4-shoda': [
    ['shoda přísudku s podmětem', 'koncovka příčestí se řídí rodem a číslem podmětu', 'zhoda prísudku s podmetom', 'koncovka minulého času sa riadi rodom a číslom podmetu'],
    ['příčestí minulé', 'tvar slovesa v minulém čase, například hráli, hrály', 'minulý čas slovesa', 'tvar slovesa v minulom čase, napríklad hrali'],
  ],
  'r4-dopis': [
    ['oslovení', 'začátek dopisu, například Milá babičko', 'oslovenie', 'začiatok listu, napríklad Milá babka'],
    ['podpis', 'jméno odesílatele na konci dopisu', 'podpis', 'meno odosielateľa na konci listu'],
  ],
  'r4-zprava-oznameni': [
    ['zpráva', 'krátký text o tom, co se stalo', 'správa', 'krátky text o tom, čo sa stalo'],
    ['oznámení', 'krátký text, který něco oznamuje předem, například konání akce', 'oznámenie', 'krátky text, ktorý niečo oznamuje vopred, napríklad konanie akcie'],
  ],
  'r4-dobrodruzna': [
    ['dobrodružství', 'napínavá a nebezpečná událost', 'dobrodružstvo', 'napínavá a nebezpečná udalosť'],
    ['napětí', 'pocit, že nevíme, jak příběh dopadne', 'napätie', 'pocit, že nevieme, ako príbeh dopadne'],
  ],
  'r4-autor-vypravec': [
    ['autor', 'spisovatel, který text napsal', 'autor', 'spisovateľ, ktorý text napísal'],
    ['vypravěč', 'hlas, který v příběhu vypráví, nemusí být autor', 'rozprávač', 'hlas, ktorý v príbehu rozpráva, nemusí byť autor'],
  ],
};

const ULOHY_CS: string[][] = [
  ['r3-porozumeni', 'Text: „Sam celé odpoledne hledal ztracený klíč. Našel ho až večer v kapse kabátu.“ Kde byl klíč?', 'v kapse kabátu', 'pod stromem', 'v kuchyni'],
  ['r3-porozumeni', 'Co je hlavní myšlenka textu o tom, že Sam pomáhal sousedce s nákupem?', 'Sam je ochotný pomáhat.', 'Nákup byl těžký.', 'Sousedka bydlí blízko.'],
  ['r3-porozumeni', 'Proč čteme nadpis před textem?', 'Napoví, o čem text bude.', 'Je to povinné.', 'Nadpis je nejdelší.'],
  ['r3-vyznam-slov', 'Které slovo je nadřazené ke slovu „jablko“?', 'ovoce', 'hruška', 'strom'],
  ['r3-vyznam-slov', 'Která slova jsou synonyma?', 'rychlý – hbitý', 'rychlý – pomalý', 'rychlý – velký'],
  ['r3-vyznam-slov', 'Která slova jsou antonyma?', 'den – noc', 'den – ráno', 'noc – večer'],
  ['r3-podstatna-jmena', 'Jakého rodu je podstatné jméno „škola“?', 'ženského', 'mužského', 'středního'],
  ['r3-podstatna-jmena', 'V jakém čísle je slovo „psi“?', 'množném', 'jednotném', 'žádném'],
  ['r3-podstatna-jmena', 'Na který pád se ptáme otázkami koho, čeho?', '2. pád', '1. pád', '4. pád'],
  ['r3-slovesa', 'V jakém čase je sloveso „četl“?', 'minulém', 'přítomném', 'budoucím'],
  ['r3-slovesa', 'Která osoba je ve větě „My zpíváme.“?', '1. osoba množného čísla', '3. osoba jednotného čísla', '2. osoba jednotného čísla'],
  ['r3-slovesa', 'Které slovo je sloveso v budoucím čase?', 'přečtu', 'čtu', 'četl jsem'],
  ['r3-veta-souveti', 'Která věta je souvětí?', 'Sam přišel domů a hned si umyl ruce.', 'Sam přišel domů.', 'Sam a Ema přišli domů.'],
  ['r3-veta-souveti', 'Kolik přísudků má věta jednoduchá?', 'jeden', 'dva', 'žádný'],
  ['r3-veta-souveti', 'Čím spojujeme věty v souvětí?', 'spojkami, například a, ale, protože', 'tečkami', 'nadpisy'],
  ['r3-vypravovani', 'Co patří na začátek vypravování?', 'úvod – kdo, kde a kdy', 'závěr', 'podpis'],
  ['r3-vypravovani', 'Co je zápletka?', 'část, kde se něco zkomplikuje', 'nadpis příběhu', 'seznam postav'],
  ['r3-vypravovani', 'K čemu slouží osnova?', 'Pomáhá vyprávět v pořadí.', 'Nahrazuje příběh.', 'Je to obrázek.'],
  ['r3-popis-postupu', 'Které slovo patří na začátek postupu?', 'nejdřív', 'nakonec', 'potom'],
  ['r3-popis-postupu', 'Co musí popis postupu obsahovat?', 'kroky v správném pořadí', 'vtipy', 'rým'],
  ['r3-popis-postupu', 'Která věta patří do popisu postupu?', 'Potom těsto nalijeme do formy.', 'Koláč byl výborný.', 'Mám rád koláče.'],
  ['r3-povest', 'Čím se pověst liší od pohádky?', 'Váže se k místu nebo události a může mít pravdivé jádro.', 'Je vždy kratší.', 'Nemá postavy.'],
  ['r3-povest', 'O čem může být místní pověst?', 'o starém hradu nad vsí', 'o receptu na polévku', 'o jízdním řádu'],
  ['r3-povest', 'Proč si lidé pověsti vyprávěli?', 'Aby si pamatovali příběhy svého kraje.', 'Aby se naučili počítat.', 'Aby nemuseli číst.'],
  ['r3-pohadka-druhy', 'Kdo napsal lidovou pohádku?', 'autor není známý, vyprávěla se po generace', 'jeden známý spisovatel', 'paní učitelka'],
  ['r3-pohadka-druhy', 'Co je autorská pohádka?', 'pohádka od známého spisovatele', 'pohádka bez autora', 'pohádka bez postav'],
  ['r3-pohadka-druhy', 'Který znak patří k pohádce?', 'kouzelné předměty a číslo tři', 'jízdní řád', 'recept'],
  ['r4-porozumeni-informace', 'V textu hledáme, kdy začíná představení. Kterou informaci hledáme?', 'čas začátku', 'jméno autora', 'barvu opony'],
  ['r4-porozumeni-informace', 'Co je shrnutí textu?', 'stručné zopakování hlavních informací vlastními slovy', 'opis celého textu', 'nadpis'],
  ['r4-porozumeni-informace', 'Kde v knize najdeme seznam kapitol?', 'v obsahu', 'na obálce', 'v rejstříku jmen'],
  ['r4-stavba-slova', 'Jaký je kořen slova „přečíst“?', 'číst', 'pře', 'přečíst'],
  ['r4-stavba-slova', 'Která slova jsou příbuzná?', 'les, lesník, lesní', 'les, pes, ves', 'les, lesk, lest'],
  ['r4-stavba-slova', 'Co je předpona ve slově „odnést“?', 'od-', 'nést', '-st'],
  ['r4-vzory-podstatnych', 'Podle kterého vzoru skloňujeme slovo „žena“?', 'žena', 'růže', 'kost'],
  ['r4-vzory-podstatnych', 'Jakého rodu je vzor „město“?', 'středního', 'mužského', 'ženského'],
  ['r4-vzory-podstatnych', 'Který vzor je mužského rodu životného?', 'pán', 'hrad', 'stroj'],
  ['r4-slovesa-zpusob', 'V jakém způsobu je sloveso „Čti!“?', 'rozkazovacím', 'oznamovacím', 'podmiňovacím'],
  ['r4-slovesa-zpusob', 'Která věta je v podmiňovacím způsobu?', 'Kdyby pršelo, zůstali bychom doma.', 'Prší.', 'Zůstaň doma!'],
  ['r4-slovesa-zpusob', 'V jakém způsobu je sloveso „čtu“?', 'oznamovacím', 'rozkazovacím', 'podmiňovacím'],
  ['r4-podmet-prisudek', 'Jaký je podmět ve větě „Sam čte knihu.“?', 'Sam', 'čte', 'knihu'],
  ['r4-podmet-prisudek', 'Jaký je přísudek ve větě „Ptáci zpívají.“?', 'zpívají', 'ptáci', 'věta nemá přísudek'],
  ['r4-podmet-prisudek', 'Na podmět se ptáme otázkou:', 'kdo, co?', 'koho, čeho?', 'komu, čemu?'],
  ['r4-shoda', 'Která věta je napsaná správně?', 'Děti si hrály na zahradě.', 'Děti si hráli na zahradě.', 'Děti si hrála na zahradě.'],
  ['r4-shoda', 'Která věta je napsaná správně?', 'Psi štěkali celou noc.', 'Psi štěkaly celou noc.', 'Psi štěkala celou noc.'],
  ['r4-shoda', 'Která věta je napsaná správně?', 'Dívky zpívaly hezky.', 'Dívky zpívali hezky.', 'Dívky zpívalo hezky.'],
  ['r4-dopis', 'Co píšeme na začátek dopisu babičce?', 'Milá babičko,', 'S pozdravem', 'P. S.'],
  ['r4-dopis', 'Co patří na konec dopisu?', 'rozloučení a podpis', 'oslovení', 'nadpis'],
  ['r4-dopis', 'Proč v dopise píšeme datum?', 'Aby příjemce věděl, kdy byl dopis napsán.', 'Je to ozdoba.', 'Datum se nepíše.'],
  ['r4-zprava-oznameni', 'Co je zpráva?', 'krátký text o tom, co se stalo', 'dlouhý příběh', 'báseň'],
  ['r4-zprava-oznameni', 'Který text je oznámení?', 'V sobotu se koná školní jarmark.', 'Včera se konal školní jarmark.', 'Jarmark byl krásný.'],
  ['r4-zprava-oznameni', 'Na které otázky má zpráva odpovědět?', 'kdo, co, kdy a kde', 'jen proč', 'žádné'],
  ['r4-dobrodruzna', 'Co vytváří v příběhu napětí?', 'nebezpečí a nejistota, jak to dopadne', 'dlouhý popis pokoje', 'seznam jmen'],
  ['r4-dobrodruzna', 'Kdo je hrdina dobrodružného příběhu?', 'postava, která překonává překážky', 'vypravěč', 'čtenář'],
  ['r4-dobrodruzna', 'Kde se dobrodružný příběh často odehrává?', 'v neznámém a nebezpečném prostředí', 'jen ve škole', 'v učebnici'],
  ['r4-autor-vypravec', 'Kdo je autor knihy?', 'spisovatel, který ji napsal', 'hlavní postava', 'ilustrátor'],
  ['r4-autor-vypravec', 'Může být vypravěč zároveň postavou příběhu?', 'ano, když vypráví v první osobě', 'ne, nikdy', 'jen v pohádce'],
  ['r4-autor-vypravec', 'Kdo kreslí obrázky do knihy?', 'ilustrátor', 'autor textu vždy sám', 'knihovník'],
];

export const ULOHY_3_4: UlohaRadek[] = ULOHY_CS.map((r, i) => {
  const sk = SK_3_4[i];
  if (!sk) throw new Error(`Chybi SK varianta ulohy c. ${i}: ${r[1]}`);
  return [...r, ...sk] as UlohaRadek;
});
