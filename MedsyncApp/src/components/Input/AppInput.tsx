import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { styles } from './AppInput.styles';

interface Props extends TextInputProps {}

export const AppInput: React.FC<Props> = (props) => (
  <View style={styles.container}>
    <TextInput style={styles.input} {...props} />
  </View>
);
