import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { FONT_SIZES } from '../constants/theme';

export default function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return <Text style={[styles.icon, focused ? null : styles.inactive]}>{emoji}</Text>;
}

const styles = StyleSheet.create({
  icon: { fontSize: FONT_SIZES.icon },
  inactive: { opacity: 0.55 },
});
