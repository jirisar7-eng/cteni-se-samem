// Mapa uciva 0.-9. rocnik: cteni a porozumeni, jazyk, sloh a komunikace,
// literatura. Razeni temat CZ podle rady Nova skola s dolozkou MSMT a ramce
// RVP ZV; SK podle SVP a ucebnic so schvalovacou dolozkou MS SR
// (viz ZDROJE-UCIVA.md). Nazvy temat a terminologie podle osnov, obsah vlastni.
import type { Oblast, Rocnik, Tema } from './typy.ts';

type Radek = [
  rocnik: Rocnik, oblast: Oblast, id: string,
  nazevCs: string, nazevSk: string, popisCs: string, popisSk: string,
  hloubka?: 'zakladni' | 'hlubsi',
];

// Zdroj razeni CZ: konkretni kniha per rocnik a oblast. Cteni a literatura
// podle Hravych citanek (Taktik, od 18. 12. 2026), jazyk a sloh podle
// ucebnic CJ Nove skoly. 1. rocnik cteni (pismena, slabiky) podle Duhove
// rady, literatura podle Hrave citanky 1. 2. rocnik jazyk/sloh podle ramce
// RVP ZV (obsah AMOS CJ 2 NOT_VERIFIED).
function zdrojCs(rocnik: Rocnik, oblast: Oblast): string {
  if (rocnik === 0) return 'rvp-zv';
  if (rocnik === 1) {
    return oblast === 'literatura' ? 'cz-r1-hrava-citanka' : 'cz-r1-duhova';
  }
  if (oblast === 'literatura' || oblast === 'cteni') {
    return `cz-r${rocnik}-hrava-citanka`;
  }
  if (rocnik === 2) return 'rvp-zv';
  return `cz-r${rocnik}-cj`;
}

const RADKY: Radek[] = [
  // Predskolni start (s dospelym) - puvodni 3 svety.
  [0, 'cteni', 'start-pismena', 'Písmena', 'Písmená', 'Velká písmena, poznávání a poslech.', 'Veľké písmená, poznávanie a počúvanie.', 'hlubsi'],
  [0, 'cteni', 'start-slabiky', 'Slabiky', 'Slabiky', 'Skládání a čtení slabik.', 'Skladanie a čítanie slabík.', 'hlubsi'],
  [0, 'cteni', 'start-slova', 'Slova podle obrázků', 'Slová podľa obrázkov', 'Slova podle obrázků a poslechu.', 'Slová podľa obrázkov a počúvania.', 'hlubsi'],

  // 1. rocnik
  [1, 'cteni', 'r1-pismena-hlasky', 'Písmena a hlásky', 'Písmená a hlásky', 'Abeceda, velká a malá písmena.', 'Abeceda, veľké a malé písmená.', 'hlubsi'],
  [1, 'cteni', 'r1-slabiky-slova', 'Slabiky a slova', 'Slabiky a slová', 'Čtení slabik a krátkých slov.', 'Čítanie slabík a krátkych slov.', 'hlubsi'],
  [1, 'cteni', 'r1-vety-porozumeni', 'Věty a porozumění', 'Vety a porozumenie', 'Krátké věty a co znamenají.', 'Krátke vety a čo znamenajú.'],
  [1, 'jazyk', 'r1-samohlasky-souhlasky', 'Samohlásky a souhlásky', 'Samohlásky a spoluhlásky', 'Hlásky ve slovech.', 'Hlásky v slovách.', 'hlubsi'],
  [1, 'jazyk', 'r1-dlouhe-kratke', 'Dlouhé a krátké samohlásky', 'Dlhé a krátke samohlásky', 'Á, é, í, ó, ú, ý a jejich délka.', 'Á, é, í, ó, ú, ý a ich dĺžka.'],
  [1, 'sloh', 'r1-pozdrav', 'Pozdrav a představení', 'Pozdrav a predstavenie', 'Jak pozdravíme a představíme se.', 'Ako pozdravíme a predstavíme sa.'],
  [1, 'sloh', 'r1-vypraveni-obrazek', 'Vyprávění podle obrázku', 'Rozprávanie podľa obrázka', 'Co vidíme na obrázku a co se děje.', 'Čo vidíme na obrázku a čo sa deje.'],
  [1, 'literatura', 'r1-pohadka-rikadlo', 'Pohádka a říkadlo', 'Rozprávka a riekanka', 'Co je pohádka a co říkadlo.', 'Čo je rozprávka a čo riekanka.'],
  [1, 'literatura', 'r1-postavy', 'Postavy příběhu', 'Postavy príbehu', 'Kdo v příběhu vystupuje.', 'Kto v príbehu vystupuje.'],

  // 2. rocnik (razeni podle ramce RVP ZV / SVP)
  [2, 'cteni', 'r2-porozumeni-textu', 'Porozumění krátkému textu', 'Porozumenie krátkemu textu', 'Čtení s porozuměním.', 'Čítanie s porozumením.'],
  [2, 'jazyk', 'r2-podstatna-jmena-slovesa', 'Podstatná jména a slovesa', 'Podstatné mená a slovesá', 'Osoby, zvířata, věci a činnosti.', 'Osoby, zvieratá, veci a činnosti.', 'hlubsi'],
  [2, 'jazyk', 'r2-druhy-vet', 'Druhy vět', 'Druhy viet', 'Věta oznamovací, tázací, rozkazovací a přací.', 'Veta oznamovacia, opytovacia, rozkazovacia a želacia.'],
  [2, 'jazyk', 'r2-pravopis-u', 'Pravopis ú a ů', 'Pravopis ú', 'Kde píšeme ú a kde ů.', 'Kde píšeme ú.'],
  [2, 'jazyk', 'r2-slabiky-de-te-ne', 'Slabiky dě, tě, ně, bě, pě, vě, mě', 'Slabiky de, te, ne, le a mäkké spoluhlásky', 'Měkké slabiky a jejich psaní.', 'Mäkké spoluhlásky a ich písanie.'],
  [2, 'jazyk', 'r2-tvrde-mekke', 'Tvrdé a měkké souhlásky', 'Tvrdé a mäkké spoluhlásky', 'H, ch, k, r, d, t, n a ž, š, č, ř, c, j, ď, ť, ň.', 'H, ch, k, g, d, t, n, l a ž, š, č, dž, c, j, ď, ť, ň, ľ.', 'hlubsi'],
  [2, 'sloh', 'r2-popis', 'Popis', 'Opis', 'Jak popíšeme věc nebo zvíře.', 'Ako opíšeme vec alebo zviera.'],
  [2, 'sloh', 'r2-vzkaz-pozvanka', 'Vzkaz a pozvánka', 'Odkaz a pozvánka', 'Krátké písemné zprávy.', 'Krátke písomné správy.'],
  [2, 'literatura', 'r2-basen-vers', 'Báseň a verš', 'Báseň a verš', 'Verš, sloka a rým.', 'Verš, sloha a rým.'],
  [2, 'literatura', 'r2-bajka', 'Bajka', 'Bájka', 'Krátký příběh s poučením.', 'Krátky príbeh s poučením.'],

  // 3. rocnik
  [3, 'cteni', 'r3-porozumeni', 'Porozumění textu', 'Porozumenie textu', 'Hlavní myšlenka a informace z textu.', 'Hlavná myšlienka a informácie z textu.'],
  [3, 'jazyk', 'r3-vyznam-slov', 'Význam slov', 'Význam slov', 'Slova nadřazená, podřazená, souřadná, synonyma a antonyma.', 'Slová nadradené, podradené, súradné, synonymá a antonymá.'],
  [3, 'jazyk', 'r3-vyjmenovana-slova', 'Vyjmenovaná slova', 'Vybrané slová', 'Vyjmenovaná slova po b, l, m, p, s, v, z.', 'Vybrané slová po b, m, p, r, s, v, z.', 'hlubsi'],
  [3, 'jazyk', 'r3-slovni-druhy', 'Slovní druhy', 'Slovné druhy', 'Přehled deseti slovních druhů.', 'Prehľad desiatich slovných druhov.', 'hlubsi'],
  [3, 'jazyk', 'r3-podstatna-jmena', 'Podstatná jména: rod, číslo, pád', 'Podstatné mená: rod, číslo, pád', 'Gramatické kategorie podstatných jmen.', 'Gramatické kategórie podstatných mien.'],
  [3, 'jazyk', 'r3-slovesa', 'Slovesa: osoba, číslo, čas', 'Slovesá: osoba, číslo, čas', 'Gramatické kategorie sloves.', 'Gramatické kategórie slovies.'],
  [3, 'jazyk', 'r3-veta-souveti', 'Věta jednoduchá a souvětí', 'Jednoduchá veta a súvetie', 'Stavba věty a souvětí.', 'Stavba vety a súvetia.'],
  [3, 'sloh', 'r3-vypravovani', 'Vypravování', 'Rozprávanie', 'Úvod, zápletka a závěr příběhu.', 'Úvod, zápletka a záver príbehu.'],
  [3, 'sloh', 'r3-popis-postupu', 'Popis pracovního postupu', 'Opis pracovného postupu', 'Kroky postupu v pořadí.', 'Kroky postupu v poradí.'],
  [3, 'literatura', 'r3-povest', 'Pověst', 'Povesť', 'Příběh spojený s místem nebo minulostí.', 'Príbeh spojený s miestom alebo minulosťou.'],
  [3, 'literatura', 'r3-pohadka-druhy', 'Druhy pohádek', 'Druhy rozprávok', 'Lidová a autorská pohádka.', 'Ľudová a autorská rozprávka.'],

  // 4. rocnik
  [4, 'cteni', 'r4-porozumeni-informace', 'Práce s informacemi v textu', 'Práca s informáciami v texte', 'Vyhledávání a třídění informací.', 'Vyhľadávanie a triedenie informácií.'],
  [4, 'jazyk', 'r4-stavba-slova', 'Stavba slova', 'Stavba slova', 'Kořen, předpona, přípona a koncovka.', 'Koreň, predpona, prípona a koncovka.'],
  [4, 'jazyk', 'r4-vyjmenovana-prohloubeni', 'Vyjmenovaná slova — prohloubení', 'Vybrané slová — prehĺbenie', 'Slova příbuzná k vyjmenovaným.', 'Príbuzné slová k vybraným.', 'hlubsi'],
  [4, 'jazyk', 'r4-vzory-podstatnych', 'Vzory podstatných jmen', 'Vzory podstatných mien', 'Pán, hrad, muž, stroj, žena, růže, píseň, kost, město, moře, kuře, stavení.', 'Chlap, hrdina, dub, stroj, žena, ulica, dlaň, kosť, mesto, srdce, vysvedčenie, dievča.'],
  [4, 'jazyk', 'r4-slovesa-zpusob', 'Slovesa: způsob', 'Slovesá: spôsob', 'Oznamovací, rozkazovací a podmiňovací způsob.', 'Oznamovací, rozkazovací a podmieňovací spôsob.'],
  [4, 'jazyk', 'r4-podmet-prisudek', 'Podmět a přísudek', 'Podmet a prísudok', 'Základní skladební dvojice.', 'Základná skladobná dvojica.'],
  [4, 'jazyk', 'r4-shoda', 'Shoda přísudku s podmětem', 'Zhoda prísudku s podmetom', 'Koncovky příčestí minulého.', 'Koncovky minulého času.'],
  [4, 'sloh', 'r4-dopis', 'Dopis', 'List', 'Části dopisu a oslovení.', 'Časti listu a oslovenie.'],
  [4, 'sloh', 'r4-zprava-oznameni', 'Zpráva a oznámení', 'Správa a oznámenie', 'Krátké informační útvary.', 'Krátke informačné útvary.'],
  [4, 'literatura', 'r4-dobrodruzna', 'Dobrodružná literatura', 'Dobrodružná literatúra', 'Napětí, hrdina a prostředí.', 'Napätie, hrdina a prostredie.'],
  [4, 'literatura', 'r4-autor-vypravec', 'Autor a vypravěč', 'Autor a rozprávač', 'Kdo text napsal a kdo v něm vypráví.', 'Kto text napísal a kto v ňom rozpráva.'],

  // 5. rocnik
  [5, 'cteni', 'r5-porozumeni', 'Porozumění a interpretace textu', 'Porozumenie a interpretácia textu', 'Smysl textu a záměr autora.', 'Zmysel textu a zámer autora.'],
  [5, 'jazyk', 'r5-jazyk-nareci', 'Jazyk a nářečí', 'Jazyk a nárečia', 'Spisovný jazyk a nářečí.', 'Spisovný jazyk a nárečia.'],
  [5, 'jazyk', 'r5-stavba-slova-prohloubeni', 'Stavba slova — prohloubení', 'Stavba slova — prehĺbenie', 'Odvozování, zdvojené souhlásky, přídavná jména na -ský a -ký.', 'Odvodzovanie, zdvojené spoluhlásky, prídavné mená na -ský a -ký.'],
  [5, 'jazyk', 'r5-predpony-s-z-vz', 'Předpony s-, z-, vz-', 'Predpony s-, z-, vz-', 'Pravopis předpon a předložek s a z.', 'Pravopis predpôn a predložiek s a z.'],
  [5, 'jazyk', 'r5-skupiny-be-pe-ve-me', 'Skupiny bě/bje, pě, vě/vje, mě/mně', 'Rytmický zákon a dlhé slabiky', 'Psaní skupin s ě.', 'Rytmické krátenie v slovenčine.'],
  [5, 'jazyk', 'r5-pridavna-jmena', 'Přídavná jména', 'Prídavné mená', 'Druhy a skloňování přídavných jmen.', 'Druhy a skloňovanie prídavných mien.'],
  [5, 'jazyk', 'r5-zajmena-cislovky', 'Zájmena a číslovky', 'Zámená a číslovky', 'Druhy zájmen a číslovek.', 'Druhy zámen a čísloviek.'],
  [5, 'jazyk', 'r5-prislovce', 'Příslovce', 'Príslovky', 'Příslovce místa, času a způsobu.', 'Príslovky miesta, času a spôsobu.', 'hlubsi'],
  [5, 'jazyk', 'r5-skladba', 'Skladba: základní skladební dvojice', 'Skladba: základná skladobná dvojica', 'Podmět a přísudek v souvětí.', 'Podmet a prísudok v súvetí.'],
  [5, 'sloh', 'r5-popis-vypravovani', 'Popis a vypravování', 'Opis a rozprávanie', 'Popis předmětu a vypravování s přímou řečí.', 'Opis predmetu a rozprávanie s priamou rečou.'],
  [5, 'sloh', 'r5-reklama-vzkaz', 'Reklama, vzkaz, pozvánka, zpráva', 'Reklama, odkaz, pozvánka, správa', 'Krátké slohové útvary z učebnice.', 'Krátke slohové útvary.'],
  [5, 'literatura', 'r5-poezie-proza-drama', 'Poezie, próza a drama', 'Poézia, próza a dráma', 'Tři literární druhy.', 'Tri literárne druhy.'],
];

const RADKY_6_9: Radek[] = [
  // 6. rocnik
  [6, 'cteni', 'r6-porozumeni', 'Porozumění textu a práce s informacemi', 'Porozumenie textu a práca s informáciami', 'Klíčové informace, shrnutí a závěr.', 'Kľúčové informácie, zhrnutie a záver.'],
  [6, 'jazyk', 'r6-utvary-jazyka', 'Útvary národního jazyka', 'Útvary národného jazyka', 'Spisovný jazyk, nářečí, slang a jazykové příručky.', 'Spisovný jazyk, nárečia, slang a jazykové príručky.'],
  [6, 'jazyk', 'r6-zvukova-stranka', 'Zvuková stránka jazyka', 'Zvuková stránka jazyka', 'Hláskosloví, spisovná výslovnost a slovní přízvuk.', 'Hláskoslovie, spisovná výslovnosť a slovný prízvuk.'],
  [6, 'jazyk', 'r6-tvoreni-slov', 'Nauka o slově: tvoření slov', 'Náuka o slove: tvorenie slov', 'Slovotvorný rozbor a slova příbuzná.', 'Slovotvorný rozbor a príbuzné slová.'],
  [6, 'jazyk', 'r6-tvaroslovi-jmena', 'Tvarosloví: podstatná a přídavná jména, zájmena, číslovky', 'Tvaroslovie: podstatné a prídavné mená, zámená, číslovky', 'Skloňování jmen.', 'Skloňovanie mien.'],
  [6, 'jazyk', 'r6-slovesa', 'Tvarosloví: slovesa', 'Tvaroslovie: slovesá', 'Slovesný rod, způsob a čas.', 'Slovesný rod, spôsob a čas.'],
  [6, 'jazyk', 'r6-vetne-cleny', 'Větné členy', 'Vetné členy', 'Základní a rozvíjející větné členy.', 'Základné a rozvíjacie vetné členy.'],
  [6, 'sloh', 'r6-popis-zprava-vytah', 'Popis, zpráva a výtah', 'Opis, správa a výťah', 'Slohové útvary 6. ročníku.', 'Slohové útvary 6. ročníka.'],
  [6, 'literatura', 'r6-baje-epos', 'Báje a epos', 'Báje a epos', 'Příběhy starého Řecka, Říma, Egypta a Indie.', 'Príbehy starého Grécka, Ríma, Egypta a Indie.'],
  [6, 'literatura', 'r6-pohadka-povest', 'Moderní pohádka a pověst', 'Moderná rozprávka a povesť', 'Žánry čítanky 6. ročníku.', 'Žánre čítanky 6. ročníka.'],
  [6, 'literatura', 'r6-literarni-pojmy', 'Literární pojmy', 'Literárne pojmy', 'Verš, rým, sloka, přirovnání a personifikace.', 'Verš, rým, sloha, prirovnanie a personifikácia.'],

  // 7. rocnik
  [7, 'cteni', 'r7-porozumeni', 'Porozumění a hodnocení textu', 'Porozumenie a hodnotenie textu', 'Názor, argument a důkaz v textu.', 'Názor, argument a dôkaz v texte.'],
  [7, 'jazyk', 'r7-tvaroslovi-jmena', 'Tvarosloví: jména', 'Tvaroslovie: mená', 'Podstatná jména, stupňování a jmenné tvary přídavných jmen.', 'Podstatné mená, stupňovanie a menné tvary prídavných mien.'],
  [7, 'jazyk', 'r7-neohebne-druhy', 'Neohebné slovní druhy', 'Neohybné slovné druhy', 'Příslovce, předložky, spojky, částice a citoslovce.', 'Príslovky, predložky, spojky, častice a citoslovcia.', 'hlubsi'],
  [7, 'jazyk', 'r7-slovesa-vid', 'Slovesa: vid', 'Slovesá: vid', 'Slovesa dokonavá a nedokonavá.', 'Slovesá dokonavé a nedokonavé.'],
  [7, 'jazyk', 'r7-vyznam-slova', 'Význam slova a slovní zásoba', 'Význam slova a slovná zásoba', 'Synonyma, antonyma, homonyma a odborné názvy.', 'Synonymá, antonymá, homonymá a odborné názvy.'],
  [7, 'jazyk', 'r7-pravopis-velka-pismena', 'Pravopis: velká písmena', 'Pravopis: veľké písmená', 'Vlastní jména a názvy.', 'Vlastné mená a názvy.'],
  [7, 'jazyk', 'r7-skladba-vedlejsi-vety', 'Skladba: vedlejší věty', 'Skladba: vedľajšie vety', 'Druhy vedlejších vět.', 'Druhy vedľajších viet.'],
  [7, 'sloh', 'r7-charakteristika-liceni', 'Charakteristika a líčení', 'Charakteristika a opis s citovým zafarbením', 'Popis osoby a nálady krajiny.', 'Opis osoby a nálady krajiny.'],
  [7, 'sloh', 'r7-zadost', 'Žádost a úřední dopis', 'Žiadosť a úradný list', 'Formální písemný projev.', 'Formálny písomný prejav.'],
  [7, 'literatura', 'r7-roman-povidka', 'Román a povídka', 'Román a poviedka', 'Rozsah, děj a postavy prózy.', 'Rozsah, dej a postavy prózy.'],
  [7, 'literatura', 'r7-humor-satira', 'Humor a satira', 'Humor a satira', 'Vtip, nadsázka a kritika v literatuře.', 'Vtip, nadsádzka a kritika v literatúre.'],

  // 8. rocnik
  [8, 'cteni', 'r8-porozumeni', 'Práce s textem', 'Práca s textom', 'Interpretace, souvislosti a hodnocení textu.', 'Interpretácia, súvislosti a hodnotenie textu.'],
  [8, 'jazyk', 'r8-skladba-veta', 'Skladba: věta jednoduchá', 'Skladba: jednoduchá veta', 'Věty jednočlenné a dvojčlenné, větné ekvivalenty.', 'Jednočlenné a dvojčlenné vety, vetné ekvivalenty.'],
  [8, 'jazyk', 'r8-skladba-souveti', 'Skladba: souvětí', 'Skladba: súvetie', 'Poměry mezi větami a druhy souvětí.', 'Vzťahy medzi vetami a druhy súvetí.'],
  [8, 'jazyk', 'r8-prejata-slova', 'Přejatá slova', 'Prevzaté slová', 'Pravopis a výslovnost přejatých slov.', 'Pravopis a výslovnosť prevzatých slov.'],
  [8, 'jazyk', 'r8-tvaroslovi-opakovani', 'Tvarosloví — opakování a prohloubení', 'Tvaroslovie — opakovanie a prehĺbenie', 'Slovní druhy a jejich kategorie.', 'Slovné druhy a ich kategórie.'],
  [8, 'jazyk', 'r8-obecne-vyklady', 'Obecné výklady o jazyce', 'Všeobecné výklady o jazyku', 'Slovanské jazyky, útvary a vývoj češtiny a slovenštiny.', 'Slovanské jazyky, útvary a vývoj slovenčiny a češtiny.'],
  [8, 'sloh', 'r8-vyklad-vytah', 'Výklad a výtah', 'Výklad a výťah', 'Odborný text a jeho shrnutí.', 'Odborný text a jeho zhrnutie.'],
  [8, 'sloh', 'r8-uvaha-proslov', 'Úvaha a proslov', 'Úvaha a prejav', 'Vlastní názor a jeho obhajoba.', 'Vlastný názor a jeho obhajoba.'],
  [8, 'sloh', 'r8-publicistika', 'Publicistické útvary', 'Publicistické útvary', 'Zpráva, komentář, rozhovor a reportáž.', 'Správa, komentár, rozhovor a reportáž.'],
  [8, 'literatura', 'r8-literatura-19-stoleti', 'Literatura 19. století', 'Literatúra 19. storočia', 'Romantismus a realismus.', 'Romantizmus a realizmus.'],
  [8, 'literatura', 'r8-drama', 'Drama', 'Dráma', 'Tragédie, komedie a divadelní hra.', 'Tragédia, komédia a divadelná hra.'],

  // 9. rocnik
  [9, 'cteni', 'r9-porozumeni-medialni', 'Interpretace textu a mediální gramotnost', 'Interpretácia textu a mediálna gramotnosť', 'Kritické čtení a ověřování informací.', 'Kritické čítanie a overovanie informácií.'],
  [9, 'jazyk', 'r9-obecne-vyklady', 'Obecné výklady o jazyce', 'Všeobecné výklady o jazyku', 'Rozdělení jazyků v Evropě a vývoj jazyka.', 'Rozdelenie jazykov v Európe a vývoj jazyka.'],
  [9, 'jazyk', 'r9-zvukova-stranka', 'Zvuková stránka jazyka', 'Zvuková stránka jazyka', 'Spisovná výslovnost a přejatá slova.', 'Spisovná výslovnosť a prevzaté slová.'],
  [9, 'jazyk', 'r9-tvoreni-slov', 'Tvoření slov', 'Tvorenie slov', 'Odvozování, skládání a zkracování.', 'Odvodzovanie, skladanie a skracovanie.'],
  [9, 'jazyk', 'r9-vyznam-slova', 'Význam slova: odborné názvy', 'Význam slova: odborné názvy', 'Termíny a slovní zásoba oborů.', 'Termíny a slovná zásoba odborov.'],
  [9, 'jazyk', 'r9-tvaroslovi', 'Tvarosloví — souhrnné opakování', 'Tvaroslovie — súhrnné opakovanie', 'Slovní druhy, koncovky a velká písmena.', 'Slovné druhy, koncovky a veľké písmená.'],
  [9, 'jazyk', 'r9-skladba', 'Skladba — souhrnné opakování', 'Skladba — súhrnné opakovanie', 'Složité souvětí a interpunkce.', 'Zložené súvetie a interpunkcia.'],
  [9, 'sloh', 'r9-zivotopis-formulare', 'Životopis a formuláře', 'Životopis a formuláre', 'Strukturovaný životopis a vyplňování formulářů.', 'Štruktúrovaný životopis a vypĺňanie formulárov.'],
  [9, 'sloh', 'r9-diskuse-projev', 'Diskuse a projev', 'Diskusia a prejav', 'Argumentace a mluvený projev.', 'Argumentácia a hovorený prejav.'],
  [9, 'sloh', 'r9-uvaha-vyklad', 'Úvaha, výklad a výtah', 'Úvaha, výklad a výťah', 'Náročnější slohové útvary.', 'Náročnejšie slohové útvary.'],
  [9, 'literatura', 'r9-moderni-literatura', 'Moderní literatura', 'Moderná literatúra', 'Literatura 20. a 21. století.', 'Literatúra 20. a 21. storočia.'],
  [9, 'literatura', 'r9-interpretace', 'Interpretace literárního textu', 'Interpretácia literárneho textu', 'Téma, motiv, vypravěč a jazyk díla.', 'Téma, motív, rozprávač a jazyk diela.'],
];

// Zdroj razeni SK: konkretni knihy per rocnik a oblast (Aitec 1.-4.,
// Orbis Pictus Novy Slovensky jazyk a Literarna vychova 5.-9.).
// Cisla dolozek vetsiny SK titulu jsou verejne NOT_VERIFIED (viz zdroje.ts).
function zdrojSk(rocnik: Rocnik, oblast: Oblast): string {
  if (rocnik === 0) return 'svp-sk';
  if (rocnik === 1) return 'sk-r1-slabikar-taktik';
  const citanka = oblast === 'literatura' || oblast === 'cteni';
  if (rocnik <= 4) return `sk-r${rocnik}-${citanka ? 'citanka' : 'sj'}`;
  return `sk-r${rocnik}-${citanka ? 'literatura' : 'sj'}`;
}

function radekNaTema([rocnik, oblast, id, nazevCs, nazevSk, popisCs, popisSk, hloubka]: Radek): Tema {
  return {
    id, rocnik, oblast,
    nazev: { cs: nazevCs, sk: nazevSk },
    popis: { cs: popisCs, sk: popisSk },
    zdrojCs: zdrojCs(rocnik, oblast),
    zdrojSk: zdrojSk(rocnik, oblast),
    hloubka: hloubka ?? 'zakladni',
  };
}

export const TEMATA: Tema[] = [...RADKY, ...RADKY_6_9].map(radekNaTema);

export const ROCNIKY: Rocnik[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function temataRocniku(rocnik: Rocnik): Tema[] {
  return TEMATA.filter((t) => t.rocnik === rocnik);
}

export function temaPodleId(id: string): Tema | undefined {
  return TEMATA.find((t) => t.id === id);
}
