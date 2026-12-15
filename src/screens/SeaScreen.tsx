import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ErrorState, LoadingView } from '../components/StateViews';
import { MARINAS } from '../constants/routes';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { fetchSeaConditions } from '../services/api';
import type { Marina, SeaConditions } from '../types';
import { degreesToCompass, describeSeaState, formatValue } from '../utils/sea';

export default function SeaScreen() {
  const [marina, setMarina] = useState<Marina>(MARINAS[0]);
  const [conditions, setConditions] = useState<SeaConditions | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Hizli bolge degisiminde eski istegin yeni sonucu ezmesini engeller.
  const requestId = useRef(0);

  const load = useCallback(async (target: Marina, isRefresh: boolean) => {
    requestId.current += 1;
    const currentId = requestId.current;
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const data = await fetchSeaConditions(target);
      if (currentId === requestId.current) {
        setConditions(data);
      }
    } catch (e) {
      if (currentId === requestId.current) {
        setConditions(null);
        setError(e instanceof Error ? e.message : 'Bilinmeyen bir hata oluştu.');
      }
    } finally {
      if (currentId === requestId.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    load(marina, false);
  }, [marina, load]);

  const seaState = describeSeaState(conditions ? conditions.waveHeightM : null);

  return (
    <View style={styles.container}>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}>
          {MARINAS.map((item) => (
            <Text
              key={item.id}
              onPress={() => setMarina(item)}
              style={[styles.chip, item.id === marina.id && styles.chipActive]}>
              {item.name}
            </Text>
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <LoadingView message="Deniz durumu getiriliyor..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load(marina, false)} />
      ) : conditions ? (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => load(marina, true)}
              tintColor={COLORS.accent}
            />
          }>
          <View style={[styles.banner, { backgroundColor: seaState.color }]}>
            <Text style={styles.bannerTitle}>{marina.name}</Text>
            <Text style={styles.bannerText}>{seaState.label}</Text>
          </View>

          <View style={styles.grid}>
            <Metric label="Dalga yüksekliği" value={formatValue(conditions.waveHeightM, 'm')} />
            <Metric label="Dalga periyodu" value={formatValue(conditions.wavePeriodS, 's')} />
            <Metric
              label="Dalga yönü"
              value={degreesToCompass(conditions.waveDirectionDeg)}
            />
            <Metric label="Rüzgâr" value={formatValue(conditions.windSpeedKnot, 'knot')} />
            <Metric label="Sıcaklık" value={formatValue(conditions.temperatureC, '°C')} />
          </View>

          <Text style={styles.source}>
            Kaynak: Open-Meteo Marine API. Yaklaşık deniz koordinatı kullanılır; seyir
            kararı için resmi meteoroloji bültenlerine bakın. Yenilemek için aşağı çekin.
          </Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  chips: { padding: SPACING.md },
  chip: {
    marginRight: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    fontSize: FONT_SIZES.body,
    color: COLORS.primary,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    color: COLORS.white,
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  content: { padding: SPACING.md },
  banner: { padding: SPACING.md, borderRadius: RADIUS.md, marginBottom: SPACING.md },
  bannerTitle: { fontSize: FONT_SIZES.title, fontWeight: '700', color: COLORS.white },
  bannerText: { marginTop: SPACING.xs, fontSize: FONT_SIZES.subtitle, color: COLORS.white },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  metric: {
    width: '48%',
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metricLabel: { fontSize: FONT_SIZES.small, color: COLORS.textMuted },
  metricValue: {
    marginTop: SPACING.xs,
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    color: COLORS.primary,
  },
  source: { marginTop: SPACING.md, fontSize: FONT_SIZES.small, color: COLORS.textMuted },
});
