// Kuratorovane pojmy a ulohy pro 5.-6. rocnik (vlastni texty a ulohy).
// SK varianty ve stejnem poradi v banka-5-6-sk.ts.
import type { PojmyMap, UlohaRadek } from './banka-typy.ts';
import { SK_5_6 } from './banka-5-6-sk.ts';

export const POJMY_5_6: PojmyMap = {
  'r5-porozumeni': [
    ['záměr autora', 'co chce autor textem sdělit nebo čeho chce dosáhnout', 'zámer autora', 'čo chce autor textom oznámiť alebo čo chce dosiahnuť'],
    ['názor', 'vlastní pohled na věc, který lze obhajovat argumenty', 'názor', 'vlastný pohľad na vec, ktorý možno obhajovať argumentmi'],
  ],
  'r5-jazyk-nareci': [
    ['spisovný jazyk', 'podoba jazyka používaná ve škole, v knihách a v úředním styku', 'spisovný jazyk', 'podoba jazyka používaná v škole, v knihách a v úradnom styku'],
    ['nářečí', 'místní podoba jazyka v určitém kraji', 'nárečie', 'miestna podoba jazyka v určitom kraji'],
  ],
  'r5-stavba-slova-prohloubeni': [
    ['odvozování', 'tvoření nových slov předponami a příponami', 'odvodzovanie', 'tvorenie nových slov predponami a príponami'],
    ['slova příbuzná', 'slova se společným kořenem a souvisejícím významem', 'príbuzné slová', 'slová so spoločným koreňom a súvisiacim významom'],
  ],
  'r5-predpony-s-z-vz': [
    ['předpona s-', 'píšeme u slov s významem směřování dolů, z povrchu pryč nebo dohromady', 'predpona s-', 'píšeme pri slovách s významom smerovania nadol, z povrchu preč alebo dohromady'],
    ['předpona z-', 'píšeme u slov s významem změny stavu, například zčervenat', 'predpona z-', 'píšeme pri slovách s významom zmeny stavu, napríklad sčervenieť'],
  ],
  'r5-skupiny-be-pe-ve-me': [
    ['skupina bě', 've slovech jako běhat píšeme bě', 'rytmický zákon', 'po dlhej slabike nasleduje v slovenčine krátka slabika'],
    ['skupina bje', 've slovech jako objednat píšeme bje, protože předpona ob- se spojuje s kořenem', 'dlhá slabika', 'slabika s dlhou samohláskou alebo dvojhláskou'],
  ],
  'r5-pridavna-jmena': [
    ['přídavné jméno tvrdé', 'skloňuje se podle vzoru mladý', 'tvrdé prídavné meno', 'skloňuje sa podľa vzoru pekný'],
    ['přídavné jméno měkké', 'skloňuje se podle vzoru jarní', 'mäkké prídavné meno', 'skloňuje sa podľa vzoru cudzí'],
  ],
  'r5-zajmena-cislovky': [
    ['zájmeno osobní', 'zastupuje osobu, například já, ty, on', 'osobné zámeno', 'zastupuje osobu, napríklad ja, ty, on'],
    ['číslovka řadová', 'určuje pořadí, například první, druhý', 'radová číslovka', 'určuje poradie, napríklad prvý, druhý'],
  ],
  'r5-skladba': [
    ['základní skladební dvojice', 'podmět a přísudek', 'základná skladobná dvojica', 'podmet a prísudok'],
    ['holý podmět', 'podmět vyjádřený jedním slovem bez rozvíjejících členů', 'holý podmet', 'podmet vyjadrený jedným slovom bez rozvíjajúcich členov'],
  ],
  'r5-popis-vypravovani': [
    ['přímá řeč', 'doslovná slova postavy, píšeme je do uvozovek', 'priama reč', 'doslovné slová postavy, píšeme ich do úvodzoviek'],
    ['popis předmětu', 'text o tom, jak předmět vypadá a k čemu slouží', 'opis predmetu', 'text o tom, ako predmet vyzerá a na čo slúži'],
  ],
  'r5-reklama-vzkaz': [
    ['reklama', 'text, který má zaujmout a přesvědčit k nákupu nebo návštěvě', 'reklama', 'text, ktorý má zaujať a presvedčiť na nákup alebo návštevu'],
    ['slogan', 'krátká zapamatovatelná věta v reklamě', 'slogan', 'krátka zapamätateľná veta v reklame'],
  ],
  'r5-poezie-proza-drama': [
    ['poezie', 'literatura ve verších', 'poézia', 'literatúra vo veršoch'],
    ['próza', 'literatura psaná v souvislých větách, ne ve verších', 'próza', 'literatúra písaná v súvislých vetách, nie vo veršoch'],
  ],
  'r6-porozumeni': [
    ['klíčová slova', 'nejdůležitější slova, podle kterých poznáme téma textu', 'kľúčové slová', 'najdôležitejšie slová, podľa ktorých poznáme tému textu'],
    ['závěr z textu', 'to, co z informací v textu vyplývá', 'záver z textu', 'to, čo z informácií v texte vyplýva'],
  ],
  'r6-utvary-jazyka': [
    ['slang', 'mluva určité skupiny lidí, například žáků nebo sportovců', 'slang', 'reč určitej skupiny ľudí, napríklad žiakov alebo športovcov'],
    ['jazyková příručka', 'kniha nebo web, kde ověříme pravopis a tvary slov', 'jazyková príručka', 'kniha alebo web, kde overíme pravopis a tvary slov'],
  ],
  'r6-zvukova-stranka': [
    ['slovní přízvuk', 'důraz na první slabice slova v češtině a slovenštině', 'slovný prízvuk', 'dôraz na prvej slabike slova v slovenčine a češtine'],
    ['spisovná výslovnost', 'výslovnost podle pravidel spisovného jazyka', 'spisovná výslovnosť', 'výslovnosť podľa pravidiel spisovného jazyka'],
  ],
  'r6-tvoreni-slov': [
    ['slovotvorný základ', 'část slova, ze které vzniklo nové slovo', 'slovotvorný základ', 'časť slova, z ktorej vzniklo nové slovo'],
    ['slovotvorný prostředek', 'předpona nebo přípona, kterou nové slovo vzniklo', 'slovotvorný prostriedok', 'predpona alebo prípona, ktorou nové slovo vzniklo'],
  ],
  'r6-tvaroslovi-jmena': [
    ['skloňování', 'změna tvaru jmen podle pádu a čísla', 'skloňovanie', 'zmena tvaru mien podľa pádu a čísla'],
    ['životnost', 'u mužského rodu rozlišujeme životná a neživotná podstatná jména', 'životnosť', 'pri mužskom rode rozlišujeme životné a neživotné podstatné mená'],
  ],
  'r6-slovesa': [
    ['slovesný rod činný', 'podmět děj vykonává, například Sam čte', 'činný slovesný rod', 'podmet dej vykonáva, napríklad Sam číta'],
    ['slovesný rod trpný', 'podmět je dějem zasažen, například kniha je čtena', 'trpný slovesný rod', 'podmet je dejom zasiahnutý, napríklad kniha je čítaná'],
  ],
  'r6-vetne-cleny': [
    ['předmět', 'větný člen, na který se ptáme pádovými otázkami kromě 1. a 5. pádu', 'predmet', 'vetný člen, na ktorý sa pýtame pádovými otázkami okrem 1. a 5. pádu'],
    ['přívlastek', 'rozvíjí podstatné jméno, ptáme se jaký, který, čí', 'prívlastok', 'rozvíja podstatné meno, pýtame sa aký, ktorý, čí'],
  ],
  'r6-popis-zprava-vytah': [
    ['výtah', 'stručné shrnutí hlavních myšlenek textu', 'výťah', 'stručné zhrnutie hlavných myšlienok textu'],
    ['popis pracovního postupu', 'popis kroků činnosti v pořadí', 'opis pracovného postupu', 'opis krokov činnosti v poradí'],
  ],
  'r6-baje-epos': [
    ['báj', 'příběh o bozích a hrdinech, kterým lidé dříve vysvětlovali svět', 'báj', 'príbeh o bohoch a hrdinoch, ktorým ľudia skôr vysvetľovali svet'],
    ['epos', 'rozsáhlá veršovaná skladba o hrdinských činech', 'epos', 'rozsiahla veršovaná skladba o hrdinských činoch'],
  ],
  'r6-pohadka-povest': [
    ['moderní pohádka', 'pohádka ze současnosti, často s humorem', 'moderná rozprávka', 'rozprávka zo súčasnosti, často s humorom'],
    ['pověst', 'příběh spojený s místem nebo minulostí', 'povesť', 'príbeh spojený s miestom alebo minulosťou'],
  ],
  'r6-literarni-pojmy': [
    ['přirovnání', 'srovnání pomocí slova jako, například rychlý jako vítr', 'prirovnanie', 'porovnanie pomocou slova ako, napríklad rýchly ako vietor'],
    ['personifikace', 'neživá věc jedná jako člověk, například strom šeptá', 'personifikácia', 'neživá vec koná ako človek, napríklad strom šepká'],
  ],
};

const ULOHY_CS: string[][] = [
  ['r5-porozumeni', 'Reklama říká: „Nejlepší boty na světě!“ Co je záměrem autora?', 'přesvědčit k nákupu', 'popsat výrobu bot', 'vyprávět příběh'],
  ['r5-porozumeni', 'Která věta vyjadřuje názor?', 'Myslím, že čtení je důležité.', 'Kniha má 100 stran.', 'Škola začíná v osm.'],
  ['r5-porozumeni', 'Text tvrdí, že Sam trénoval každý den a vyhrál závod. Co z textu vyplývá?', 'Trénink mu pomohl vyhrát.', 'Závod byl krátký.', 'Sam má rád běhání od dětství.'],
  ['r5-jazyk-nareci', 'Kde použijeme spisovný jazyk?', 've slohové práci a v úředním dopise', 'jen doma', 'jen v písničkách'],
  ['r5-jazyk-nareci', 'Co je nářečí?', 'místní podoba jazyka v kraji', 'cizí jazyk', 'chyba v pravopise'],
  ['r5-jazyk-nareci', 'Slovo „šufánek“ (naběračka) je příklad:', 'nářečí', 'spisovného jazyka', 'slangu sportovců'],
  ['r5-stavba-slova-prohloubeni', 'Které slovo vzniklo odvozením od slova „učit“?', 'učitel', 'škola', 'kniha'],
  ['r5-stavba-slova-prohloubeni', 'Které přídavné jméno je napsané správně?', 'pražský', 'pražsský', 'pražcký'],
  ['r5-stavba-slova-prohloubeni', 'Ve kterém slově jsou zdvojené souhlásky?', 'kamenný', 'kamen', 'kamený'],
  ['r5-predpony-s-z-vz', 'Které slovo je napsané správně?', 'sbírat', 'zbírat', 'vzsbírat'],
  ['r5-predpony-s-z-vz', 'Které slovo je napsané správně?', 'zčervenat', 'sčervenat', 'vzčervenat'],
  ['r5-predpony-s-z-vz', 'Která věta je napsaná správně?', 'Šel s bratrem do školy.', 'Šel z bratrem do školy.', 'Šel vz bratrem do školy.'],
  ['r5-skupiny-be-pe-ve-me', 'Které slovo je napsané správně?', 'běhat', 'bjehat', 'behat'],
  ['r5-skupiny-be-pe-ve-me', 'Které slovo je napsané správně?', 'objednat', 'obědnat', 'objednat s háčkem'],
  ['r5-skupiny-be-pe-ve-me', 'Které slovo je napsané správně?', 'rozumět', 'rozumjet', 'rozumet'],
  ['r5-pridavna-jmena', 'Podle kterého vzoru skloňujeme „mladý“?', 'mladý – tvrdý vzor', 'jarní', 'otcův'],
  ['r5-pridavna-jmena', 'Které přídavné jméno je měkké?', 'jarní', 'mladý', 'otcův'],
  ['r5-pridavna-jmena', 'Které přídavné jméno je přivlastňovací?', 'otcův', 'mladý', 'jarní'],
  ['r5-zajmena-cislovky', 'Které zájmeno je osobní?', 'já', 'kdo', 'ten'],
  ['r5-zajmena-cislovky', 'Která číslovka je řadová?', 'třetí', 'tři', 'trojí'],
  ['r5-zajmena-cislovky', 'Které zájmeno je tázací?', 'kdo', 'já', 'můj'],
  ['r5-skladba', 'Jaký je holý podmět ve větě „Mladý Sam rychle běží.“?', 'Sam', 'mladý Sam', 'běží'],
  ['r5-skladba', 'Jaký je přísudek ve větě „Ema a Sam čtou knihu.“?', 'čtou', 'Ema a Sam', 'knihu'],
  ['r5-skladba', 'Která věta má několikanásobný podmět?', 'Sam a Ema přišli.', 'Sam přišel.', 'Sam rychle přišel.'],
  ['r5-popis-vypravovani', 'Která věta obsahuje přímou řeč?', 'Sam řekl: „Pojďme domů.“', 'Sam řekl, že půjdeme domů.', 'Sam šel domů.'],
  ['r5-popis-vypravovani', 'Co patří do popisu předmětu?', 'jak vypadá a k čemu slouží', 'jen jeho cena', 'příběh o něm'],
  ['r5-popis-vypravovani', 'Čím označujeme přímou řeč?', 'uvozovkami', 'závorkami', 'tečkami'],
  ['r5-reklama-vzkaz', 'Co je cílem reklamy?', 'zaujmout a přesvědčit', 'poučit o gramatice', 'vyprávět pohádku'],
  ['r5-reklama-vzkaz', 'Co je slogan?', 'krátká zapamatovatelná věta', 'dlouhý popis', 'nadpis novin'],
  ['r5-reklama-vzkaz', 'Proč reklama používá nadsázku jako „nejlepší na světě“?', 'Aby zaujala a přesvědčila.', 'Protože je to vždy pravda.', 'Aby byla delší.'],
  ['r5-poezie-proza-drama', 'Co je poezie?', 'literatura ve verších', 'literatura v souvislých větách', 'divadelní hra'],
  ['r5-poezie-proza-drama', 'Co je drama?', 'literární druh určený k předvádění na jevišti', 'báseň', 'povídka'],
  ['r5-poezie-proza-drama', 'Román a povídka patří do:', 'prózy', 'poezie', 'dramatu'],
  ['r6-porozumeni', 'Text o včelách a medu má klíčová slova:', 'včela, úl, med', 'auto, cesta, řidič', 'škola, lavice, tabule'],
  ['r6-porozumeni', 'Z textu víme, že pršelo a hřiště bylo mokré. Co vyplývá?', 'Zápas se mohl odložit.', 'Zápas určitě vyhráli hosté.', 'Hřiště bylo nové.'],
  ['r6-porozumeni', 'K čemu slouží shrnutí textu?', 'Zopakuje hlavní myšlenky stručně.', 'Nahrazuje nadpis.', 'Prodlužuje text.'],
  ['r6-utvary-jazyka', 'Co je slang?', 'mluva určité skupiny lidí', 'spisovný jazyk', 'nářečí kraje'],
  ['r6-utvary-jazyka', 'Kde ověříme správný pravopis slova?', 'v jazykové příručce, například v Pravidlech českého pravopisu', 'v jízdním řádu', 'v kuchařce'],
  ['r6-utvary-jazyka', 'Který útvar použijeme v úředním dopise?', 'spisovný jazyk', 'slang', 'nářečí'],
  ['r6-zvukova-stranka', 'Na které slabice je v češtině slovní přízvuk?', 'na první', 'na poslední', 'na prostřední'],
  ['r6-zvukova-stranka', 'Jak se spisovně vyslovuje slovo „jsem“?', 'sem', 'jsem s výrazným j', 'zem'],
  ['r6-zvukova-stranka', 'Co patří do zvukové stránky jazyka?', 'hlásky, přízvuk a výslovnost', 'pravopis koncovek', 'větné členy'],
  ['r6-tvoreni-slov', 'Jaký je slovotvorný základ slova „učitelka“?', 'učitel', 'učit', 'učitelka'],
  ['r6-tvoreni-slov', 'Kterým způsobem vzniklo slovo „lesník“?', 'odvozením příponou -ník', 'skládáním', 'zkracováním'],
  ['r6-tvoreni-slov', 'Která slova jsou příbuzná?', 'vodník, vodní, voda', 'voda, vodník, vzduch', 'voda, vada, věda'],
  ['r6-tvaroslovi-jmena', 'Které podstatné jméno je mužského rodu životného?', 'učitel', 'hrad', 'stroj'],
  ['r6-tvaroslovi-jmena', 'V jakém pádě je slovo „škole“ ve větě „Jdu ke škole.“?', '3. pád', '1. pád', '6. pád'],
  ['r6-tvaroslovi-jmena', 'Které zájmeno je ukazovací?', 'ten', 'já', 'kdo'],
  ['r6-slovesa', 'Která věta je v rodě činném?', 'Sam čte knihu.', 'Kniha je čtena Samem.', 'Kniha byla přečtena.'],
  ['r6-slovesa', 'Která věta je v rodě trpném?', 'Dům byl postaven loni.', 'Stavitelé postavili dům.', 'Dům stojí na kopci.'],
  ['r6-slovesa', 'V jakém způsobu je sloveso „přečetl by“?', 'podmiňovacím', 'oznamovacím', 'rozkazovacím'],
  ['r6-vetne-cleny', 'Jaký větný člen je „knihu“ ve větě „Sam čte knihu.“?', 'předmět', 'podmět', 'přívlastek'],
  ['r6-vetne-cleny', 'Jaký větný člen je „mladý“ ve větě „Mladý Sam běží.“?', 'přívlastek', 'předmět', 'příslovečné určení'],
  ['r6-vetne-cleny', 'Jaký větný člen je „rychle“ ve větě „Sam rychle běží.“?', 'příslovečné určení způsobu', 'předmět', 'podmět'],
  ['r6-popis-zprava-vytah', 'Co je výtah z textu?', 'stručné shrnutí hlavních myšlenek', 'opis celého textu', 'vlastní příběh'],
  ['r6-popis-zprava-vytah', 'Co musí obsahovat zpráva?', 'kdo, co, kdy a kde se stalo', 'názor autora', 'rým'],
  ['r6-popis-zprava-vytah', 'Při popisu pracovního postupu používáme:', 'slovesa v pořadí kroků', 'jen přídavná jména', 'přímou řeč'],
  ['r6-baje-epos', 'O kom vyprávějí řecké báje?', 'o bozích a hrdinech', 'o řidičích', 'o zvířatech z farmy'],
  ['r6-baje-epos', 'Co je epos?', 'rozsáhlá veršovaná skladba o hrdinských činech', 'krátká povídka', 'divadelní hra'],
  ['r6-baje-epos', 'Proč si lidé dříve vyprávěli báje?', 'Vysvětlovali si jimi svět a přírodní jevy.', 'Aby se naučili pravopis.', 'Aby nemuseli pracovat.'],
  ['r6-pohadka-povest', 'Čím se moderní pohádka liší od lidové?', 'Odehrává se v současnosti a má známého autora.', 'Nemá postavy.', 'Je vždy ve verších.'],
  ['r6-pohadka-povest', 'Pověst o hradu se váže:', 'ke konkrétnímu místu', 'k receptu', 'k jízdnímu řádu'],
  ['r6-pohadka-povest', 'Který znak patří k pověsti?', 'může mít pravdivé jádro', 'vždy končí šťastně', 'má rým'],
  ['r6-literarni-pojmy', 'Která věta obsahuje přirovnání?', 'Běží rychle jako vítr.', 'Běží rychle.', 'Vítr fouká.'],
  ['r6-literarni-pojmy', 'Která věta obsahuje personifikaci?', 'Strom si šeptal s větrem.', 'Strom rostl u cesty.', 'Vítr foukal silně.'],
  ['r6-literarni-pojmy', 'Co je sloka?', 'skupina veršů v básni', 'jeden verš', 'nadpis básně'],
];

export const ULOHY_5_6: UlohaRadek[] = ULOHY_CS.map((r, i) => {
  const sk = SK_5_6[i];
  if (!sk) throw new Error(`Chybi SK varianta ulohy c. ${i}: ${r[1]}`);
  return [...r, ...sk] as UlohaRadek;
});
