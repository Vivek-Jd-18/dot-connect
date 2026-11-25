declare const require: any;

let memoryStore: Record<string, string> = {};
let nativeStorageDisabled = false;

export type StorageBackendType = 'async-storage' | 'local-storage' | 'memory';

function getAsyncStorage(): any {
  if (nativeStorageDisabled) {
    return null;
  }
  const gProcess = (globalThis as any).process;
  // If running in raw node test runner outside of React Native/Expo, bypass native module to avoid Flow parsing
  if (gProcess && gProcess.release?.name === 'node' && !gProcess.env?.EXPO_ROUTER_APP_ROOT) {
    return null;
  }
  try {
    const mod = require('@react-native-async-storage/async-storage');
    return mod?.default || mod;
  } catch {
    return null;
  }
}

/**
 * Resilient cross-platform key-value local storage.
 * Prioritizes native AsyncStorage (iOS / Android),
 * falls back to window.localStorage (Web),
 * and uses an in-memory store if persistent storage is inaccessible.
 */
export const LocalStorage = {
  /**
   * Reports the active underlying storage driver.
   */
  getBackendType(): StorageBackendType {
    const storage = getAsyncStorage();
    if (storage && typeof storage.getItem === 'function') {
      return 'async-storage';
    }
    if (typeof window !== 'undefined' && window.localStorage) {
      return 'local-storage';
    }
    return 'memory';
  },

  /**
   * Returns true if storage persists across application restarts.
   */
  isPersistent(): boolean {
    return this.getBackendType() !== 'memory';
  },

  async getItem(key: string): Promise<string | null> {
    const storage = getAsyncStorage();
    try {
      if (storage && typeof storage.getItem === 'function') {
        const val = await storage.getItem(key);
        if (val !== null && val !== undefined) return val;
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
      return memoryStore[key] ?? null;
    } catch {
      if (typeof window !== 'undefined' && window.localStorage) {
        try {
          return window.localStorage.getItem(key);
        } catch {
          // ignore
        }
      }
      return memoryStore[key] ?? null;
    }
  },

  async setItem(key: string, value: string): Promise<boolean> {
    memoryStore[key] = value;
    let written = true;

    const storage = getAsyncStorage();
    try {
      if (storage && typeof storage.setItem === 'function') {
        await storage.setItem(key, value);
      }
    } catch (err: any) {
      if (err?.message?.includes('Native module is null')) {
        nativeStorageDisabled = true;
      } else {
        console.warn(`[LocalStorage] AsyncStorage failed for key "${key}":`, err);
      }
    }

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {
      // ignore
    }

    return written;
  },

  async removeItem(key: string): Promise<boolean> {
    delete memoryStore[key];
    let removed = true;

    const storage = getAsyncStorage();
    try {
      if (storage && typeof storage.removeItem === 'function') {
        await storage.removeItem(key);
      }
    } catch (err) {
      console.warn(`[LocalStorage] AsyncStorage remove failed for key "${key}":`, err);
    }

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // ignore
    }

    return removed;
  },

  async clear(): Promise<void> {
    memoryStore = {};
    const storage = getAsyncStorage();
    try {
      if (storage && typeof storage.clear === 'function') {
        await storage.clear();
      }
    } catch {
      // ignore
    }

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.clear();
      }
    } catch {
      // ignore
    }
  },
};
