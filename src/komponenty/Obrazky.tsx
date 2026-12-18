import React from 'react';
import { Image } from 'react-native';
import type { ObrazekId } from '../obsah/typy.ts';

// Sam ucitel a sceny z ekosystemu Sama (Matematika se Samem, Samovy minihry).
// Zadne emoji jako obsah; obrazky ke slovum jen tam, kde presne odpovidaji.
const SAM_UCITEL = require('../../assets/sam-ucitel.webp');
const SAM = require('../../assets/sam.webp');

const SCENY: Record<ObrazekId, number> = {
  jablka: require('../../assets/scena-jablka.webp'),
  obchod: require('../../assets/scena-obchod.webp'),
  kuchyne: require('../../assets/scena-kuchyne.webp'),
  dilna: require('../../assets/scena-dilna.webp'),
  vyprava: require('../../assets/scena-vyprava.webp'),
  dopis: require('../../assets/scena-dopis.webp'),
  pokoj: require('../../assets/scena-pokoj.webp'),
  snih: require('../../assets/scena-snih.webp'),
};

export function SamUcitel(props: { velikost: number }) {
  return (
    <Image source={SAM_UCITEL} accessibilityLabel="Sam učitel"
      style={{ width: props.velikost, height: props.velikost, borderRadius: props.velikost / 2 }} />
  );
}

export function Sam(props: { velikost: number }) {
  return (
    <Image source={SAM} accessibilityLabel="Sam"
      style={{ width: props.velikost, height: props.velikost, borderRadius: props.velikost / 2 }} />
  );
}

export function Scena(props: { obrazek: ObrazekId; popis: string }) {
  return (
    <Image source={SCENY[props.obrazek]} accessibilityLabel={props.popis}
      style={{ width: '100%', height: 220, borderRadius: 24 }} resizeMode="cover" />
  );
}
