import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { ROZMERY, type Tokeny } from '../design/tokeny.ts';

// Klidna ciselna klavesnice pro rodicovsky PIN.
export function PinKlavesnice(props: {
  tokeny: Tokeny;
  hodnota: string;
  onZmena: (hodnota: string) => void;
}) {
  const tlacitko = (popisek: string, akce: () => void) => (
    <Pressable key={popisek} accessibilityRole="button" accessibilityLabel={popisek}
      onPress={akce}
      style={{
        width: 72, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
        backgroundColor: props.tokeny.povrch, borderWidth: 1, borderColor: props.tokeny.okraj,
      }}>
      <Text style={{ fontSize: 22, fontWeight: '700', color: props.tokeny.text }}>{popisek}</Text>
    </Pressable>
  );
  const radky = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']];
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <Text style={{ fontSize: 28, letterSpacing: 8, color: props.tokeny.text }}>
        {'●'.repeat(props.hodnota.length) + '○'.repeat(Math.max(0, 4 - props.hodnota.length))}
      </Text>
      {radky.map((radek) => (
        <View key={radek.join('')} style={{ flexDirection: 'row', gap: 10 }}>
          {radek.map((c) => tlacitko(c, () => {
            if (props.hodnota.length < 4) props.onZmena(props.hodnota + c);
          }))}
        </View>
      ))}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {tlacitko('C', () => props.onZmena(''))}
        {tlacitko('0', () => {
          if (props.hodnota.length < 4) props.onZmena(props.hodnota + '0');
        })}
        {tlacitko('⌫', () => props.onZmena(props.hodnota.slice(0, -1)))}
      </View>
      <Text style={{ fontSize: ROZMERY.textVedlejsi, color: props.tokeny.textZtlumeny }}>
        {props.hodnota.length}/4
      </Text>
    </View>
  );
}
