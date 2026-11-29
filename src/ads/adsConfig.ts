declare const require: any;

function getPlatformOS(): string {
  const gProcess = (globalThis as any).process;
  if (gProcess && gProcess.release?.name === 'node' && !gProcess.env?.EXPO_ROUTER_APP_ROOT) {
    return 'node';
  }
  try {
    const rn = typeof require !== 'undefined' ? require('react-native') : null;
    return rn?.Platform?.OS || 'web';
  } catch {
    return 'web';
  }
}

/**
 * AdMob Configuration for DotConnect.
 *
 * Official Google AdMob sample test unit IDs and production placeholders.
 * Google documentation: https://developers.google.com/admob/android/test-ads
 */
export const ADS_CONFIG = {
  // Test Mode toggle. Must remain true during development and testing.
  isTestMode: true,

  // Google Official Test Ad Unit IDs
  test: {
    banner: {
      android: 'ca-app-pub-3940256099942544/6300978111',
      ios: 'ca-app-pub-3940256099942544/2934735716',
    },
    interstitial: {
      android: 'ca-app-pub-3940256099942544/1033173712',
      ios: 'ca-app-pub-3940256099942544/4411468910',
    },
    rewarded: {
      android: 'ca-app-pub-3940256099942544/5224354917',
      ios: 'ca-app-pub-3940256099942544/1712485313',
    },
  },

  // Production Ad Unit IDs
  // In production, these are supplied via environment variables
  // (e.g. EXPO_PUBLIC_ADMOB_BANNER_ANDROID, EXPO_PUBLIC_ADMOB_REWARDED_ANDROID, etc.)
  production: {
    banner: {
      android: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_BANNER_ANDROID || '',
      ios: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_BANNER_IOS || '',
    },
    interstitial: {
      android: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_INTERSTITIAL_ANDROID || '',
      ios: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_INTERSTITIAL_IOS || '',
    },
    rewarded: {
      android: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_REWARDED_ANDROID || '',
      ios: (globalThis as any).process?.env?.EXPO_PUBLIC_ADMOB_REWARDED_IOS || '',
    },
  },

  // Pacing and Frequency Caps
  frequency: {
    // Show interstitial at natural break after every N completed levels
    interstitialLevelInterval: 3,
    // Minimum seconds between consecutive interstitials to avoid spamming
    minSecondsBetweenInterstitials: 60,
    // Minimum levels that must be completed in the session before the first interstitial
    minSessionLevelsBeforeFirstAd: 1,
  },
};

/**
 * Helper to get the active ad unit ID for the current platform and ad type.
 * Enforces test IDs in development mode or whenever isTestMode is enabled.
 */
export function getAdUnitId(type: 'banner' | 'interstitial' | 'rewarded'): string {
  const isAndroid = getPlatformOS() === 'android';
  const isDev = typeof (globalThis as any).__DEV__ !== 'undefined' ? (globalThis as any).__DEV__ : true;

  // Strict development guard: Never serve production IDs while isTestMode or __DEV__ is true
  if (ADS_CONFIG.isTestMode || isDev) {
    return isAndroid
      ? ADS_CONFIG.test[type].android
      : ADS_CONFIG.test[type].ios;
  }

  const prodId = isAndroid
    ? ADS_CONFIG.production[type].android
    : ADS_CONFIG.production[type].ios;

  // Fallback to test ID if production ID is not configured
  if (!prodId) {
    return isAndroid
      ? ADS_CONFIG.test[type].android
      : ADS_CONFIG.test[type].ios;
  }

  return prodId;
}
