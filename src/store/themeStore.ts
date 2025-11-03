import create from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => Promise<void>;
  setTheme: (theme: Theme) => Promise<void>;
  loadTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'light',
  toggleTheme: async () => {
    const newTheme: Theme = get().theme === 'light' ? 'dark' : 'light';
    set({ theme: newTheme });
    await AsyncStorage.setItem('@theme', newTheme);
  },
  setTheme: async (theme: Theme) => {
    set({ theme });
    await AsyncStorage.setItem('@theme', theme);
  },
  loadTheme: async () => {
    const savedTheme = await AsyncStorage.getItem('@theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      set({ theme: savedTheme });
    }
  },
}));