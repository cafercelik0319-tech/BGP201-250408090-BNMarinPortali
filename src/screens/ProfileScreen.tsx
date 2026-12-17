import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import { logoutUser } from '../services/authService';

// H12: Profil ilk surumu - kullanici bilgisi ve cikis. Favoriler ve fotograf H13'te eklenecek.
export default function ProfileScreen() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      Alert.alert('Hata', 'Çıkış yapılamadı. Tekrar deneyin.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🚤</Text>
      <Text style={styles.name}>{user?.displayName ?? 'Kaptan'}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <View style={styles.logout}>
        <CustomButton title="Çıkış yap" variant="danger" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  emoji: { fontSize: 56, marginTop: SPACING.lg },
  name: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
  },
  email: { fontSize: FONT_SIZES.body, color: COLORS.textMuted },
  logout: { marginTop: SPACING.xl, alignSelf: 'stretch' },
});
