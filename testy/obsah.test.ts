// Testy obsahu: pokryti mapy uciva, struktura uloh, nezavisle overeni
// spravnosti z referencnich seznamu a duplicity v misich (simulace seedu).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ROCNIKY, TEMATA, temaPodleId } from '../src/obsah/mapa.ts';
import { poolTematu, pojmyTematu, vytvorMisi, DELKA_MISE } from '../src/obsah/pool.ts';
import {
  ABECEDA, DLOUHE_SAMOHLASKY, PRIKLADY_PISMEN, SAMOHLASKY,
  SAMOHLASKY_SLABIKY, SOUHLASKY_SLABIKY, prvniPismeno,
} from '../src/obsah/pismena.ts';
import { SLOVA, slovaJazyka } from '../src/obsah/slova.ts';
import { vsechnaVyjmenovana } from '../src/obsah/vyjmenovana.ts';
import { SLOVNI_DRUHY } from '../src/obsah/slovni-druhy.ts';
import { EMOJI_SLOV } from '../src/obsah/doplnovani.ts';
import { zdrojPodleId } from '../src/obsah/zdroje.ts';
import type { Jazyk, Uloha } from '../src/obsah/typy.ts';

const JAZYKY: Jazyk[] = ['cs', 'sk'];

test('mapa uciva: kazdy rocnik 0-9 a kazda oblast na 1.-9. rocniku', () => {
  for (const rocnik of ROCNIKY) {
    const temata = TEMATA.filter((t) => t.rocnik === rocnik);
    assert.ok(temata.length >= 3, `rocnik ${rocnik} ma malo temat`);
    if (rocnik >= 1) {
      for (const oblast of ['cteni', 'jazyk', 'sloh', 'literatura'] as const) {
        assert.ok(
          temata.some((t) => t.oblast === oblast),
          `rocnik ${rocnik} nema oblast ${oblast}`,
        );
      }
    }
  }
  const ids = TEMATA.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length, 'duplicitni id tematu');
});

test('kazde tema ma zdroj razeni existujici na strance zdroju', () => {
  for (const tema of TEMATA) {
    assert.ok(zdrojPodleId(tema.zdrojCs), `tema ${tema.id}: neznamy zdrojCs ${tema.zdrojCs}`);
    assert.ok(zdrojPodleId(tema.zdrojSk), `tema ${tema.id}: neznamy zdrojSk ${tema.zdrojSk}`);
    assert.ok(tema.nazev.cs.length > 0 && tema.nazev.sk.length > 0);
  }
});

test('kazde tema ma v CZ i SK aspon jednu plnou misi uloh', () => {
  for (const jazyk of JAZYKY) {
    for (const tema of TEMATA) {
      const pool = poolTematu(tema.id, jazyk);
      assert.ok(pool.length >= DELKA_MISE,
        `${tema.id} (${jazyk}) ma jen ${pool.length} uloh`);
    }
  }
});

function overStrukturu(uloha: Uloha, jazyk: Jazyk) {
  const tema = temaPodleId(uloha.temaId);
  assert.ok(tema, `uloha ${uloha.id}: nezname tema`);
  assert.equal(uloha.rocnik, tema.rocnik, `uloha ${uloha.id}: rocnik nesedi s tematem`);
  assert.equal(uloha.oblast, tema.oblast, `uloha ${uloha.id}: oblast nesedi s tematem`);
  assert.equal(uloha.moznosti.length, 3, `uloha ${uloha.id}: nema 3 moznosti`);
  assert.equal(new Set(uloha.moznosti).size, 3, `uloha ${uloha.id}: moznosti se opakuji`);
  assert.equal(
    uloha.moznosti.filter((m) => m === uloha.spravna).length, 1,
    `uloha ${uloha.id}: spravna odpoved neni prave jednou v moznostech (${jazyk})`,
  );
  assert.ok(uloha.otazka.length > 0, `uloha ${uloha.id}: prazdna otazka`);
}

// Nezavisle prepocitani spravnosti z referencnich dat podle druhu ulohy.
function overSpravnost(uloha: Uloha, jazyk: Jazyk) {
  const distraktory = uloha.moznosti.filter((m) => m !== uloha.spravna);
  switch (uloha.druh) {
    case 'pismeno-poznavani':
      assert.equal(uloha.spravna, uloha.zadani);
      assert.ok(ABECEDA[jazyk].includes(uloha.spravna));
      break;
    case 'pismeno-zacatek-slova':
      assert.equal(PRIKLADY_PISMEN[jazyk][uloha.spravna], uloha.cil);
      assert.equal(prvniPismeno(uloha.cil!, jazyk), uloha.spravna);
      break;
    case 'slovo-prvni-pismeno':
      assert.ok(slovaJazyka(jazyk).includes(uloha.cil!));
      assert.equal(prvniPismeno(uloha.cil!, jazyk), uloha.spravna);
      break;
    case 'slabika-cteni': {
      assert.equal(uloha.spravna, uloha.zadani);
      const souhlaska = uloha.spravna.slice(0, -1);
      const samohlaska = uloha.spravna.slice(-1).toUpperCase();
      assert.ok(SOUHLASKY_SLABIKY[jazyk].includes(souhlaska), uloha.spravna);
      assert.ok(SAMOHLASKY_SLABIKY[jazyk].includes(samohlaska), uloha.spravna);
      break;
    }
    case 'slabika-skladani': {
      const [souhlaska, samohlaska] = uloha.cil!.split('+');
      assert.equal(uloha.spravna, souhlaska + samohlaska.toLowerCase());
      break;
    }
    case 'slovo-obrazek': {
      const slovo = SLOVA.find((s) => s.obrazek === uloha.cil);
      assert.ok(slovo, `obrazek ${uloha.cil} neni v datech slov`);
      assert.equal(slovo[jazyk], uloha.spravna);
      for (const d of distraktory) assert.notEqual(d, slovo[jazyk]);
      break;
    }
    case 'slovo-poslech':
      assert.equal(uloha.spravna, uloha.cil);
      assert.ok(slovaJazyka(jazyk).includes(uloha.spravna));
      break;
    case 'samohlaska-vyber':
      assert.ok(SAMOHLASKY[jazyk].includes(uloha.spravna));
      for (const d of distraktory) assert.ok(!SAMOHLASKY[jazyk].includes(d), d);
      break;
    case 'souhlaska-vyber':
      assert.ok(!SAMOHLASKY[jazyk].includes(uloha.spravna));
      for (const d of distraktory) assert.ok(SAMOHLASKY[jazyk].includes(d), d);
      break;
    case 'dlouha-samohlaska-vyber':
      assert.ok(DLOUHE_SAMOHLASKY[jazyk].includes(uloha.spravna));
      for (const d of distraktory) assert.ok(!DLOUHE_SAMOHLASKY[jazyk].includes(d), d);
      break;
    case 'slovni-druh': {
      assert.ok(SLOVNI_DRUHY[jazyk][uloha.spravna]?.includes(uloha.cil!),
        `${uloha.cil} neni v seznamu druhu ${uloha.spravna}`);
      for (const d of distraktory) {
        assert.ok(!SLOVNI_DRUHY[jazyk][d]?.includes(uloha.cil!),
          `${uloha.cil} je zaroven v seznamu druhu ${d}`);
      }
      break;
    }
    case 'vyjmenovane-tvar':
      assert.ok(vsechnaVyjmenovana(jazyk).includes(uloha.spravna),
        `${uloha.spravna} neni vyjmenovane slovo`);
      for (const d of distraktory) {
        assert.ok(!vsechnaVyjmenovana(jazyk).includes(d),
          `distraktor ${d} je take vyjmenovane slovo`);
      }
      break;
    case 'vyjmenovane-patri':
      assert.ok(vsechnaVyjmenovana(jazyk).includes(uloha.cil!));
      break;
    case 'vyjmenovane-nepatri':
      assert.ok(!vsechnaVyjmenovana(jazyk).includes(uloha.cil!));
      break;
    case 'tvrde-mekke-iy': {
      // Nezávislý seznam správných tvarů slov z úlohy.
      const spravnaSlova = jazyk === 'cs'
        ? ['dým', 'týden', 'nízký', 'historie', 'chyba', 'kytka', 'ryba', 'život',
          'šipka', 'číslo', 'říkat', 'cyklus', 'jiný', 'dívka', 'ticho']
        : ['dym', 'týždeň', 'história', 'chyba', 'kytica', 'život', 'šipka', 'číslo',
          'cyklus', 'široký', 'dívka', 'ticho', 'lyžica', 'gitara'];
      const slovo = uloha.cil!.replace('_', uloha.spravna);
      assert.ok(spravnaSlova.includes(slovo), `slovo ${slovo} neni spravny tvar`);
      for (const d of distraktory) {
        assert.ok(!spravnaSlova.includes(uloha.cil!.replace('_', d)),
          `distraktor dava take spravne slovo ${uloha.cil!.replace('_', d)}`);
      }
      break;
    }
    case 'prislovce-druh': {
      const druhPrislovce = jazyk === 'cs' ? 'příslovce' : 'príslovka';
      assert.ok(SLOVNI_DRUHY[jazyk][druhPrislovce].includes(uloha.cil!)
        || ['nahoře', 'dole', 'blízko', 'zítra', 'ráno', 'večer', 'brzy', 'dobře', 'špatně',
          'hore', 'zajtra', 'skoro', 'dobre', 'zle'].includes(uloha.cil!),
      `${uloha.cil} neni prislovce`);
      break;
    }
    case 'pojem-definice': {
      const pojem = pojmyTematu(uloha.temaId, jazyk).find((p) => p[0] === uloha.cil);
      assert.ok(pojem, `pojem ${uloha.cil} neni v tematu`);
      assert.equal(pojem[1], uloha.spravna);
      break;
    }
    case 'definice-pojem': {
      const pojem = pojmyTematu(uloha.temaId, jazyk).find((p) => p[0] === uloha.spravna);
      assert.ok(pojem, `pojem ${uloha.spravna} neni v tematu`);
      assert.equal(pojem[1], uloha.zadani);
      break;
    }
    case 'dopln-emoji': {
      assert.ok(uloha.zadani?.includes('___'));
      assert.equal(EMOJI_SLOV[jazyk][uloha.cilSlovo!], uloha.spravna,
        `emoji neodpovida slovu ${uloha.cilSlovo}`);
      const slovaDistraktoru = Object.entries(EMOJI_SLOV[jazyk])
        .filter(([, emoji]) => distraktory.includes(emoji)).map(([s]) => s);
      assert.equal(slovaDistraktoru.length, 2);
      assert.ok(!slovaDistraktoru.includes(uloha.cilSlovo!));
      break;
    }
    case 'dopln-slovo':
      assert.ok(uloha.zadani?.includes('___'));
      assert.equal(uloha.spravna, uloha.cilSlovo);
      break;
    default:
      // Kuratorovane ulohy a porozumeni textu: struktura vyse, obsah rucne
      // psany a oznaceny jako odborne neovereny (viz README).
      break;
  }
}

test('vsechny ulohy: struktura a nezavisle overena spravnost (CZ i SK)', () => {
  let pocet = 0;
  for (const jazyk of JAZYKY) {
    for (const tema of TEMATA) {
      const pool = poolTematu(tema.id, jazyk);
      const ids = pool.map((u) => u.id);
      assert.equal(new Set(ids).size, ids.length, `${tema.id} (${jazyk}): duplicitni id uloh`);
      for (const uloha of pool) {
        overStrukturu(uloha, jazyk);
        overSpravnost(uloha, jazyk);
        pocet++;
      }
    }
  }
  assert.ok(pocet > 3000, `celkem jen ${pocet} uloh`);
});

test('mise: zadne duplicity uloh pri simulaci mnoha seedu', () => {
  for (const jazyk of JAZYKY) {
    for (const tema of TEMATA) {
      for (let seed = 1; seed <= 25; seed++) {
        const mise = vytvorMisi(tema.id, jazyk, seed * 131 + tema.rocnik);
        assert.equal(mise.length, DELKA_MISE);
        const ids = mise.map((u) => u.id);
        assert.equal(new Set(ids).size, ids.length,
          `mise ${tema.id} seed ${seed} ma duplicitni ulohy`);
        for (const uloha of mise) overStrukturu(uloha, jazyk);
      }
    }
  }
});

test('uloha patri do sveho rocniku a tematu (zadne prosakovani)', () => {
  for (const jazyk of JAZYKY) {
    for (const tema of TEMATA) {
      for (const uloha of poolTematu(tema.id, jazyk)) {
        assert.equal(uloha.temaId, tema.id);
        assert.equal(uloha.rocnik, tema.rocnik);
      }
    }
  }
});

test('startovni svety: pismena, slabiky a slova podle obrazku existuji', () => {
  for (const id of ['start-pismena', 'start-slabiky', 'start-slova']) {
    assert.ok(temaPodleId(id), `chybi tema ${id}`);
    for (const jazyk of JAZYKY) {
      assert.ok(poolTematu(id, jazyk).length >= 50, `${id} (${jazyk}) ma maly pool`);
    }
  }
  // Obrazkove ulohy jen pro sceny, ktere slovu presne odpovidaji.
  const obrazkove = poolTematu('start-slova', 'cs').filter((u) => u.druh === 'slovo-obrazek');
  assert.equal(obrazkove.length, SLOVA.filter((s) => s.obrazek).length);
});
