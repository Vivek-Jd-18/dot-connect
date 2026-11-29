import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { AdMobContextValue, ConsentStatus } from './adsTypes';
import { adService } from '../services/adService';
import { rewardedAdManager } from './RewardedAdManager';

const AdMobContext = createContext<AdMobContextValue>({
  isInitialized: false,
  canRequestAds: false,
  consentStatus: 'UNKNOWN',
  requestConsentAndInit: async () => {},
});

export const AdMobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [canRequestAds, setCanRequestAds] = useState(false);
  const [consentStatus, setConsentStatus] = useState<ConsentStatus>('UNKNOWN');

  const requestConsentAndInit = useCallback(async () => {
    try {
      const result = await adService.initialize();
      setIsInitialized(result.initialized);
      setCanRequestAds(result.canRequestAds);
      setConsentStatus(result.consentStatus);

      if (result.canRequestAds) {
        rewardedAdManager.load();
      }
    } catch {
      setIsInitialized(true);
      setCanRequestAds(false);
      setConsentStatus('UNKNOWN');
    }
  }, []);

  useEffect(() => {
    requestConsentAndInit();
  }, [requestConsentAndInit]);

  const value = useMemo<AdMobContextValue>(
    () => ({
      isInitialized,
      canRequestAds,
      consentStatus,
      requestConsentAndInit,
    }),
    [isInitialized, canRequestAds, consentStatus, requestConsentAndInit]
  );

  return <AdMobContext.Provider value={value}>{children}</AdMobContext.Provider>;
};

export function useAdMob(): AdMobContextValue {
  return useContext(AdMobContext);
}
