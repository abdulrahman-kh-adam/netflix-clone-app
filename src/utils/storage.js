import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = { FAVORITES: '@netflix_favorites_v1' };

export const getItem = async (key) => {
  try {
    const v = await AsyncStorage.getItem(key);
    return v ? JSON.parse(v) : null;
  } catch { return null; }
};

export const setItem = async (key, value) => {
  try { await AsyncStorage.setItem(key, JSON.stringify(value)); } catch {}
};
