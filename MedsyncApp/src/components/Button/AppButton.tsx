import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './AppButton.styles';

interface Props {
  title: string;
  onPress: () => void;
}

export const AppButton: React.FC<Props> = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);
