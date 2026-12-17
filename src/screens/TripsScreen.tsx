import React, { useCallback, useState } from 'react';
import { Alert, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../components/CustomButton';
import { EmptyState, ErrorState, LoadingView } from '../components/StateViews';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';
import { deleteTrip, getTrips } from '../services/trips';
import type { Trip } from '../types';
import { formatDate, formatDuration, formatLiters, formatTl } from '../utils/format';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Trips'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function TripsScreen({ navigation }: Props) {
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTrips = useCallback(
    async (isRefresh: boolean) => {
      if (!user) {
        return;
      }
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      try {
        setTrips(await getTrips(user.uid));
      } catch {
        setError('Seferler yüklenemedi. İnternet bağlantınızı kontrol edin.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [user],
  );

  // Ekran her odaklandiginda (duzenleme sonrasi dahil) liste yenilenir.
  useFocusEffect(
    useCallback(() => {
      loadTrips(false);
    }, [loadTrips]),
  );

  const confirmDelete = (trip: Trip) => {
    Alert.alert('Seferi sil', `"${trip.title}" kalıcı olarak silinsin mi?`, [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTrip(trip.id);
            setTrips((current) => current.filter((item) => item.id !== trip.id));
          } catch {
            Alert.alert('Hata', 'Sefer silinemedi. Tekrar deneyin.');
          }
        },
      },
    ]);
  };

  if (loading) {
    return <LoadingView message="Seferler yükleniyor..." />;
  }
  if (error) {
    return <ErrorState message={error} onRetry={() => loadTrips(false)} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={trips}
        keyExtractor={(trip) => trip.id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => loadTrips(true)} />
        }
        ListEmptyComponent={
          <EmptyState
            title="Henüz kayıtlı sefer yok"
            message="Yakıt sekmesinde bir hesaplama yapıp “Seferi kaydet” düğmesine basın."
          />
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.meta}>
              {formatDate(item.createdAt)} · {item.distanceNm} NM · {item.speedKnot} knot
            </Text>
            <Text style={styles.meta}>
              {formatDuration(item.durationMin)} · {formatLiters(item.liters)} ·{' '}
              <Text style={styles.cost}>{formatTl(item.cost)}</Text>
            </Text>
            {item.note ? <Text style={styles.note}>Not: {item.note}</Text> : null}
            <View style={styles.actions}>
              <View style={styles.actionItem}>
                <CustomButton
                  title="Düzenle"
                  variant="secondary"
                  onPress={() =>
                    navigation.navigate('TripEdit', {
                      tripId: item.id,
                      title: item.title,
                      note: item.note,
                    })
                  }
                />
              </View>
              <View style={styles.actionItem}>
                <CustomButton title="Sil" variant="danger" onPress={() => confirmDelete(item)} />
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SPACING.md, flexGrow: 1 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: { fontSize: FONT_SIZES.subtitle, fontWeight: '700', color: COLORS.text },
  meta: { marginTop: SPACING.xs, fontSize: FONT_SIZES.body, color: COLORS.textMuted },
  cost: { fontWeight: '700', color: COLORS.accent },
  note: { marginTop: SPACING.sm, fontSize: FONT_SIZES.body, color: COLORS.text },
  actions: { flexDirection: 'row', marginTop: SPACING.md },
  actionItem: { flex: 1, marginRight: SPACING.sm },
});
