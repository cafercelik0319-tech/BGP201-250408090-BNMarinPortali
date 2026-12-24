import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../hooks/useAuth';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { getBoatById } from '../services/catalog';
import { logoutUser } from '../services/authService';
import type { Boat } from '../types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ProfileScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { favoriteIds } = useFavorites();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const favoriteBoats = favoriteIds
    .map((id) => getBoatById(id))
    .filter((boat): boat is Boat => boat !== undefined);

  // Galeriden fotograf secer (bonus: galeri kullanimi ve hata/izin yonetimi).
  const pickPhoto = async () => {
    const response = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
    if (response.didCancel) {
      return;
    }
    if (response.errorCode) {
      const message =
        response.errorCode === 'permission'
          ? 'Galeriye erişim izni verilmedi. Telefon ayarlarından izin verebilirsiniz.'
          : 'Fotoğraf seçilemedi. Tekrar deneyin.';
      Alert.alert('Fotoğraf seçilemedi', message);
      return;
    }
    const uri = response.assets?.[0]?.uri;
    if (uri) {
      setPhotoUri(uri);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch {
      Alert.alert('Hata', 'Çıkış yapılamadı. Tekrar deneyin.');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, styles.photoPlaceholder]}>
            <Text style={styles.photoEmoji}>🚤</Text>
          </View>
        )}
        <Text style={styles.name}>{user?.displayName ?? 'Kaptan'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.photoButton}>
          <CustomButton title="Galeriden fotoğraf seç" variant="secondary" onPress={pickPhoto} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Favori tekneler ({favoriteBoats.length})</Text>
      {favoriteBoats.length === 0 ? (
        <Text style={styles.empty}>
          Henüz favori yok. Katalogda bir teknenin detayına girip yıldız düğmesine basın.
        </Text>
      ) : (
        favoriteBoats.map((boat) => (
          <Text
            key={boat.id}
            style={styles.favorite}
            onPress={() => navigation.navigate('BoatDetail', { boatId: boat.id })}>
            ★ {boat.brand} {boat.series} {boat.model}
          </Text>
        ))
      )}

      <View style={styles.logout}>
        <CustomButton title="Çıkış yap" variant="danger" onPress={handleLogout} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md },
  header: { alignItems: 'center', marginBottom: SPACING.lg },
  photo: { width: 96, height: 96, borderRadius: 48 },
  photoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  photoEmoji: { fontSize: 40 },
  name: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.text,
  },
  email: { fontSize: FONT_SIZES.body, color: COLORS.textMuted },
  photoButton: { marginTop: SPACING.md, alignSelf: 'stretch' },
  sectionTitle: {
    fontSize: FONT_SIZES.subtitle,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  empty: { fontSize: FONT_SIZES.body, color: COLORS.textMuted },
  favorite: {
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: RADIUS.md,
    overflow: 'hidden',
    fontSize: FONT_SIZES.body,
    color: COLORS.text,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logout: { marginTop: SPACING.lg },
});
