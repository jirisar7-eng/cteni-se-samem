// Testy doplnovani chybejiciho slova (normalizace psane odpovedi, emoji
// mapovani), PINu, uloziste, lokalizace a registru zdroju.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DOPLNOVACKY_1_STUPEN, DOPLNOVACKY_2_STUPEN, EMOJI_SLOV, overPsanouOdpoved,
} from '../src/obsah/doplnovani.ts';
import { hashPinu, jePlatnyFormatPinu, overPin, sha256Hex } from '../src/jadro/pin.ts';
import { parsujStav, serializujStav } from '../src/jadro/uloziste.ts';
import { VYCHOZI_STAV } from '../src/jadro/typy.ts';
import { TEXTY_CS, TEXTY_SK } from '../src/lokalizace/index.ts';
import { ZDROJE } from '../src/obsah/zdroje.ts';

test('psana odpoved: presna shoda vcetne diakritiky', () => {
  assert.equal(overPsanouOdpoved('babičce', 'babičce'), 'presna');
  assert.equal(overPsanouOdpoved('  Babičce ', 'babičce'), 'presna');
  assert.equal(overPsanouOdpoved('BABIČCE', 'babičce'), 'presna');
});

test('psana odpoved bez diakritiky se prijme s pripominkou', () => {
  assert.equal(overPsanouOdpoved('babicce', 'babičce'), 'bez-diakritiky');
  assert.equal(overPsanouOdpoved('vytah', 'výtah'), 'bez-diakritiky');
  assert.equal(overPsanouOdpoved('kľúč', 'kľúč'), 'presna');
  assert.equal(overPsanouOdpoved('kluc', 'kľúč'), 'bez-diakritiky');
});

test('psana odpoved: spatna odpoved neprojde, synonyma projdou', () => {
  assert.equal(overPsanouOdpoved('babička', 'babičce'), 'spatna');
  assert.equal(overPsanouOdpoved('', 'babičce'), 'spatna');
  assert.equal(overPsanouOdpoved('shrnutí', 'výtah', ['shrnutí']), 'presna');
  assert.equal(overPsanouOdpoved('shrnuti', 'výtah', ['shrnutí']), 'bez-diakritiky');
  assert.equal(overPsanouOdpoved('úvaha', 'výtah', ['shrnutí']), 'spatna');
});

test('doplnovacky 1. stupne: emoji jednoznacne odpovida slovu', () => {
  for (const d of DOPLNOVACKY_1_STUPEN) {
    for (const jazyk of ['cs', 'sk'] as const) {
      const slovo = d.slovo[jazyk];
      assert.ok(EMOJI_SLOV[jazyk][slovo], `chybi emoji pro ${slovo} (${jazyk})`);
      assert.ok(d.veta[jazyk].includes('___'));
      const emojiMoznosti = [slovo, ...d.spatna[jazyk]]
        .map((s) => EMOJI_SLOV[jazyk][s]);
      assert.ok(emojiMoznosti.every(Boolean), `chybi emoji distraktoru u ${slovo}`);
      assert.equal(new Set(emojiMoznosti).size, 3, `emoji se opakuje u ${slovo}`);
      assert.ok(!d.spatna[jazyk].includes(slovo));
    }
  }
});

test('doplnovacky 2. stupne: prave jedna spravna, distraktory ruzne', () => {
  for (const d of DOPLNOVACKY_2_STUPEN) {
    for (const jazyk of ['cs', 'sk'] as const) {
      assert.ok(d.veta[jazyk].includes('___'));
      assert.ok(!d.spatna[jazyk].includes(d.slovo[jazyk]));
      assert.equal(new Set([d.slovo[jazyk], ...d.spatna[jazyk]]).size, 3);
      // Distraktor nesmi projit jako psana odpoved.
      for (const spatna of d.spatna[jazyk]) {
        assert.equal(
          overPsanouOdpoved(spatna, d.slovo[jazyk], d.prijatelne?.[jazyk] ?? []),
          'spatna', `distraktor ${spatna} prochazi u ${d.slovo[jazyk]}`);
      }
    }
  }
});

test('PIN: hash, format a overeni', () => {
  assert.equal(
    sha256Hex('abc'),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  );
  assert.ok(jePlatnyFormatPinu('1234'));
  assert.ok(!jePlatnyFormatPinu('123'));
  assert.ok(!jePlatnyFormatPinu('12345'));
  assert.ok(!jePlatnyFormatPinu('abcd'));
  const hash = hashPinu('2468');
  assert.ok(overPin('2468', hash));
  assert.ok(!overPin('2469', hash));
  assert.ok(!overPin('2468', null));
  assert.notEqual(hash, '2468');
});

test('uloziste: serializace a validace stavu', () => {
  const stav = {
    ...VYCHOZI_STAV,
    profilJmeno: 'Ema',
    pokrok: { 'start-pismena': { dokonceneMise: 2, spravneNaPrvniPokus: 10, celkemUloh: 12 } },
  };
  assert.deepEqual(parsujStav(serializujStav(stav)), stav);
  assert.deepEqual(parsujStav(null), VYCHOZI_STAV);
  assert.deepEqual(parsujStav('neplatny json'), VYCHOZI_STAV);
  assert.deepEqual(parsujStav('{"verze":99}'), VYCHOZI_STAV);
});

test('lokalizace: CZ a SK maji stejne klice a neprazdne texty', () => {
  assert.deepEqual(Object.keys(TEXTY_SK).sort(), Object.keys(TEXTY_CS).sort());
  for (const [klic, hodnota] of Object.entries(TEXTY_CS)) {
    assert.ok(hodnota.length > 0, `prazdny CZ text ${klic}`);
  }
  for (const [klic, hodnota] of Object.entries(TEXTY_SK)) {
    assert.ok(hodnota.length > 0, `prazdny SK text ${klic}`);
  }
});

test('zdroje: povinna pole, dolozka nebo NOT_VERIFIED, URL overeni', () => {
  const ids = ZDROJE.map((z) => z.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicitni id zdroje');
  for (const zdroj of ZDROJE) {
    assert.ok(zdroj.nazev.length > 0, zdroj.id);
    assert.ok(zdroj.nakladatelstvi.length > 0, zdroj.id);
    assert.ok(zdroj.rocniky.length > 0, zdroj.id);
    assert.ok(zdroj.pouziti.length > 0, zdroj.id);
    assert.ok(zdroj.urlOvereni === '' || zdroj.urlOvereni.startsWith('https://'), zdroj.id);
    assert.ok(zdroj.datumOvereni.length > 0, zdroj.id);
    if (zdroj.dolozka !== 'NOT_VERIFIED') {
      assert.ok(zdroj.dolozka.cisloJednaci.length > 0, zdroj.id);
      assert.ok(zdroj.dolozka.platnostDo.length > 0, zdroj.id);
    }
  }
  // Ramcove dokumenty obou zemi jsou na strance zdroju.
  assert.ok(ZDROJE.some((z) => z.id === 'rvp-zv'));
  assert.ok(ZDROJE.some((z) => z.id === 'svp-sk'));
});
