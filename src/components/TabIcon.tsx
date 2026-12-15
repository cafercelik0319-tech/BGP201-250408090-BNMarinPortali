import React from 'react';
import { StyleSheet, Text } from 'react-native';

/** Sekme ikonu: ek kutuphane gerektirmeden emoji kullanir. */
export default function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={[styles.icon, focused ? null : styles.inactive]}>{emoji}</Text>;
}

const styles = StyleSheet.create({
  icon: { fontSize: 22 },
  inactive: { opacity: 0.55 },
});
