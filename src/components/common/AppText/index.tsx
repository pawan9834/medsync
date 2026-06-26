import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';

export const AppText: React.FC<TextProps> = (props) => <Text style={[styles.text, props.style]} {...props} />;

const styles = StyleSheet.create({ text: { fontSize: 14, color: '#333' } });
