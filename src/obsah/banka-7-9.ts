// Kuratorovane pojmy a ulohy pro 7.-9. rocnik (vlastni texty a ulohy).
// SK varianty ve stejnem poradi v banka-7-9-sk.ts.
import type { PojmyMap, UlohaRadek } from './banka-typy.ts';
import { SK_7_9 } from './banka-7-9-sk.ts';

export const POJMY_7_9: PojmyMap = {
  'r7-porozumeni': [
    ['argument', 'důvod, kterým obhajujeme názor', 'argument', 'dôvod, ktorým obhajujeme názor'],
    ['fakt', 'ověřitelná skutečnost', 'fakt', 'overiteľná skutočnosť'],
  ],
  'r7-tvaroslovi-jmena': [
    ['stupňování přídavných jmen', 'tvoření 2. a 3. stupně, například rychlý, rychlejší, nejrychlejší', 'stupňovanie prídavných mien', 'tvorenie 2. a 3. stupňa, napríklad rýchly, rýchlejší, najrýchlejší'],
    ['jmenný tvar přídavného jména', 'krátký tvar, například zdráv, mlád', 'menný tvar prídavného mena', 'krátky tvar, napríklad zdravý v tvare zdráv sa v slovenčine používa zriedka'],
  ],
  'r7-slovesa-vid': [
    ['slovesný vid dokonavý', 'děj je ohraničený a dokončený, například napsat', 'dokonavý slovesný vid', 'dej je ohraničený a dokončený, napríklad napísať'],
    ['slovesný vid nedokonavý', 'děj probíhá nebo se opakuje, například psát', 'nedokonavý slovesný vid', 'dej prebieha alebo sa opakuje, napríklad písať'],
  ],
  'r7-vyznam-slova': [
    ['homonyma', 'slova stejně znějící, ale s různým významem, například kolej', 'homonymá', 'slová rovnako znejúce, ale s rôznym významom, napríklad zámok'],
    ['slovní zásoba', 'souhrn slov, která jazyk nebo člověk používá', 'slovná zásoba', 'súhrn slov, ktoré jazyk alebo človek používa'],
  ],
  'r7-pravopis-velka-pismena': [
    ['vlastní jméno', 'jméno konkrétní osoby, místa nebo díla, píšeme s velkým písmenem', 'vlastné meno', 'meno konkrétnej osoby, miesta alebo diela, píšeme s veľkým písmenom'],
    ['obecné jméno', 'jméno druhu, píšeme s malým písmenem, například řeka', 'všeobecné meno', 'meno druhu, píšeme s malým písmenom, napríklad rieka'],
  ],
  'r7-skladba-vedlejsi-vety': [
    ['věta vedlejší podmětná', 'zastupuje podmět hlavní věty', 'vedľajšia veta podmetová', 'zastupuje podmet hlavnej vety'],
    ['věta vedlejší předmětná', 'zastupuje předmět hlavní věty', 'vedľajšia veta predmetová', 'zastupuje predmet hlavnej vety'],
  ],
  'r7-charakteristika-liceni': [
    ['charakteristika', 'popis povahy a vlastností osoby', 'charakteristika', 'opis povahy a vlastností osoby'],
    ['líčení', 'popis krajiny nebo nálady s citovým zabarvením', 'opis s citovým zafarbením', 'opis krajiny alebo nálady s citovým zafarbením'],
  ],
  'r7-zadost': [
    ['žádost', 'formální text, kterým o něco žádáme', 'žiadosť', 'formálny text, ktorým o niečo žiadame'],
    ['úřední dopis', 'formální dopis úřadu nebo instituci', 'úradný list', 'formálny list úradu alebo inštitúcii'],
  ],
  'r7-roman-povidka': [
    ['román', 'rozsáhlé prozaické dílo s více postavami a dějovými liniemi', 'román', 'rozsiahle prozaické dielo s viacerými postavami a dejovými líniami'],
    ['povídka', 'kratší prozaické dílo s jednou dějovou linií', 'poviedka', 'kratšie prozaické dielo s jednou dejovou líniou'],
  ],
  'r7-humor-satira': [
    ['satira', 'výsměšná kritika nedostatků společnosti', 'satira', 'výsmešná kritika nedostatkov spoločnosti'],
    ['nadsázka', 'záměrné přehánění pro účinek', 'nadsádzka', 'zámerné preháňanie pre účinok'],
  ],
  'r8-porozumeni': [
    ['interpretace', 'výklad smyslu textu', 'interpretácia', 'výklad zmyslu textu'],
    ['kontext', 'souvislosti, ve kterých text vznikl a které ovlivňují jeho smysl', 'kontext', 'súvislosti, v ktorých text vznikol a ktoré ovplyvňujú jeho zmysel'],
  ],
  'r8-skladba-veta': [
    ['věta jednočlenná', 'věta bez podmětu, například Prší.', 'jednočlenná veta', 'veta bez podmetu, napríklad Prší.'],
    ['větný ekvivalent', 'výpověď bez slovesa, například Pozor!', 'vetný ekvivalent', 'výpoveď bez slovesa, napríklad Pozor!'],
  ],
  'r8-skladba-souveti': [
    ['poměr slučovací', 'věty jsou si rovné a spojuje je například spojka a', 'zlučovací vzťah', 'vety sú si rovné a spája ich napríklad spojka a'],
    ['poměr odporovací', 'druhá věta odporuje první, spojka ale', 'odporovací vzťah', 'druhá veta odporuje prvej, spojka ale'],
  ],
  'r8-prejata-slova': [
    ['přejaté slovo', 'slovo převzaté z cizího jazyka', 'prevzaté slovo', 'slovo prevzaté z cudzieho jazyka'],
    ['mezinárodní slovo', 'slovo používané v mnoha jazycích, například telefon', 'medzinárodné slovo', 'slovo používané v mnohých jazykoch, napríklad telefón'],
  ],
  'r8-tvaroslovi-opakovani': [
    ['ohebné slovní druhy', 'slovní druhy, které mění tvar: jména a slovesa', 'ohybné slovné druhy', 'slovné druhy, ktoré menia tvar: mená a slovesá'],
    ['neohebné slovní druhy', 'slovní druhy, které tvar nemění: příslovce, předložky, spojky, částice, citoslovce', 'neohybné slovné druhy', 'slovné druhy, ktoré tvar nemenia: príslovky, predložky, spojky, častice, citoslovcia'],
  ],
  'r8-obecne-vyklady': [
    ['slovanské jazyky', 'jazyky jako čeština, slovenština, polština nebo ruština', 'slovanské jazyky', 'jazyky ako slovenčina, čeština, poľština alebo ruština'],
    ['vývoj jazyka', 'proměny jazyka v čase', 'vývoj jazyka', 'premeny jazyka v čase'],
  ],
  'r8-vyklad-vytah': [
    ['výklad', 'odborný text, který vysvětluje jev nebo pojem', 'výklad', 'odborný text, ktorý vysvetľuje jav alebo pojem'],
    ['výtah', 'stručné shrnutí hlavních myšlenek odborného textu', 'výťah', 'stručné zhrnutie hlavných myšlienok odborného textu'],
  ],
  'r8-uvaha-proslov': [
    ['úvaha', 'text, ve kterém autor přemýšlí o problému a hledá odpověď', 'úvaha', 'text, v ktorom autor premýšľa o probléme a hľadá odpoveď'],
    ['proslov', 'slavnostní mluvený projev', 'prejav', 'slávnostný hovorený prejav'],
  ],
  'r8-publicistika': [
    ['publicistika', 'novinářské texty o aktuálních událostech', 'publicistika', 'novinárske texty o aktuálnych udalostiach'],
    ['reportáž', 'novinářský text z místa události', 'reportáž', 'novinársky text z miesta udalosti'],
  ],
  'r8-literatura-19-stoleti': [
    ['romantismus', 'směr zdůrazňující cit, fantazii a hrdinu proti společnosti', 'romantizmus', 'smer zdôrazňujúci cit, fantáziu a hrdinu proti spoločnosti'],
    ['realismus', 'směr zobrazující skutečnost pravdivě a bez přikrášlení', 'realizmus', 'smer zobrazujúci skutočnosť pravdivo a bez prikrášlenia'],
  ],
  'r8-drama': [
    ['tragédie', 'drama s vážným dějem a nešťastným koncem', 'tragédia', 'dráma s vážnym dejom a nešťastným koncom'],
    ['komedie', 'drama s veselým dějem a šťastným koncem', 'komédia', 'dráma s veselým dejom a šťastným koncom'],
  ],
  'r9-porozumeni-medialni': [
    ['mediální gramotnost', 'schopnost kriticky hodnotit informace z médií', 'mediálna gramotnosť', 'schopnosť kriticky hodnotiť informácie z médií'],
    ['dezinformace', 'záměrně nepravdivá informace šířená s cílem oklamat', 'dezinformácia', 'zámerne nepravdivá informácia šírená s cieľom oklamať'],
  ],
  'r9-obecne-vyklady': [
    ['indoevropské jazyky', 'velká jazyková rodina, do které patří i čeština a slovenština', 'indoeurópske jazyky', 'veľká jazyková rodina, do ktorej patrí aj slovenčina a čeština'],
    ['útvary jazyka', 'spisovný jazyk, nářečí, slang a další podoby národního jazyka', 'útvary jazyka', 'spisovný jazyk, nárečia, slang a ďalšie podoby národného jazyka'],
  ],
  'r9-zvukova-stranka': [
    ['spisovná výslovnost', 'výslovnost podle pravidel spisovného jazyka', 'spisovná výslovnosť', 'výslovnosť podľa pravidiel spisovného jazyka'],
    ['větný přízvuk', 'důraz na nejdůležitějším slově věty', 'vetný prízvuk', 'dôraz na najdôležitejšom slove vety'],
  ],
  'r9-tvoreni-slov': [
    ['skládání', 'tvoření slov spojením dvou základů, například velkoměsto', 'skladanie', 'tvorenie slov spojením dvoch základov, napríklad veľkomesto'],
    ['zkracování', 'tvoření zkratek, například ČT nebo apod.', 'skracovanie', 'tvorenie skratiek, napríklad RTVS alebo a pod.'],
  ],
  'r9-vyznam-slova': [
    ['termín', 'odborný název pojmu v určitém oboru', 'termín', 'odborný názov pojmu v určitom odbore'],
    ['metafora', 'přenesené pojmenování na základě podobnosti, například moře lidí', 'metafora', 'prenesené pomenovanie na základe podobnosti, napríklad more ľudí'],
  ],
  'r9-tvaroslovi': [
    ['pravopis koncovek', 'psaní i/y a dalších koncovek podle vzorů a shody', 'pravopis koncoviek', 'písanie i/y a ďalších koncoviek podľa vzorov a zhody'],
    ['velká písmena', 'psaní velkých písmen ve vlastních jménech a na začátku vět', 'veľké písmená', 'písanie veľkých písmen vo vlastných menách a na začiatku viet'],
  ],
  'r9-skladba': [
    ['složité souvětí', 'souvětí s více větami hlavními a vedlejšími', 'zložené súvetie', 'súvetie s viacerými hlavnými a vedľajšími vetami'],
    ['interpunkce', 'čárky a další znaménka členící text', 'interpunkcia', 'čiarky a ďalšie znamienka členiace text'],
  ],
  'r9-zivotopis-formulare': [
    ['strukturovaný životopis', 'přehledný životopis v bodech: vzdělání, zkušenosti, dovednosti', 'štruktúrovaný životopis', 'prehľadný životopis v bodoch: vzdelanie, skúsenosti, zručnosti'],
    ['formulář', 'předtištěný text s kolonkami k vyplnění', 'formulár', 'predtlačený text s kolónkami na vyplnenie'],
  ],
  'r9-diskuse-projev': [
    ['diskuse', 'rozhovor, ve kterém účastníci obhajují své názory argumenty', 'diskusia', 'rozhovor, v ktorom účastníci obhajujú svoje názory argumentmi'],
    ['argumentace', 'uvádění důvodů pro vlastní názor', 'argumentácia', 'uvádzanie dôvodov pre vlastný názor'],
  ],
  'r9-uvaha-vyklad': [
    ['úvaha', 'text přemýšlející o problému bez jednoznačné odpovědi', 'úvaha', 'text premýšľajúci o probléme bez jednoznačnej odpovede'],
    ['výklad', 'odborný text vysvětlující jev', 'výklad', 'odborný text vysvetľujúci jav'],
  ],
  'r9-moderni-literatura': [
    ['moderní literatura', 'literatura 20. a 21. století', 'moderná literatúra', 'literatúra 20. a 21. storočia'],
    ['sci-fi', 'literatura o budoucnosti, vědě a technice', 'sci-fi', 'literatúra o budúcnosti, vede a technike'],
  ],
  'r9-interpretace': [
    ['téma díla', 'o čem dílo hlavně je', 'téma diela', 'o čom dielo hlavne je'],
    ['motiv', 'opakující se prvek v díle, například cesta nebo voda', 'motív', 'opakujúci sa prvok v diele, napríklad cesta alebo voda'],
  ],
};

const ULOHY_CS: string[][] = [
  ['r7-porozumeni', 'Která věta je fakt?', 'Praha je hlavní město České republiky.', 'Praha je nejhezčí město.', 'V Praze by se mělo žít lépe.'],
  ['r7-porozumeni', 'Který argument podporuje názor, že čtení pomáhá ve škole?', 'Čtení rozvíjí slovní zásobu a porozumění.', 'Knihy jsou těžké.', 'Někdo čte nerad.'],
  ['r7-porozumeni', 'Co uděláme, když text tvrdí něco překvapivého?', 'Ověříme informaci z dalšího zdroje.', 'Hned ji přepošleme dál.', 'Věříme bez ověření.'],
  ['r7-tvaroslovi-jmena', 'Jaký je 2. stupeň přídavného jména „rychlý“?', 'rychlejší', 'nejrychlejší', 'rychle'],
  ['r7-tvaroslovi-jmena', 'Jaký je 3. stupeň přídavného jména „dobrý“?', 'nejlepší', 'lepší', 'dobřejší'],
  ['r7-tvaroslovi-jmena', 'Který tvar je jmenný tvar přídavného jména?', 'zdráv', 'zdravý', 'zdravě'],
  ['r7-slovesa-vid', 'Které sloveso je dokonavé?', 'napsat', 'psát', 'psávat'],
  ['r7-slovesa-vid', 'Které sloveso je nedokonavé?', 'číst', 'přečíst', 'dočíst'],
  ['r7-slovesa-vid', 'Sloveso „otevřít“ je vidu:', 'dokonavého', 'nedokonavého', 'žádného'],
  ['r7-vyznam-slova', 'Která slova jsou homonyma?', 'kolej (ubytovna) – kolej (železniční)', 'kolej – dráha', 'kolej – koleje'],
  ['r7-vyznam-slova', 'Co je slovní zásoba člověka?', 'slova, která zná a používá', 'slova v jedné knize', 'písmena abecedy'],
  ['r7-vyznam-slova', 'Které slovo je odborný název?', 'fotosyntéza', 'rostlina', 'zelený'],
  ['r7-pravopis-velka-pismena', 'Který název je napsaný správně?', 'řeka Vltava', 'Řeka vltava', 'řeka vltava'],
  ['r7-pravopis-velka-pismena', 'Který název je napsaný správně?', 'Pražský hrad', 'pražský Hrad', 'pražský hrad'],
  ['r7-pravopis-velka-pismena', 'Které slovo píšeme s malým písmenem?', 'učitel', 'Praha', 'Vltava'],
  ['r7-skladba-vedlejsi-vety', 'Jaká je vedlejší věta ve větě „Kdo se bojí, nesmí do lesa.“?', 'podmětná', 'předmětná', 'přívlastková'],
  ['r7-skladba-vedlejsi-vety', 'Jaká je vedlejší věta ve větě „Vím, že přijdeš.“?', 'předmětná', 'podmětná', 'příslovečná'],
  ['r7-skladba-vedlejsi-vety', 'Jaká je vedlejší věta ve větě „Kniha, kterou čtu, je napínavá.“?', 'přívlastková', 'podmětná', 'předmětná'],
  ['r7-charakteristika-liceni', 'Co patří do charakteristiky osoby?', 'povahové vlastnosti a chování', 'jen barva vlasů', 'jen věk'],
  ['r7-charakteristika-liceni', 'Líčení se od popisu liší tím, že:', 'vyjadřuje náladu a pocity', 'je vždy delší', 'obsahuje nadpis'],
  ['r7-charakteristika-liceni', 'Která věta patří do líčení?', 'Nad loukou se vznášela zlatá mlha a vonělo to senem.', 'Louka má rozlohu dva hektary.', 'Louka je za vsí.'],
  ['r7-zadost', 'Co musí žádost obsahovat?', 'kdo žádá, o co žádá a podpis', 'vtip', 'rým'],
  ['r7-zadost', 'Jak oslovíme ředitele školy v žádosti?', 'Vážený pane řediteli,', 'Ahoj,', 'Čau,'],
  ['r7-zadost', 'Proč v žádosti uvádíme důvod?', 'Aby bylo jasné, proč o věc žádáme.', 'Aby byla delší.', 'Důvod se neuvádí.'],
  ['r7-roman-povidka', 'Čím se román liší od povídky?', 'Je rozsáhlejší a má více postav a dějových linií.', 'Je vždy ve verších.', 'Nemá děj.'],
  ['r7-roman-povidka', 'Povídka má obvykle:', 'jednu dějovou linii', 'deset kapitol', 'jen dialogy'],
  ['r7-roman-povidka', 'Který žánr patří do prózy?', 'román', 'balada', 'tragédie'],
  ['r7-humor-satira', 'Co je satira?', 'výsměšná kritika nedostatků', 'smutná báseň', 'návod k použití'],
  ['r7-humor-satira', 'Která věta obsahuje nadsázku?', 'Čekal jsem na tebe sto let!', 'Čekal jsem deset minut.', 'Čekal jsem u školy.'],
  ['r7-humor-satira', 'Proč autor používá humor?', 'Aby pobavil a někdy i kritizoval.', 'Aby text prodloužil.', 'Aby nikdo nerozuměl.'],
  ['r8-porozumeni', 'Co je interpretace textu?', 'výklad jeho smyslu', 'opis textu', 'překlad textu'],
  ['r8-porozumeni', 'Proč je při čtení starého textu důležitý kontext?', 'Pomáhá pochopit dobu a smysl textu.', 'Není důležitý.', 'Nahrazuje čtení.'],
  ['r8-porozumeni', 'Text byl napsán jako reklama. Jak to ovlivní jeho hodnocení?', 'Autor chce přesvědčit, informace ověřujeme opatrněji.', 'Text je vždy pravdivý.', 'Text nemá smysl číst.'],
  ['r8-skladba-veta', 'Která věta je jednočlenná?', 'Prší.', 'Déšť padá.', 'Sam spí.'],
  ['r8-skladba-veta', 'Která výpověď je větný ekvivalent?', 'Pozor!', 'Dávej pozor.', 'Sam dává pozor.'],
  ['r8-skladba-veta', 'Která věta je dvojčlenná?', 'Ptáci zpívají.', 'Zpívá se.', 'Hřmí.'],
  ['r8-skladba-souveti', 'Jaký poměr je mezi větami „Sam přišel a Ema odešla.“?', 'slučovací', 'odporovací', 'důsledkový'],
  ['r8-skladba-souveti', 'Jaký poměr je mezi větami „Chtěl jsem jít ven, ale pršelo.“?', 'odporovací', 'slučovací', 'vylučovací'],
  ['r8-skladba-souveti', 'Jaký poměr vyjadřuje spojka „proto“?', 'důsledkový', 'slučovací', 'odporovací'],
  ['r8-prejata-slova', 'Které slovo je přejaté?', 'fotbal', 'běh', 'škola'],
  ['r8-prejata-slova', 'Které slovo je napsané správně?', 'gymnázium', 'gimnázium', 'gymnazium'],
  ['r8-prejata-slova', 'Mezinárodní slovo „telefon“ pochází z:', 'řečtiny', 'češtiny', 'nářečí'],
  ['r8-tvaroslovi-opakovani', 'Který slovní druh je ohebný?', 'podstatné jméno', 'předložka', 'spojka'],
  ['r8-tvaroslovi-opakovani', 'Který slovní druh je neohebný?', 'příslovce', 'sloveso', 'zájmeno'],
  ['r8-tvaroslovi-opakovani', 'Kolik slovních druhů rozlišujeme?', 'deset', 'pět', 'dvacet'],
  ['r8-obecne-vyklady', 'Který jazyk je slovanský?', 'polština', 'němčina', 'angličtina'],
  ['r8-obecne-vyklady', 'Čeština a slovenština si jsou blízké, protože:', 'patří do stejné jazykové skupiny a mají společný vývoj', 'jsou to stejné jazyky', 'nemají gramatiku'],
  ['r8-obecne-vyklady', 'Co dokazuje vývoj jazyka?', 'Stará slova zanikají a nová vznikají.', 'Jazyk se nikdy nemění.', 'Všichni mluví stejně.'],
  ['r8-vyklad-vytah', 'Co je výklad?', 'odborný text vysvětlující jev', 'příběh', 'báseň'],
  ['r8-vyklad-vytah', 'Při psaní výtahu:', 'shrňujeme hlavní myšlenky vlastními slovy', 'opisujeme celý text', 'přidáváme vlastní příběh'],
  ['r8-vyklad-vytah', 'Který text je odborný?', 'text o fotosyntéze v učebnici', 'pohádka', 'reklama na boty'],
  ['r8-uvaha-proslov', 'Úvaha se od výkladu liší tím, že:', 'autor přemýšlí a hledá odpověď, ne jen vysvětluje', 'je vždy kratší', 'obsahuje rým'],
  ['r8-uvaha-proslov', 'Proslov přednášíme:', 'při slavnostní příležitosti', 'v jízdním řádu', 'v receptu'],
  ['r8-uvaha-proslov', 'Co patří do úvahy?', 'otázky a vlastní názor s argumenty', 'jen fakta bez názoru', 'seznam jmen'],
  ['r8-publicistika', 'Který útvar je publicistický?', 'reportáž', 'pohádka', 'balada'],
  ['r8-publicistika', 'Zpráva v novinách má být:', 'věcná a ověřená', 'vymyšlená', 've verších'],
  ['r8-publicistika', 'Komentář se od zprávy liší tím, že:', 'obsahuje názor autora', 'je vždy kratší', 'nemá nadpis'],
  ['r8-literatura-19-stoleti', 'Romantismus zdůrazňuje:', 'cit, fantazii a hrdinu', 'přesný popis skutečnosti', 'vědecké poznatky'],
  ['r8-literatura-19-stoleti', 'Realismus zobrazuje:', 'skutečnost pravdivě a bez přikrášlení', 'kouzelné světy', 'jen minulost'],
  ['r8-literatura-19-stoleti', 'Který znak patří k romantickému hrdinovi?', 'vzpírá se společnosti a touží po svobodě', 'je spokojený úředník', 'nemá city'],
  ['r8-drama', 'Tragédie končí:', 'nešťastně', 'vesele', 'bez konce'],
  ['r8-drama', 'Komedie má:', 'veselý děj a šťastný konec', 'smutný konec', 'jen jednoho herce'],
  ['r8-drama', 'Text dramatu tvoří hlavně:', 'dialogy postav a scénické poznámky', 'popis krajiny', 'verše a rýmy'],
  ['r9-porozumeni-medialni', 'Co je dezinformace?', 'záměrně nepravdivá informace', 'chyba v tisku', 'dlouhý text'],
  ['r9-porozumeni-medialni', 'Jak ověříme zprávu ze sociální sítě?', 'Porovnáme ji s důvěryhodnými zdroji.', 'Věříme počtu sdílení.', 'Čteme jen nadpis.'],
  ['r9-porozumeni-medialni', 'Proč si všímáme autora a zdroje textu?', 'Pomáhá posoudit důvěryhodnost.', 'Není to důležité.', 'Kvůli pravopisu.'],
  ['r9-obecne-vyklady', 'Čeština patří do jazykové rodiny:', 'indoevropské', 'ugrofinské', 'semitské'],
  ['r9-obecne-vyklady', 'Který jazyk není slovanský?', 'maďarština', 'polština', 'chorvatština'],
  ['r9-obecne-vyklady', 'Spisovný jazyk, nářečí a slang jsou:', 'útvary národního jazyka', 'cizí jazyky', 'pravopisné chyby'],
  ['r9-zvukova-stranka', 'Větný přízvuk klademe na:', 'nejdůležitější slovo věty', 'první slovo vždy', 'poslední písmeno'],
  ['r9-zvukova-stranka', 'Spisovná výslovnost je důležitá:', 've škole, v médiích a při veřejném projevu', 'nikdy', 'jen v písničkách'],
  ['r9-zvukova-stranka', 'Které slovo vyslovujeme s přízvukem na první slabice?', 'škola', 'škola s přízvukem na konci', 'žádné'],
  ['r9-tvoreni-slov', 'Které slovo vzniklo skládáním?', 'velkoměsto', 'městečko', 'městský'],
  ['r9-tvoreni-slov', 'Zkratka „apod.“ znamená:', 'a podobně', 'a potom', 'a podle'],
  ['r9-tvoreni-slov', 'Které slovo vzniklo odvozováním?', 'učitelka', 'velkoměsto', 'ČT'],
  ['r9-vyznam-slova', 'Co je termín?', 'odborný název pojmu', 'slangové slovo', 'nářeční slovo'],
  ['r9-vyznam-slova', 'Která věta obsahuje metaforu?', 'Na náměstí bylo moře lidí.', 'Na náměstí bylo hodně lidí.', 'Lidé šli přes náměstí.'],
  ['r9-vyznam-slova', 'Slovo „hlava“ ve spojení „hlava státu“ má význam:', 'přenesený', 'doslovný', 'odborný'],
  ['r9-tvaroslovi', 'Která věta je napsaná správně?', 'Žáci psali test.', 'Žáci psaly test.', 'Žáci psala test.'],
  ['r9-tvaroslovi', 'Který název je napsaný správně?', 'Karlův most', 'karlův Most', 'Karlův Most'],
  ['r9-tvaroslovi', 'Které slovo je napsané správně?', 'gymnázium', 'gimnázium', 'gymnazium'],
  ['r9-skladba', 'Ve větě „Když pršelo, zůstali jsme doma, protože hřiště bylo mokré.“ jsou věty vedlejší:', 'dvě', 'jedna', 'žádná'],
  ['r9-skladba', 'Která věta má správnou interpunkci?', 'Sam řekl, že přijde zítra.', 'Sam řekl že, přijde zítra.', 'Sam, řekl že přijde zítra.'],
  ['r9-skladba', 'Přímou řeč označujeme:', 'uvozovkami', 'závorkami', 'pomlčkami vždy'],
  ['r9-zivotopis-formulare', 'Co patří do strukturovaného životopisu?', 'vzdělání, zkušenosti a dovednosti', 'příběh z dětství', 'vtipy'],
  ['r9-zivotopis-formulare', 'Při vyplňování formuláře:', 'píšeme čitelně a pravdivě', 'vymýšlíme si údaje', 'necháváme kolonky prázdné'],
  ['r9-zivotopis-formulare', 'Životopis posíláme:', 'k žádosti o práci nebo studium', 'do pohádky', 'na nástěnku třídy vždy'],
  ['r9-diskuse-projev', 'V diskusi je důležité:', 'naslouchat a argumentovat věcně', 'křičet nejhlasitěji', 'nepustit ostatní ke slovu'],
  ['r9-diskuse-projev', 'Argument je:', 'důvod podporující názor', 'hlasitý projev', 'nadpis'],
  ['r9-diskuse-projev', 'Při mluveném projevu pomáhá:', 'jasná osnova a kontakt s posluchači', 'čtení bez přestávky', 'mluvení potichu'],
  ['r9-uvaha-vyklad', 'Úvaha hledá:', 'odpověď na otázku přemýšlením a argumenty', 'jen fakta', 'rým'],
  ['r9-uvaha-vyklad', 'Výklad se od úvahy liší tím, že:', 'vysvětluje jev odborně a věcně', 'je vždy delší', 'obsahuje dialogy'],
  ['r9-uvaha-vyklad', 'Která otázka patří do úvahy?', 'Má smysl učit se nazpaměť?', 'Kolik je hodin?', 'Kde je škola?'],
  ['r9-moderni-literatura', 'Sci-fi literatura se zabývá:', 'budoucností, vědou a technikou', 'jen minulostí', 'recepty'],
  ['r9-moderni-literatura', 'Moderní literatura vzniká:', 've 20. a 21. století', 've středověku', 'v pravěku'],
  ['r9-moderni-literatura', 'Detektivka je žánr, ve kterém:', 'se odhaluje zločin a pachatel', 'se vaří', 'se cestuje časem vždy'],
  ['r9-interpretace', 'Téma díla je:', 'to, o čem dílo hlavně je', 'nadpis díla', 'jméno autora'],
  ['r9-interpretace', 'Motiv v díle je:', 'opakující se prvek, například cesta', 'chyba autora', 'číslo stránky'],
  ['r9-interpretace', 'Při interpretaci básně sledujeme:', 'téma, obrazy, jazyk a náladu', 'jen délku veršů', 'jen jméno autora'],
];

export const ULOHY_7_9: UlohaRadek[] = ULOHY_CS.map((r, i) => {
  const sk = SK_7_9[i];
  if (!sk) throw new Error(`Chybi SK varianta ulohy c. ${i}: ${r[1]}`);
  return [...r, ...sk] as UlohaRadek;
});
