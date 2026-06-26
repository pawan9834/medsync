import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const PlaceholderScreen = ({ route }: any) => (
  <View style={styles.container}>
    <Text style={styles.title}>{route.name} Screen</Text>
    <Text style={styles.subtitle}>Coming soon!</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
});
