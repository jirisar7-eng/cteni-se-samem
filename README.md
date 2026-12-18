# Čtení se Samem

Alfa **0.1.0**, lokální build ke schválení Jiřím (18. 12. 2026).
Nic není pushnuté, nasazené ani publikované; repo ani karta v Controlu
nevznikly.

Kompletní učivo českého/slovenského jazyka a literatury pro 1.–9. třídu
ZŠ (CZ i SK) plus předškolní start: velká písmena, slabiky a slova podle
obrázků. Sam je učitel/průvodce, škola hrou bez známek, časového tlaku
a trestu. Jedna otázka najednou, nejvýše 3 odpovědi, klidný předvídatelný
design, viditelné ukončení mise, text pro dítě min. 17 px.

**Inspirace řazením učiva, obsah je vlastní.** Učivo řadíme podle
ověřených učebnicových řad s doložkou ministerstva školství a rámce
RVP ZV / ŠVP, ale nic nekopírujeme: inspirujeme se jen řazením témat,
rozsahem, terminologií a typy úloh. Veškeré texty, věty, úlohy, výklady
i obrázky jsou vlastní. Zdroje včetně konkrétních knih a doložek jsou
v `ZDROJE-UCIVA.md` a na stránce „Zdroje učiva“ v rodičovské sekci.
Obsah zatím **není odborně ani pedagogicky ověřený**; slovenská část
čeká na revizi rodilým mluvčím.

## Mapa učiva a počty

101 témat (předškolní start + 1.–9. ročník), oblasti: čtení a porozumění,
jazyk, sloh a komunikace, literatura. Každé téma má hratelnou sadu úloh
(mise = 6 úloh bez opakování). Hlubší generované sady mají písmena,
slabiky, slova, samohlásky/souhlásky, podstatná jména a slovesa, tvrdé
a měkké souhlásky, vyjmenovaná/vybraná slova, slovní druhy, příslovce
a neohebné slovní druhy; ostatní témata mají základní hloubku
(kurátorované úlohy + pojmy + čtený text / doplňovačky).

| Ročník | Témat | Úloh CZ | Úloh SK |
|---|---|---|---|
| Předškolní start | 3 | 416 | 450 |
| 1. | 9 | 432 | 472 |
| 2. | 10 | 106 | 105 |
| 3. | 11 | 310 | 237 |
| 4. | 11 | 232 | 160 |
| 5. | 12 | 128 | 128 |
| 6. | 11 | 84 | 84 |
| 7. | 11 | 115 | 114 |
| 8. | 11 | 83 | 83 |
| 9. | 12 | 91 | 91 |
| **Celkem** | **101** | **1997** | **1924** |

Typy úloh: poznávání písmen a slabik, slova podle obrázků a poslechu,
porozumění vlastnímu krátkému textu, pojmy a definice, kurátorované
jazykové/slohové/literární úlohy, generované pravopisné a tvaroslovné
sady a **doplň chybějící slovo** — 1. stupeň vybírá vhodné emoji ze
3 možností (výjimka Jiřího ze zákazu emoji jako obsahu, jen pro tento
typ úlohy; po správné volbě se ukáže i slovo), 3.–5. ročník navíc výběr
slova ze seznamu, 2. stupeň slovo buď sám napíše (kontrola vč. diakritiky
a synonym), nebo vybere ze seznamu. Poslech výslovnosti přes expo-speech
(CZ i SK hlas); bez hlasu aplikace dál funguje.

## Struktura modulů

- `src/obsah/` — mapa učiva (`mapa.ts`), registr zdrojů (`zdroje.ts`),
  referenční seznamy (abeceda, slova, vyjmenovaná/vybraná slova, slovní
  druhy), kurátorovaná banka úloh a pojmů per ročníky (`banka-*.ts`),
  vlastní čtené texty (`banka-texty.ts`), doplňovačky (`doplnovani.ts`),
  generátor hlubších sad (`generator.ts`) a skládání poolu/misí (`pool.ts`).
- `src/obrazovky/` — Domov (katalog ročníků → oblasti → témata),
  Mise (výklad Sama + mise), Sbírka, Rodiče (5 kategorií) a samostatná
  stránka Zdroje učiva.
- `src/komponenty/`, `src/design/` — komponenty a design tokeny podle
  Matematiky se Samem.
- `src/jadro/` — stav, lokální úložiště (AsyncStorage), rodičovský PIN
  (jen hash; obnova jen přes Účet rodiče).
- `src/lokalizace/` — celé UI česky a slovensky.
- `src/zvuk/` — poslech výslovnosti.
- `testy/` — testy obsahu, doplňovaček, jádra, lokalizace a zdrojů.
- `screenshoty-0.1.0/` — screenshoty hlavních obrazovek (390 px).

Rodičovská sekce je jednotná jako u sourozenců, zjednodušeně, 5 kategorií:
Účet rodiče, Pokrok a přehled učiva (pracovní list pokrytí per ročník),
Nastavení, Nápověda, Aplikace a data (aktualizace, zdroje učiva, soukromí).
PIN jen na chráněné věci (profil, souhlasy, mazání dat); běžné věci
a instalace aktualizací bez PINu. Synthesis ID, Control i aktualizace
jsou zatím **prepared/neaktivní** — žádný falešný login, aplikace funguje
jen lokálně. Deep link na konkrétní misi je prepared přes parametry
`?tema=<id>&faze=mise&druh=<typ>` (web).

## Jak spustit a testovat

```bash
npm install        # nebo symlink node_modules z Matematiky (současný stav)
npm run typecheck  # tsc --noEmit
npm test           # node --test testy/*.test.ts
npm run export:web # expo export + noindex do dist/index.html
npm run web        # vývojový web
node scripts/generuj-zdroje-md.mjs  # přegeneruje ZDROJE-UCIVA.md z dat
```

Android: package `cz.tatovacesta.ctenisesamem`, versionCode 1, verze
0.1.0. APK v tomto prostředí sestavit nelze (chybí JDK a Android SDK)
a cesta přes GitHub CI vyžaduje push — **APK NOT_VERIFIED**, test na
zařízení **NOT_VERIFIED**.

## Otevřené položky a brány

- Obrázkový dluh: přesných obrázků ke slovům je v ekosystému málo
  (8 scén Sama); ostatní slova jsou typografické karty + poslech.
  Emoji jako obsah se nepoužívá kromě doplňovaček na 1. stupni.
- Základní hloubka témat 6.–9. ročníku (7–10 úloh na téma) — prohloubení
  je další verze.
- Pedagogická revize, SK rodilý mluvčí, kvalita hlasu na zařízení.
- Zdroje: CZ hlavní řada NOVÁ ŠKOLA, s.r.o. 1.–9. ročník (doložky
  MŠMT per titul), SK AITEC 1.–4. ročník a Orbis Pictus Istropolitana
  5.–9. ročník + šlabikár Taktik; rámce RVP ZV, ŠVP 2023 (SK) a ŠVP
  Základní školy Přelouč, Masarykovo náměstí 45. U většiny SK titulů
  a několika CZ titulů je číslo/platnost doložky veřejně NOT_VERIFIED
  (viz ZDROJE-UCIVA.md, 38 zdrojů).
- Ověření 18. 12. 2026: `tsc --noEmit` čisté, testy 16/16 zelené,
  Expo export pro web + noindex, screenshoty prohlédnuté.
- Brány: schválení konkrétní verze Jiřím před pushem/nasazením,
  repo a karta v Controlu až po schválení, aktivace Synthesis ID
  a aktualizací až po pilotu a schválení balíčků.
