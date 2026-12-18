// Vlastni kratke texty k porozumeni pro kazdy rocnik (CZ i SK).
// Otazky: [otazka, spravna, spatna1, spatna2].
import type { Jazyk } from './typy.ts';

export interface CtenyText {
  temaId: string;
  nadpis: Record<Jazyk, string>;
  text: Record<Jazyk, string>;
  otazky: Record<Jazyk, [string, string, string, string][]>;
}

export const CTENE_TEXTY: CtenyText[] = [
  {
    temaId: 'r1-vety-porozumeni',
    nadpis: { cs: 'Sam a míč', sk: 'Sam a lopta' },
    text: {
      cs: 'Sam má červený míč. Míč se kutálí do trávy. Sam běží za míčem.',
      sk: 'Sam má červenú loptu. Lopta sa kotúľa do trávy. Sam beží za loptou.',
    },
    otazky: {
      cs: [
        ['Jakou barvu má míč?', 'červenou', 'modrou', 'zelenou'],
        ['Kam se míč kutálí?', 'do trávy', 'do vody', 'domů'],
        ['Co dělá Sam?', 'běží za míčem', 'spí', 'jí'],
      ],
      sk: [
        ['Akú farbu má lopta?', 'červenú', 'modrú', 'zelenú'],
        ['Kam sa lopta kotúľa?', 'do trávy', 'do vody', 'domov'],
        ['Čo robí Sam?', 'beží za loptou', 'spí', 'je'],
      ],
    },
  },
  {
    temaId: 'r2-porozumeni-textu',
    nadpis: { cs: 'Ráno u babičky', sk: 'Ráno u babky' },
    text: {
      cs: 'Ema vstala brzy ráno. Babička už pekla buchty s povidly. Po snídani šly spolu na zahradu zalít rajčata.',
      sk: 'Ema vstala skoro ráno. Babka už piekla buchty s lekvárom. Po raňajkách išli spolu do záhrady poliať paradajky.',
    },
    otazky: {
      cs: [
        ['Co pekla babička?', 'buchty s povidly', 'koláč s jablky', 'chléb'],
        ['Kam šly po snídani?', 'na zahradu', 'do školy', 'do lesa'],
        ['Proč šly na zahradu?', 'zalít rajčata', 'sbírat jablka', 'hrát si'],
      ],
      sk: [
        ['Čo piekla babka?', 'buchty s lekvárom', 'koláč s jablkami', 'chlieb'],
        ['Kam išli po raňajkách?', 'do záhrady', 'do školy', 'do lesa'],
        ['Prečo išli do záhrady?', 'poliať paradajky', 'zbierať jablká', 'hrať sa'],
      ],
    },
  },
  {
    temaId: 'r3-porozumeni',
    nadpis: { cs: 'Ztracený klíč', sk: 'Stratený kľúč' },
    text: {
      cs: 'Sam se vracel ze školy a zjistil, že nemá klíč od domu. Prohledal batoh i kapsy, ale klíč nikde nebyl. Nakonec si vzpomněl, že si ráno půjčoval bundu od bratra. Klíč byl v její kapse.',
      sk: 'Sam sa vracal zo školy a zistil, že nemá kľúč od domu. Prehľadal batoh aj vrecká, ale kľúč nikde nebol. Nakoniec si spomenul, že si ráno požičal bundu od brata. Kľúč bol v jej vrecku.',
    },
    otazky: {
      cs: [
        ['Co Sam ztratil?', 'klíč od domu', 'batoh', 'bundu'],
        ['Kde klíč nakonec byl?', 'v kapse bratrovy bundy', 'v batohu', 've škole'],
        ['Jak Sam klíč našel?', 'Vzpomněl si na půjčenou bundu.', 'Našel ho na ulici.', 'Dala mu ho učitelka.'],
      ],
      sk: [
        ['Čo Sam stratil?', 'kľúč od domu', 'batoh', 'bundu'],
        ['Kde kľúč nakoniec bol?', 'vo vrecku bratovej bundy', 'v batohu', 'v škole'],
        ['Ako Sam kľúč našiel?', 'Spomenul si na požičanú bundu.', 'Našiel ho na ulici.', 'Dala mu ho učiteľka.'],
      ],
    },
  },
  {
    temaId: 'r4-porozumeni-informace',
    nadpis: { cs: 'Školní jarmark', sk: 'Školský jarmok' },
    text: {
      cs: 'Školní jarmark se koná v sobotu od deseti hodin na školním dvoře. Žáci budou prodávat vlastní výrobky a domácí pečivo. Výtěžek půjde na nové knihy do školní knihovny. V případě deště se jarmark přesune do tělocvičny.',
      sk: 'Školský jarmok sa koná v sobotu od desiatej hodiny na školskom dvore. Žiaci budú predávať vlastné výrobky a domáce pečivo. Výťažok pôjde na nové knihy do školskej knižnice. V prípade dažďa sa jarmok presunie do telocvične.',
    },
    otazky: {
      cs: [
        ['Kdy jarmark začíná?', 'v sobotu v deset hodin', 'v pátek odpoledne', 'v neděli ráno'],
        ['Na co půjde výtěžek?', 'na nové knihy do knihovny', 'na výlet', 'na opravu střechy'],
        ['Co se stane, když bude pršet?', 'Jarmark bude v tělocvičně.', 'Jarmark se zruší.', 'Jarmark bude v neděli.'],
      ],
      sk: [
        ['Kedy jarmok začína?', 'v sobotu o desiatej', 'v piatok popoludní', 'v nedeľu ráno'],
        ['Na čo pôjde výťažok?', 'na nové knihy do knižnice', 'na výlet', 'na opravu strechy'],
        ['Čo sa stane, keď bude pršať?', 'Jarmok bude v telocvični.', 'Jarmok sa zruší.', 'Jarmok bude v nedeľu.'],
      ],
    },
  },
  {
    temaId: 'r5-porozumeni',
    nadpis: { cs: 'Proč včely tancují', sk: 'Prečo včely tancujú' },
    text: {
      cs: 'Když včela najde květy s nektarem, vrátí se do úlu a před ostatními včelami tančí. Tvarem a rychlostí tance jim prozradí, jakým směrem a jak daleko květy jsou. Ostatní včely pak letí rovnou na správné místo.',
      sk: 'Keď včela nájde kvety s nektárom, vráti sa do úľa a pred ostatnými včelami tancuje. Tvarom a rýchlosťou tanca im prezradí, akým smerom a ako ďaleko kvety sú. Ostatné včely potom letia rovno na správne miesto.',
    },
    otazky: {
      cs: [
        ['Proč včela v úlu tančí?', 'Ukazuje ostatním, kde jsou květy.', 'Slaví narozeniny.', 'Zahřívá se.'],
        ['Co tanec prozradí?', 'směr a vzdálenost květů', 'barvu květů', 'počet včel'],
        ['Co udělají ostatní včely?', 'Letí na správné místo.', 'Usnou.', 'Tančí také.'],
      ],
      sk: [
        ['Prečo včela v úli tancuje?', 'Ukazuje ostatným, kde sú kvety.', 'Oslavuje narodeniny.', 'Zahrieva sa.'],
        ['Čo tanec prezradí?', 'smer a vzdialenosť kvetov', 'farbu kvetov', 'počet včiel'],
        ['Čo urobia ostatné včely?', 'Letia na správne miesto.', 'Zaspia.', 'Tancujú tiež.'],
      ],
    },
  },
  {
    temaId: 'r6-porozumeni',
    nadpis: { cs: 'Most přes řeku', sk: 'Most cez rieku' },
    text: {
      cs: 'První mosty lidé stavěli z klád položených přes potok. Později se naučili stavět kamenné oblouky, které unesly i těžké vozy. Dnes nejdelší mosty měří desítky kilometrů a spojují ostrovy s pevninou. Přesto zůstává základní myšlenka stejná: bezpečně překlenout překážku.',
      sk: 'Prvé mosty ľudia stavali z klád položených cez potok. Neskôr sa naučili stavať kamenné oblúky, ktoré uniesli aj ťažké vozy. Dnes najdlhšie mosty merajú desiatky kilometrov a spájajú ostrovy s pevninou. Napriek tomu zostáva základná myšlienka rovnaká: bezpečne preklenúť prekážku.',
    },
    otazky: {
      cs: [
        ['Z čeho byly první mosty?', 'z klád', 'z oceli', 'z betonu'],
        ['Co unesly kamenné oblouky?', 'i těžké vozy', 'jen pěší', 'nic'],
        ['Jaká je hlavní myšlenka textu?', 'Myšlenka mostu zůstává stejná, mění se jen provedení.', 'Mosty jsou zbytečné.', 'Nejdelší most je v Evropě.'],
      ],
      sk: [
        ['Z čoho boli prvé mosty?', 'z klád', 'z ocele', 'z betónu'],
        ['Čo uniesli kamenné oblúky?', 'aj ťažké vozy', 'len peších', 'nič'],
        ['Aká je hlavná myšlienka textu?', 'Myšlienka mosta zostáva rovnaká, mení sa len prevedenie.', 'Mosty sú zbytočné.', 'Najdlhší most je v Európe.'],
      ],
    },
  },
  {
    temaId: 'r7-porozumeni',
    nadpis: { cs: 'Město bez aut', sk: 'Mesto bez áut' },
    text: {
      cs: 'Některá města uzavřela centrum pro auta a proměnila ulice v pěší zóny. Obchodníci se nejdřív báli, že přijdou o zákazníky. Po roce se ukázalo, že lidí v centru přibylo, protože se tam lépe chodí a sedí v kavárnách. Vzduch je čistší a ulice tišší. Ne všude se ale změna povedla: tam, kde chyběla dobrá doprava, lidé do centra jezdit přestali.',
      sk: 'Niektoré mestá uzavreli centrum pre autá a premenili ulice na pešie zóny. Obchodníci sa najskôr báli, že prídu o zákazníkov. Po roku sa ukázalo, že ľudí v centre pribudlo, pretože sa tam lepšie chodí a sedí v kaviarňach. Vzduch je čistejší a ulice tichšie. Nie všade sa však zmena podarila: tam, kde chýbala dobrá doprava, ľudia do centra jazdiť prestali.',
    },
    otazky: {
      cs: [
        ['Čeho se obchodníci nejdřív báli?', 'že přijdou o zákazníky', 'že bude hluk', 'že se ulice zavřou navždy'],
        ['Co se po roce ukázalo?', 'Lidí v centru přibylo.', 'Centrum se vyprázdnilo.', 'Obchody zavřely.'],
        ['Kdy se změna nepovedla?', 'Když chyběla dobrá doprava.', 'Když svítilo slunce.', 'Když byly kavárny plné.'],
      ],
      sk: [
        ['Čoho sa obchodníci najskôr báli?', 'že prídu o zákazníkov', 'že bude hluk', 'že sa ulice zavrú navždy'],
        ['Čo sa po roku ukázalo?', 'Ľudí v centre pribudlo.', 'Centrum sa vyprázdnilo.', 'Obchody zavreli.'],
        ['Kedy sa zmena nepodarila?', 'Keď chýbala dobrá doprava.', 'Keď svietilo slnko.', 'Keď boli kaviarne plné.'],
      ],
    },
  },
  {
    temaId: 'r8-porozumeni',
    nadpis: { cs: 'Dva pohledy na tutéž událost', sk: 'Dva pohľady na tú istú udalosť' },
    text: {
      cs: 'Noviny napsaly, že školní tým „nečekaně porazil favorita“. Trenér poražených řekl, že jeho hráči byli unavení po cestě. Kapitán vítězů naopak tvrdil, že rozhodla poctivá příprava. Tatáž událost tak může mít několik výkladů a čtenář by měl rozlišovat fakta od názorů zúčastněných.',
      sk: 'Noviny napísali, že školský tím „nečakane porazil favorita“. Tréner porazených povedal, že jeho hráči boli unavení po ceste. Kapitán víťazov naopak tvrdil, že rozhodla poctivá príprava. Tá istá udalosť tak môže mať niekoľko výkladov a čitateľ by mal rozlišovať fakty od názorov zúčastnených.',
    },
    otazky: {
      cs: [
        ['Co je v textu fakt?', 'Školní tým porazil favorita.', 'Rozhodla příprava.', 'Hráči byli unavení.'],
        ['Čí názor je, že rozhodla příprava?', 'kapitána vítězů', 'trenéra poražených', 'novinářů'],
        ['Co má čtenář podle textu dělat?', 'Rozlišovat fakta od názorů.', 'Věřit jen novinám.', 'Nevěřit nikomu.'],
      ],
      sk: [
        ['Čo je v texte fakt?', 'Školský tím porazil favorita.', 'Rozhodla príprava.', 'Hráči boli unavení.'],
        ['Čí názor je, že rozhodla príprava?', 'kapitána víťazov', 'trénera porazených', 'novinárov'],
        ['Čo má čitateľ podľa textu robiť?', 'Rozlišovať fakty od názorov.', 'Veriť len novinám.', 'Neveriť nikomu.'],
      ],
    },
  },
  {
    temaId: 'r9-porozumeni-medialni',
    nadpis: { cs: 'Titulek, který křičí', sk: 'Titulok, ktorý kričí' },
    text: {
      cs: '„Šokující pravda, kterou vám tají!“ Titulky tohoto typu slibují odhalení, ale článek často přinese jen známé informace nebo neověřené tvrzení. Jejich cílem není informovat, ale získat kliknutí. Obezřetný čtenář si všímá zdroje, autora a toho, zda tvrzení potvrzují i další důvěryhodná média.',
      sk: '„Šokujúca pravda, ktorú vám taja!“ Titulky tohto typu sľubujú odhalenie, ale článok často prinesie len známe informácie alebo neoverené tvrdenie. Ich cieľom nie je informovať, ale získať kliknutia. Obozretný čitateľ si všíma zdroj, autora a to, či tvrdenie potvrdzujú aj ďalšie dôveryhodné médiá.',
    },
    otazky: {
      cs: [
        ['Co je cílem křičícího titulku?', 'získat kliknutí', 'přesně informovat', 'pobavit básní'],
        ['Co článek často přinese?', 'známé informace nebo neověřené tvrzení', 'důkaz od vědců', 'úřední zprávu'],
        ['Čeho si obezřetný čtenář všímá?', 'zdroje, autora a potvrzení jinde', 'jen velikosti písma', 'počtu obrázků'],
      ],
      sk: [
        ['Čo je cieľom kričiaceho titulku?', 'získať kliknutia', 'presne informovať', 'pobaviť básňou'],
        ['Čo článok často prinesie?', 'známe informácie alebo neoverené tvrdenie', 'dôkaz od vedcov', 'úradnú správu'],
        ['Čo si obozretný čitateľ všíma?', 'zdroj, autora a potvrdenie inde', 'len veľkosť písma', 'počet obrázkov'],
      ],
    },
  },
];
