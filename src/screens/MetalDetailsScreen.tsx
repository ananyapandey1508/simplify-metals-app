import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useMetalPrice } from '../hooks/useMetalPrice';

type Props = NativeStackScreenProps<RootStackParamList, 'MetalDetails'>;

const formatMoney = (value: number, currency: string) =>
  `${currency} ${value.toLocaleString('en-IN')}`;

export default function MetalDetailsScreen({ route }: Props) {
  const { metalKey } = route.params;
  const { data, loading, error, reload, refreshing, refresh } = useMetalPrice(metalKey);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0f172a" />
        <Text style={styles.infoText}>Loading {metalKey} details...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Could not load details</Text>
        <Text style={styles.errorText}>{error ?? 'No details available.'}</Text>
        <Pressable style={styles.primaryButton} onPress={reload}>
          <Text style={styles.primaryButtonText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  const date = new Date(data.timestamp);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.banner, { backgroundColor: data.color }]}>
        <Text style={styles.bannerTitle}>{data.name}</Text>
        <Text style={styles.bannerPrice}>{formatMoney(data.price, data.currency)}</Text>
        <Text style={styles.bannerMeta}>{data.purity} • {data.unit}</Text>
      </View>

      <View style={styles.section}>
        <DetailRow label="Previous Close" value={formatMoney(data.previousClose, data.currency)} />
        <DetailRow label="Previous Open" value={formatMoney(data.previousOpen, data.currency)} />
        <DetailRow label="Today's Date" value={date.toLocaleDateString('en-IN')} />
        <DetailRow label="Today's Time" value={date.toLocaleTimeString('en-IN')} />
        <DetailRow label="Timestamp" value={date.toLocaleString('en-IN')} />
      </View>

      <Pressable style={styles.primaryButton} onPress={refresh}>
        <Text style={styles.primaryButtonText}>
          {refreshing ? 'Refreshing...' : 'Refresh Price'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 30,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  infoText: {
    marginTop: 10,
    color: '#475569',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#b91c1c',
  },
  errorText: {
    marginTop: 8,
    color: '#7f1d1d',
    textAlign: 'center',
  },
  banner: {
    borderRadius: 20,
    padding: 22,
    marginBottom: 18,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  bannerPrice: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },
  bannerMeta: {
    color: '#eef2ff',
    marginTop: 8,
    fontSize: 14,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  rowLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 4,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  primaryButton: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
