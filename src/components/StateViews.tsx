import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import CustomButton from './CustomButton';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';

/** Yukleniyor durumu. */
export function LoadingView({ message = 'Yükleniyor...' }: { message?: string }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={COLORS.accent} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

/** Bos liste durumu. */
export function EmptyState({ title, message }: { title: string; message?: string }) {
  return (
    <View style={styles.center}>
      <Text style={styles.emoji}>⚓</Text>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

/** Hata durumu; istenirse "Tekrar dene" dugmesi gosterir. */
export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <View style={styles.center}>
      <Text style={styles.emoji}>⚠️</Text>
      <Text style={styles.title}>Bir sorun oluştu</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <View style={styles.retry}>
          <CustomButton title="Tekrar dene" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  emoji: { fontSize: 40, marginBottom: SPACING.sm },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
  },
  message: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.body,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  retry: { marginTop: SPACING.md, alignSelf: 'stretch' },
});
