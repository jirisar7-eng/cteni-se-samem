// Registr zdroju uciva: konkretni knihy s dolozkou ministerstva skolstvi,
// rady a ramcove dokumenty. Jeden zdroj pravdy pro stranku "Zdroje uciva"
// v aplikaci i pro ZDROJE-UCIVA.md. Overeno 18. 12. 2026 z verejnych stranek
// nakladatelstvi a Vestniku MSMT. Co overit neslo, je NOT_VERIFIED.
// Texty, ulohy a obrazky aplikace jsou vlastni; z ucebnic pouzivame jen
// razeni temat, rozsah a terminologii.
export type TypZdroje = 'kniha' | 'rada' | 'ramec';

export interface Zdroj {
  id: string;
  typ: TypZdroje;
  jazyk: 'cs' | 'sk';
  nazev: string;
  nakladatelstvi: string;
  rocniky: string;
  predmet: string;
  autori?: string;
  rokVydani?: string;
  isbn?: string;
  // Dolozka konkretni knihy; 'NOT_VERIFIED' = verejne se overit nepodarilo.
  dolozka: { cisloJednaci: string; platnostDo: string } | 'NOT_VERIFIED';
  pouziti: string;
  urlOvereni: string;
  datumOvereni: string;
}

const NNS_DOLOZKY = 'https://www.nns.cz/dolozky/';
const DATUM = '18. 12. 2026';
const POUZITI_CJ = 'Řazení témat a terminologie jazykové a slohové části mapy učiva.';
const POUZITI_CITANKA = 'Řazení témat čtení a literatury v mapě učiva.';

function knihaCs(
  id: string, nazev: string, rocniky: string, predmet: string,
  dolozka: Zdroj['dolozka'], pouziti: string, urlOvereni = NNS_DOLOZKY,
): Zdroj {
  return {
    id, typ: 'kniha', jazyk: 'cs', nazev, nakladatelstvi: 'NOVÁ ŠKOLA, s.r.o.',
    rocniky, predmet, dolozka, pouziti, urlOvereni, datumOvereni: DATUM,
  };
}

const TAKTIK_DOLOZKY = 'https://www.etaktik.cz/clanek/casto-kladene-dotazy/schvalovaci-dolozky/nase-dolozky/';
const POUZITI_HRAVA = 'Řazení témat čtení s porozuměním a literatury a typy úloh k textu v mapě učiva; texty a úlohy aplikace jsou vlastní.';

function knihaTaktik(
  id: string, nazev: string, rocniky: string,
  dolozka: Zdroj['dolozka'], pouziti: string, urlOvereni: string,
  autori?: string, rokVydani?: string, isbn?: string,
): Zdroj {
  return {
    id, typ: 'kniha', jazyk: 'cs', nazev, nakladatelstvi: 'Taktik',
    rocniky, predmet: 'Čítanka', autori, rokVydani, isbn, dolozka, pouziti,
    urlOvereni, datumOvereni: DATUM,
  };
}

export const ZDROJE: Zdroj[] = [
  {
    id: 'rvp-zv', typ: 'ramec', jazyk: 'cs',
    nazev: 'Rámcový vzdělávací program pro základní vzdělávání (revidovaný RVP ZV)',
    nakladatelstvi: 'MŠMT', rocniky: '1.–9. ročník',
    predmet: 'Český jazyk a literatura (oblast Jazyk a jazyková komunikace)',
    dolozka: { cisloJednaci: 'MSMT-20704/2024-5', platnostDo: 'náběh povinného souladu ŠVP 2027–2031' },
    pouziti: 'Rámec učiva: uzlové body 5. a 9. ročník; řazení témat 2. ročníku, kde obsah učebnice není veřejně ověřený.',
    urlOvereni: 'https://prohlednout.rvp.cz/zakladni-vzdelavani/vzdelavaci-oblasti/jjk',
    datumOvereni: DATUM,
  },
  knihaCs('cz-r1-duhova',
    'Český jazyk DUHOVÁ ŘADA pro 1. ročník ZŠ (Živá abeceda, Slabikář, Moje první psaní, Písanka 1–4)',
    '1. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-16748/2025-3', platnostDo: '1. 9. 2031' },
    'Řazení témat 1. ročníku: písmena, slabiky, slova, věty; soulad s RVP ZV 2025 posouzen.',
    'https://www.nns.cz/blog/wp-content/uploads/MSMT-16748-2025-3.pdf'),
  knihaCs('cz-r2-amos', 'AMOS Český jazyk 2', '2. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-5281/2025-3', platnostDo: '25. 6. 2031' },
    'Kniha existuje s doložkou; podrobný obsah kapitol není veřejně dostupný (NOT_VERIFIED), řazení témat 2. ročníku proto podle RVP ZV.'),
  knihaCs('cz-r2-citanka', 'Čítanka pro 2. ročník', '2. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-5128/2025-3', platnostDo: '27. 5. 2031' }, POUZITI_CITANKA),
  knihaCs('cz-r3-cj', 'Český jazyk 3', '3. ročník', 'Český jazyk a literatura',
    'NOT_VERIFIED',
    'Řazení témat 3. ročníku podle veřejného obsahu učebnice; č. j. doložky veřejně nedohledáno, platnost podle přehledu nakladatele srpen 2029.',
    'https://www.nns.cz/dolozky/'),
  knihaCs('cz-r3-citanka', 'Čítanka pro 3. ročník', '3. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-5267/2025-3', platnostDo: '19. 5. 2031' }, POUZITI_CITANKA,
    'https://www.nns.cz/blog/wp-content/uploads/MSMT-5267-2025-3.pdf'),
  knihaCs('cz-r4-cj', 'Český jazyk 4', '4. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-18096/2024-3', platnostDo: '2. 1. 2031' }, POUZITI_CJ,
    'https://www.nns.cz/blog/wp-content/uploads/4-69_metodika_%C4%8CJ4-nns.pdf'),
  knihaCs('cz-r4-citanka', 'Čítanka pro 4. ročník', '4. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-6508/2025-3', platnostDo: '28. 5. 2031' }, POUZITI_CITANKA),
  knihaCs('cz-r5-cj', 'Český jazyk 5', '5. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-18034/2024-3', platnostDo: '2. 1. 2031' }, POUZITI_CJ,
    'https://www.nns.cz/blog/digitalni-kompetence/cesky-jazyk-5/'),
  knihaCs('cz-r5-citanka', 'Čítanka 5', '5. ročník', 'Čítanka',
    'NOT_VERIFIED',
    'Č. j. ani platnost doložky běžné verze veřejně nedohledány; verze pro žáky s SVP má doložku MSMT-5131/2025-3 do 13. 5. 2031 (v hlavičce dopisu je uvedeno MSMT-5131/2024-3, rozpor ve zdroji).'),
  knihaCs('cz-r6-cj', 'Český jazyk 6', '6. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-10425/2025-3', platnostDo: '11. 8. 2031' },
    'Řazení témat 6. ročníku; soulad s RVP ZV 2025 posouzen.',
    'https://www.nns.cz/blog/digitalni-kompetence/cesky-jazyk-6/'),
  knihaCs('cz-r6-citanka', 'Čítanka 6 NOVĚ', '6. ročník', 'Čítanka',
    'NOT_VERIFIED',
    'Č. j. doložky veřejně nedohledáno; platnost podle přehledu nakladatele květen 2027. Žánrové řazení čítanky (dětský hrdina, moderní pohádka, pověsti, báje) podle popisu nakladatele.'),
  knihaCs('cz-r7-cj', 'Český jazyk 7', '7. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-13982/2024-3', platnostDo: '21. 1. 2031' }, POUZITI_CJ,
    'https://www.nns.cz/blog/digitalni-kompetence/cesky-jazyk-7/'),
  knihaCs('cz-r7-citanka', 'Čítanka 7', '7. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-4884/2025-3', platnostDo: '16. 6. 2031' }, POUZITI_CITANKA),
  knihaCs('cz-r8-cj', 'Český jazyk 8', '8. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-5278/2025-3', platnostDo: '27. 5. 2031' }, POUZITI_CJ,
    'https://www.nns.cz/blog/digitalni-kompetence/cesky-jazyk-8/'),
  knihaCs('cz-r8-citanka', 'Čítanka 8', '8. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-16680/2025-3', platnostDo: '29. 9. 2031' },
    'Řazení témat literatury 8. ročníku; soulad s RVP ZV 2025 posouzen.',
    'https://www.nns.cz/blog/wp-content/uploads/MSMT-16680-2025-3.pdf'),
  knihaCs('cz-r9-cj', 'Český jazyk 9', '9. ročník', 'Český jazyk a literatura',
    { cisloJednaci: 'MSMT-26395/2025-3', platnostDo: '2. 3. 2032' },
    'Řazení témat 9. ročníku; soulad s RVP ZV 2025 posouzen.',
    'https://www.nns.cz/blog/digitalni-kompetence/cesky-jazyk-9/'),
  knihaCs('cz-r9-citanka', 'Čítanka 9', '9. ročník', 'Čítanka',
    { cisloJednaci: 'MSMT-16652/2025-3', platnostDo: '1. 10. 2031' },
    'Řazení témat literatury 9. ročníku; soulad s RVP ZV 2025 posouzen.'),
  // Hrave citanky (Taktik), pridano 18. 12. 2026 na rozhodnuti Jiriho.
  // Seznam dolozek nakladatele k 18. 12. 2026 uvadi u vsech rocniku
  // "Dolozka udelena"; c. j. a platnost overeny z dopisu MSMT, kde to slo.
  knihaTaktik('cz-r1-hrava-citanka', 'Hravá čítanka 1 - nová edice – revidované RVP ZV',
    '1. ročník',
    { cisloJednaci: 'MSMT-4522/2026-3', platnostDo: '10. 11. 2029 (3 roky od 10. 11. 2026)' },
    `${POUZITI_HRAVA} Nová edice v souladu s revidovaným RVP ZV (RVP ZV 2025).`,
    'https://www.etaktik.cz/file/a9fc6578dda1c27de99db846b8c239fab6e047f26a7179ffe933bcd149372a90'),
  knihaTaktik('cz-r2-hrava-citanka', 'Hravá čítanka 2 - nová edice - revidované RVP ZV',
    '2. ročník',
    { cisloJednaci: 'MSMT-4777/2026-3', platnostDo: '10. 11. 2029 (3 roky od 10. 11. 2026)' },
    `${POUZITI_HRAVA} Nová edice v souladu s revidovaným RVP ZV (RVP ZV 2025).`,
    'https://www.etaktik.cz/file/b4a02e81d0add3e71b093b24c5c7fdad8347768e994e89630f481b0344f1e77b'),
  knihaTaktik('cz-r3-hrava-citanka', 'Hravá čítanka 3', '3. ročník',
    'NOT_VERIFIED',
    `${POUZITI_HRAVA} Seznam doložek nakladatele k 18. 12. 2026 uvádí „Doložka udělena“, označení revidovaného RVP ZV u titulu neuvádí; č. j. a platnost se z veřejného dopisu MŠMT ověřit nepodařilo (NOT_VERIFIED).`,
    TAKTIK_DOLOZKY, 'Jana Olžbutová', '2017', '978-80-7563-060-5'),
  knihaTaktik('cz-r4-hrava-citanka', 'Hravá čítanka 4', '4. ročník',
    'NOT_VERIFIED',
    `${POUZITI_HRAVA} Seznam doložek nakladatele k 18. 12. 2026 uvádí „Doložka udělena“, označení revidovaného RVP ZV u titulu neuvádí; č. j. a platnost se z veřejného dopisu MŠMT ověřit nepodařilo (NOT_VERIFIED).`,
    TAKTIK_DOLOZKY, 'Zdena Effová', '2017', '978-80-7563-061-2'),
  knihaTaktik('cz-r5-hrava-citanka', 'Hravá čítanka 5', '5. ročník',
    'NOT_VERIFIED',
    `${POUZITI_HRAVA} Seznam doložek nakladatele k 18. 12. 2026 uvádí „Doložka udělena“, označení revidovaného RVP ZV u titulu neuvádí; č. j. a platnost se z veřejného dopisu MŠMT ověřit nepodařilo (NOT_VERIFIED).`,
    TAKTIK_DOLOZKY, 'Jana Olžbutová', '2017', '978-80-7563-062-9'),
  knihaTaktik('cz-r6-hrava-citanka', 'Hravá čítanka 6', '6. ročník',
    { cisloJednaci: 'MSMT-27976/2022-18', platnostDo: '20. 6. 2029 (6 let od 20. 6. 2023)' },
    `${POUZITI_HRAVA} Seznam doložek označení revidovaného RVP ZV u titulu neuvádí.`,
    'https://www.etaktik.cz/file/71dcecfeeac884cd2de383d7492e011d25bc7777b434d41b749e0bedb5704ef1'),
  knihaTaktik('cz-r7-hrava-citanka', 'Hravá čítanka 7', '7. ročník',
    { cisloJednaci: 'MSMT-27976/2022-18', platnostDo: '20. 6. 2029 (6 let od 20. 6. 2023)' },
    `${POUZITI_HRAVA} Seznam doložek označení revidovaného RVP ZV u titulu neuvádí.`,
    'https://www.etaktik.cz/file/826a2a5146749c31e794a8a5bb89fa5e2a185cf1d6142d3264b6a0a3c3368b97'),
  knihaTaktik('cz-r8-hrava-citanka', 'Hravá čítanka 8', '8. ročník',
    { cisloJednaci: 'MSMT-14907/2023-15', platnostDo: '25. 9. 2029 (6 let od 25. 9. 2023)' },
    `${POUZITI_HRAVA} Seznam doložek označení revidovaného RVP ZV u titulu neuvádí.`,
    'https://www.etaktik.cz/file/f9593161349365d46a5071562f272d32c3a7aa9c2ea538af57a39a9a3b663589'),
  knihaTaktik('cz-r9-hrava-citanka', 'Hravá čítanka 9', '9. ročník',
    { cisloJednaci: 'MSMT-7185/2024-3', platnostDo: '4. 7. 2030 (6 let od 4. 7. 2024)' },
    `${POUZITI_HRAVA} Seznam doložek označení revidovaného RVP ZV u titulu neuvádí.`,
    'https://www.etaktik.cz/file/cca5584e6e849323f9b7b884694f444ad21e76a3617559940e55efebc789cfe3'),
  {
    id: 'svp-skoly', typ: 'ramec', jazyk: 'cs',
    nazev: 'Školní vzdělávací program Základní školy Přelouč, Masarykovo náměstí 45',
    nakladatelstvi: 'Základní škola Přelouč, Masarykovo náměstí 45', rocniky: '1.–9. ročník',
    predmet: 'Český jazyk a literatura (učební osnovy, kapitola 5.1; učební plán platný od 1. 9. 2023)',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Sladění řazení učiva per ročník vedle RVP ZV a učebnic s doložkou; text osnov se nekopíruje. Aplikace není se školou spojená.',
    urlOvereni: 'https://www.zsmn.cz/dokumenty',
    datumOvereni: DATUM,
  },

  {
    id: 'svp-sk', typ: 'ramec', jazyk: 'sk',
    nazev: 'Štátny vzdelávací program pre základné vzdelávanie (ŠVP 2023) a inovovaný ŠVP 2015',
    nakladatelstvi: 'Ministerstvo školstva SR', rocniky: '1.–9. ročník',
    predmet: 'Slovenský jazyk a literatúra (vzdelávacia oblasť Jazyk a komunikácia)',
    dolozka: { cisloJednaci: '2023/831:7-A2140', platnostDo: 'platnosť od 1. 9. 2023; od školského roka 2026/2027 povinný od 1. ročníka' },
    pouziti: 'Rámec učiva SK: cykly 1.–3., 4.–5. a 6.–9. ročník nového ŠVP; radenie tém per ročník podľa iŠVP 2015, podľa ktorého sa vo vyšších ročníkoch stále učí.',
    urlOvereni: 'https://www.minedu.sk/data/att/2a5/36402.149441.pdf',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r1-slabikar-taktik', typ: 'kniha', jazyk: 'sk',
    nazev: 'nový ŠLABIKÁR 1 – Pre 1. ročník základných škôl NEZÁBUDKA',
    nakladatelstvi: 'Taktik', rocniky: '1. ročník', predmet: 'Šlabikár',
    autori: 'Ľ. Nguyenová Anhová',
    dolozka: { cisloJednaci: '2025/8565:6-A3510', platnostDo: '31. 8. 2030' },
    pouziti: 'Radenie tém 1. ročníka SK podľa nového ŠVP 2023.',
    urlOvereni: 'https://www.taktik.sk/file/27eeda53d5ca845967c0ee166bfceab9c60c4c029be7dab421216466f31ff9ea',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r1-hupsov', typ: 'kniha', jazyk: 'sk',
    nazev: 'Hupsov šlabikár Lipka pre 1. ročník ZŠ, 1. a 2. časť',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '1. ročník', predmet: 'Šlabikár',
    autori: 'Z. Hirschnerová a kol.',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém 1. ročníka SK; historické číslo doložky z roku 2015 nie je dôkazom aktuálnej platnosti.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r2-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Slovenský jazyk pre 2. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '2. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'E. Dienerová, Z. Hirschnerová, M. Nosáľová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r2-citanka', typ: 'kniha', jazyk: 'sk',
    nazev: 'Čítanka pre 2. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '2. ročník', predmet: 'Čítanka',
    autori: 'M. Nosáľová, E. Dienerová, A. Hirková',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r3-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Slovenský jazyk pre 3. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '3. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'Z. Hirschnerová, R. Adame',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r3-citanka', typ: 'kniha', jazyk: 'sk',
    nazev: 'Čítanka pre 3. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '3. ročník', predmet: 'Čítanka',
    autori: 'Z. Hirschnerová, M. Filagová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r4-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Slovenský jazyk pre 4. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '4. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'Z. Hirschnerová, R. Adame',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r4-citanka', typ: 'kniha', jazyk: 'sk',
    nazev: 'Čítanka pre 4. ročník ZŠ',
    nakladatelstvi: 'AITEC, s. r. o.', rocniky: '4. ročník', predmet: 'Čítanka',
    autori: 'Z. Hirschnerová, M. Ondráš, M. Filagová',
    dolozka: { cisloJednaci: '2023/6611:10-C2901', platnostDo: 'NOT_VERIFIED' },
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://www.aitec.sk/materialy',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r5-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Nový Slovenský jazyk pre 5. ročník ZŠ',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '5. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'J. Krajčovičová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/sady-titulov/sada-novy-slovensky-jazyk-pre-2-stupen-zs/',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r5-literatura', typ: 'kniha', jazyk: 'sk',
    nazev: 'Literárna výchova pre 5. ročník',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '5. ročník', predmet: 'Literárna výchova',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/cennik-k-cenovym-ponukam.php',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r6-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Nový Slovenský jazyk pre 6. ročník ZŠ',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '6. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'J. Krajčovičová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/sady-titulov/sada-novy-slovensky-jazyk-pre-2-stupen-zs/',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r6-literatura', typ: 'kniha', jazyk: 'sk',
    nazev: 'Literárna výchova pre 6. ročník',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '6. ročník', predmet: 'Literárna výchova',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/cennik-k-cenovym-ponukam.php',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r7-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Nový Slovenský jazyk pre 7. ročník ZŠ',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '7. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'J. Krajčovičová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/sady-titulov/sada-novy-slovensky-jazyk-pre-2-stupen-zs/',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r7-literatura', typ: 'kniha', jazyk: 'sk',
    nazev: 'Literárna výchova pre 7. ročník',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '7. ročník', predmet: 'Literárna výchova',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/cennik-k-cenovym-ponukam.php',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r8-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Nový Slovenský jazyk pre 8. ročník ZŠ',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '8. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'J. Krajčovičová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/sady-titulov/sada-novy-slovensky-jazyk-pre-2-stupen-zs/',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r8-literatura', typ: 'kniha', jazyk: 'sk',
    nazev: 'Literárna výchova pre 8. ročník',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '8. ročník', predmet: 'Literárna výchova',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/cennik-k-cenovym-ponukam.php',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r9-sj', typ: 'kniha', jazyk: 'sk',
    nazev: 'Nový Slovenský jazyk pre 9. ročník ZŠ',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '9. ročník', predmet: 'Slovenský jazyk a literatúra',
    autori: 'J. Krajčovičová',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém a terminológia jazykovej a slohovej časti mapy učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/sady-titulov/sada-novy-slovensky-jazyk-pre-2-stupen-zs/',
    datumOvereni: DATUM,
  },
  {
    id: 'sk-r9-literatura', typ: 'kniha', jazyk: 'sk',
    nazev: 'Literárna výchova pre 9. ročník',
    nakladatelstvi: 'Orbis Pictus Istropolitana', rocniky: '9. ročník', predmet: 'Literárna výchova',
    dolozka: 'NOT_VERIFIED',
    pouziti: 'Radenie tém čítania a literatúry v mape učiva SK; číslo a platnosť doložky verejne NOT_VERIFIED.',
    urlOvereni: 'https://orbispictus.sk/cennik-k-cenovym-ponukam.php',
    datumOvereni: DATUM,
  },
];

export function zdrojPodleId(id: string): Zdroj | undefined {
  return ZDROJE.find((z) => z.id === id);
}
