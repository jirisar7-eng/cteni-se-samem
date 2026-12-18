// Generuje ZDROJE-UCIVA.md z dat aplikace (src/obsah/zdroje.ts),
// aby se stranka "Zdroje uciva" a dokument nerozesly.
// Spusteni: node scripts/generuj-zdroje-md.mjs
import { writeFileSync } from 'node:fs';
import { ZDROJE } from '../src/obsah/zdroje.ts';

const radky = [
  '# Zdroje učiva — Čtení se Samem',
  '',
  'Inspirace řazením učiva, obsah je vlastní. Učivo řadíme podle ověřených',
  'učebnicových řad s doložkou ministerstva školství a rámce RVP ZV / ŠVP,',
  'ale nic nekopírujeme: inspirujeme se jen řazením témat, rozsahem,',
  'terminologií a typy úloh. Veškeré texty, věty, úlohy, výklady i obrázky',
  'v aplikaci jsou vlastní. Aplikace není spojená s nakladatelstvími,',
  'ministerstvem ani školou a nemá jejich schválení; doložka patří',
  'učebnicím, ne této aplikaci.',
  '',
  'Tento soubor je generovaný z `src/obsah/zdroje.ts` skriptem',
  '`scripts/generuj-zdroje-md.mjs` — stejná data používá stránka',
  '„Zdroje učiva“ v rodičovské sekci aplikace.',
  '',
];

for (const z of ZDROJE) {
  radky.push(`## ${z.nazev}`, '');
  radky.push(`- Nakladatelství: ${z.nakladatelstvi}`);
  radky.push(`- Ročníky: ${z.rocniky}`);
  radky.push(`- Předmět: ${z.predmet}`);
  if (z.autori) radky.push(`- Autoři: ${z.autori}`);
  if (z.rokVydani) radky.push(`- Rok vydání: ${z.rokVydani}`);
  if (z.isbn) radky.push(`- ISBN: ${z.isbn}`);
  if (z.dolozka === 'NOT_VERIFIED') {
    radky.push('- Doložka: NOT_VERIFIED (ověření čeká)');
  } else {
    radky.push(`- Doložka: č. j. ${z.dolozka.cisloJednaci}, platnost do ${z.dolozka.platnostDo}`);
  }
  radky.push(`- Co z ní používáme: ${z.pouziti}`);
  if (z.urlOvereni) radky.push(`- Zdroj ověření: ${z.urlOvereni}`);
  radky.push(`- Datum ověření: ${z.datumOvereni}`);
  radky.push('');
}

// Interni priloha jen pro tento dokument (na verejne strance aplikace
// jsou jen pojmenovana skola a odkaz na stranku Dokumenty).
radky.push(
  '## Interní poznámka: ŠVP školy — konkrétní dokumenty',
  '',
  'Ověřeno v prohlížeči 18. 12. 2026 08:00–08:04 Europe/Prague:',
  '',
  '- Stránka Dokumenty: https://www.zsmn.cz/dokumenty',
  '- ŠVP, kapitola 5 Učební osnovy (5.1 Český jazyk), dokument',
  '  finalni_oblasti_ver_2023.docx:',
  '  https://zsmn.sharepoint.com/:w:/g/IQAHePYfZEUWSpGXuFFFuq7TAdtrYnxhHH8pijtFqvYT6Mc?e=c9o9D3',
  '- Učební plán, kapitola 4, platnost od 1. 9. 2023:',
  '  https://zsmn-my.sharepoint.com/:b:/g/personal/choteborska_zsmn_cz/EfE21aaF119BmFng1rmht8IBPSEK6xNE-W_mumd1Dyhgpw?e=puOllK',
  '- Seznam konkrétních učebnic, slabikáře, čítanky ani tematické plány',
  '  web školy veřejně neuvádí.',
  '',
);

writeFileSync(new URL('../ZDROJE-UCIVA.md', import.meta.url), radky.join('\n'));
console.log(`ZDROJE-UCIVA.md: ${ZDROJE.length} zdroju`);
