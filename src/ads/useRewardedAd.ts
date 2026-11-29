import { useState, useEffect, useCallback, useRef } from 'react';
import { rewardedAdManager } from './RewardedAdManager';
import { AdRewardType, RewardedAdState, RewardedCallbacks } from './adsTypes';

export function useRewardedAd() {
  const [adState, setAdState] = useState<RewardedAdState>(() => rewardedAdManager.getState());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isRequestingRef = useRef(false);

  useEffect(() => {
    const unsub = rewardedAdManager.subscribe((state) => {
      setAdState(state);
      if (state === 'ERROR') {
        // preserve error message or reset
      } else if (state === 'READY' || state === 'REWARDED') {
        setErrorMessage(null);
      }
    });

    // Proactively initiate preload if idle
    if (rewardedAdManager.getState() === 'IDLE') {
      rewardedAdManager.load();
    }

    return unsub;
  }, []);

  const load = useCallback(() => {
    setErrorMessage(null);
    rewardedAdManager.load();
  }, []);

  const showRewarded = useCallback(
    async (rewardType: AdRewardType, callbacks: RewardedCallbacks) => {
      if (isRequestingRef.current) {
        return;
      }
      isRequestingRef.current = true;
      setErrorMessage(null);

      await rewardedAdManager.show(rewardType, {
        onRewardEarned: (type) => {
          callbacks.onRewardEarned(type);
        },
        onAdClosed: () => {
          isRequestingRef.current = false;
          callbacks.onAdClosed?.();
        },
        onError: (err) => {
          isRequestingRef.current = false;
          setErrorMessage(err);
          callbacks.onError?.(err);
        },
      });
    },
    []
  );

  return {
    state: adState,
    isReady: adState === 'READY',
    isLoading: adState === 'LOADING',
    errorMessage,
    load,
    showRewarded,
  };
}
