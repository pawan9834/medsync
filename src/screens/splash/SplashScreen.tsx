import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { styles } from './Splash.styles';

export const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>MedSyncAI</Text>
    </View>
  );
};
