import React, { useState, useEffect, useMemo } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { getAdUnitId } from './adsConfig';
import { useAdMob } from './AdMobProvider';

declare const require: any;

interface GameBannerAdProps {
  style?: any;
}

export const GameBannerAd: React.FC<GameBannerAdProps> = ({ style }) => {
  const { canRequestAds, isInitialized } = useAdMob();
  const [adLoaded, setAdLoaded] = useState(false);
  const [adFailed, setAdFailed] = useState(false);

  const nativeModule = useMemo(() => {
    if (Platform.OS !== 'android' && Platform.OS !== 'ios') {
      return null;
    }
    try {
      return typeof require !== 'undefined' ? require('react-native-google-mobile-ads') : null;
    } catch {
      return null;
    }
  }, []);

  const adUnitId = useMemo(() => {
    return getAdUnitId('banner');
  }, []);

  useEffect(() => {
    // Reset status when dependencies change
    setAdFailed(false);
  }, [adUnitId, canRequestAds]);

  // If running on web, non-native, or if consent forbids ads, do not display
  if (Platform.OS !== 'android' && Platform.OS !== 'ios') {
    return null;
  }

  if (!nativeModule || !nativeModule.BannerAd || !nativeModule.BannerAdSize) {
    return null;
  }

  if (!canRequestAds && isInitialized) {
    return null;
  }

  // If ad failed to load, hide cleanly without leaving an empty box or shifting layout
  if (adFailed) {
    return null;
  }

  const { BannerAd, BannerAdSize } = nativeModule;

  return (
    <View style={[styles.container, style]}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: false,
        }}
        onAdLoaded={() => {
          setAdLoaded(true);
          setAdFailed(false);
        }}
        onAdFailedToLoad={(error: any) => {
          console.warn('[BannerAd] Failed to load banner:', error);
          setAdFailed(true);
          setAdLoaded(false);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    marginTop: 4,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
  },
});
