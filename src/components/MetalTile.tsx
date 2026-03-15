import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MetalKey } from '../navigation/types';
import { useMetalPrice } from '../hooks/useMetalPrice';

type Props = {
  metalKey: MetalKey;
  onPress: (metalKey: MetalKey) => void;
};

const formatPrice = (value: number, currency: string) =>
  `${currency} ${value.toLocaleString('en-IN')}`;

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

export default function MetalTile({ metalKey, onPress }: Props) {
  const { data, loading, error, reload } = useMetalPrice(metalKey);

  if (loading) {
    return (
      <View style={[styles.card, styles.centered]}>
        <ActivityIndicator size="small" color="#0f172a" />
        <Text style={styles.loadingText}>Loading {metalKey}...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={[styles.card, styles.centered]}>
        <Text style={styles.errorTitle}>Fetch failed</Text>
        <Text style={styles.errorText}>{error ?? 'No data found.'}</Text>
        <Pressable style={styles.retryButton} onPress={reload}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable style={styles.card} onPress={() => onPress(metalKey)}>
      <View style={styles.row}>
        <View>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.meta}>{data.purity} • {data.unit}</Text>
        </View>
        <View style={[styles.dot, { backgroundColor: data.color }]} />
      </View>

      <Text style={styles.price}>{formatPrice(data.price, data.currency)}</Text>
      <Text style={styles.timestamp}>Updated: {formatTime(data.timestamp)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 3,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 130,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  meta: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
  },
  price: {
    marginTop: 18,
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  timestamp: {
    marginTop: 8,
    fontSize: 13,
    color: '#475569',
  },
  loadingText: {
    marginTop: 10,
    color: '#475569',
  },
  errorTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#b91c1c',
  },
  errorText: {
    marginTop: 8,
    color: '#7f1d1d',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: '#0f172a',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
});
