import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeStore } from '../store/themeStore';

const SecondScreen = () => {
  const theme = useThemeStore((s) => s.theme);

  return (
    <View style={[styles.container, { backgroundColor: theme === 'light' ? '#fff' : '#222' }]}>
      <Text style={[styles.text, { color: theme === 'light' ? '#000' : '#fff' }]}>
        Tema Atual: {theme.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24 },
});

export default SecondScreen;