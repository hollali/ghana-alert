import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * AsyncStorage wrapper that never throws.
 *
 * During web SSR there is no `window`, so the web AsyncStorage
 * implementation throws synchronously; unhandled, that crashes
 * server rendering and can break store hydration on native too.
 * Storage failures should degrade to no persistence, not a crash.
 */
export const safeStorage = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(name, value);
    } catch {
      // Persistence is best-effort; ignore failures.
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(name);
    } catch {
      // Persistence is best-effort; ignore failures.
    }
  },
};
