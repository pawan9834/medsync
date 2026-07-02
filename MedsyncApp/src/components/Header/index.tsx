import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const AppHeader = ({ title }: { title: string }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
  </View>
);

const styles = StyleSheet.create({
  header: { height: 60, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f8f8' },
  title: { fontSize: 18, fontWeight: 'bold' }
});
