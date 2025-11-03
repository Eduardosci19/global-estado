import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

type RootStackParamList = {
  Home: undefined;
  Second: undefined;
};

const HomeScreen = () => {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={[styles.container, { backgroundColor: theme === 'light' ? '#fff' : '#222' }]}>
      <Text style={[styles.text, { color: theme === 'light' ? '#000' : '#fff' }]}>
        Tela Home
      </Text>
      <Button title="Alternar Tema" onPress={toggleTheme} />
      <Button title="Ir para Segunda Tela" onPress={() => navigation.navigate('Second')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, marginBottom: 20 },
});

export default HomeScreen;