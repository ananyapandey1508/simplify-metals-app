import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import MetalTile from '../components/MetalTile';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Precious Metals Dashboard</Text>
        <Text style={styles.subtitle}>
          Live-style metal cards with independent loaders, errors, and navigation.
        </Text>
      </View>

      <MetalTile
        metalKey="gold"
        onPress={(metalKey) => navigation.navigate('MetalDetails', { metalKey })}
      />
      <MetalTile
        metalKey="silver"
        onPress={(metalKey) => navigation.navigate('MetalDetails', { metalKey })}
      />
      <MetalTile
        metalKey="platinum"
        onPress={(metalKey) => navigation.navigate('MetalDetails', { metalKey })}
      />
      <MetalTile
        metalKey="palladium"
        onPress={(metalKey) => navigation.navigate('MetalDetails', { metalKey })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 28,
  },
  hero: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 20,
  },
});
