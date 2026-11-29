import { getAdUnitId } from './adsConfig';
import { AdRewardType, RewardedAdState, RewardedCallbacks } from './adsTypes';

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

export interface RewardedMockAdapter {
  isAvailable?: boolean;
  shouldEarnReward?: boolean;
  simulateError?: boolean;
}

export class RewardedAdManager {
  private static instance: RewardedAdManager;

  private state: RewardedAdState = 'IDLE';
  private currentRewardType: AdRewardType | null = null;
  private rewardedAd: any = null;
  private unsubscribeListeners: Array<() => void> = [];
  private listeners: Set<(state: RewardedAdState) => void> = new Set();
  private mockAdapter: RewardedMockAdapter | null = null;
  private isProcessingShow = false;

  public static getInstance(): RewardedAdManager {
    if (!RewardedAdManager.instance) {
      RewardedAdManager.instance = new RewardedAdManager();
    }
    return RewardedAdManager.instance;
  }

  private setState(newState: RewardedAdState) {
    this.state = newState;
    this.listeners.forEach((fn) => fn(newState));
  }

  public getState(): RewardedAdState {
    return this.state;
  }

  public subscribe(listener: (state: RewardedAdState) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private getNativeModule() {
    if (this.mockAdapter) return null;
    const os = getPlatformOS();
    if (os !== 'ios' && os !== 'android') return null;

    const gProcess = (globalThis as any).process;
    if (gProcess && gProcess.release?.name === 'node' && !gProcess.env?.EXPO_ROUTER_APP_ROOT) {
      return null;
    }

    try {
      return (globalThis as any).require ? (globalThis as any).require('react-native-google-mobile-ads') : null;
    } catch {
      return null;
    }
  }

  private cleanupListeners() {
    this.unsubscribeListeners.forEach((unsub) => {
      try {
        unsub();
      } catch {
        // ignore cleanup error
      }
    });
    this.unsubscribeListeners = [];
  }

  public isReady(): boolean {
    return this.state === 'READY';
  }

  public isLoading(): boolean {
    return this.state === 'LOADING';
  }

  /**
   * Preloads a rewarded advertisement in the background.
   */
  public load(): void {
    if (this.state === 'LOADING' || this.state === 'READY' || this.state === 'SHOWING') {
      return;
    }

    if (this.mockAdapter) {
      this.setState('LOADING');
      if (this.mockAdapter.simulateError) {
        this.setState('ERROR');
      } else if (this.mockAdapter.isAvailable === false) {
        this.setState('ERROR');
      } else {
        this.setState('READY');
      }
      return;
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) {
      this.setState('ERROR');
      return;
    }

    try {
      const { RewardedAd, RewardedAdEventType, AdEventType } = nativeAds;
      const adUnitId = getAdUnitId('rewarded');

      this.cleanupListeners();
      this.setState('LOADING');

      const rewarded = RewardedAd.createForAdRequest(adUnitId, {
        requestNonPersonalizedAdsOnly: false,
      });

      const unsubLoaded = rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
        this.setState('READY');
      });

      const unsubError = rewarded.addAdEventListener(AdEventType.ERROR, () => {
        this.setState('ERROR');
      });

      this.unsubscribeListeners = [unsubLoaded, unsubError];
      this.rewardedAd = rewarded;
      rewarded.load();
    } catch {
      this.setState('ERROR');
    }
  }

  /**
   * Shows the rewarded ad for a specific reward type.
   * Enforces:
   * 1. Cannot trigger multiple shows simultaneously (rapid tap protection).
   * 2. Reward granted ONLY through earned-reward callback.
   * 3. Reward types (EXTRA_LIVES vs PUZZLE_HINT) strictly isolated.
   */
  public async show(rewardType: AdRewardType, callbacks: RewardedCallbacks): Promise<void> {
    const { onRewardEarned, onAdClosed, onError } = callbacks;

    if (this.isProcessingShow) {
      return;
    }

    this.isProcessingShow = true;
    this.currentRewardType = rewardType;

    // Handle mock environment (unit tests / development simulators)
    if (this.mockAdapter) {
      if (this.mockAdapter.simulateError || this.mockAdapter.isAvailable === false) {
        this.setState('ERROR');
        this.isProcessingShow = false;
        onError?.('Reward advertisement is currently unavailable. Please try again later.');
        return;
      }

      this.setState('SHOWING');
      if (this.mockAdapter.shouldEarnReward ?? true) {
        this.setState('REWARDED');
        onRewardEarned(rewardType);
      }
      this.setState('CLOSED');
      onAdClosed?.();
      this.isProcessingShow = false;
      this.currentRewardType = null;
      // Preload next ad
      this.load();
      return;
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) {
      this.setState('ERROR');
      this.isProcessingShow = false;
      onError?.('Advertisements are not supported on this platform.');
      return;
    }

    if (!this.rewardedAd || this.state !== 'READY') {
      this.isProcessingShow = false;
      this.load();
      onError?.('Advertisement is still loading. Please check your connection and try again.');
      return;
    }

    try {
      const { RewardedAdEventType, AdEventType } = nativeAds;
      let hasEarnedReward = false;
      const targetReward = this.currentRewardType;

      const unsubReward = this.rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        () => {
          if (!hasEarnedReward && targetReward) {
            hasEarnedReward = true;
            this.setState('REWARDED');
            onRewardEarned(targetReward);
          }
        }
      );

      const unsubClose = this.rewardedAd.addAdEventListener(AdEventType.CLOSED, () => {
        unsubReward?.();
        unsubClose?.();
        this.cleanupListeners();
        this.setState('CLOSED');
        this.isProcessingShow = false;
        this.currentRewardType = null;
        this.rewardedAd = null;
        onAdClosed?.();
        // Automatically preload the next ad
        this.load();
      });

      this.unsubscribeListeners.push(unsubReward, unsubClose);
      this.setState('SHOWING');
      await this.rewardedAd.show();
    } catch {
      this.cleanupListeners();
      this.setState('ERROR');
      this.isProcessingShow = false;
      this.currentRewardType = null;
      this.rewardedAd = null;
      onError?.('Failed to display advertisement. Please try again.');
      this.load();
    }
  }

  public setMockAdapter(adapter: RewardedMockAdapter | null) {
    this.mockAdapter = adapter;
    if (adapter) {
      if (adapter.simulateError || adapter.isAvailable === false) {
        this.setState('ERROR');
      } else {
        this.setState('READY');
      }
    } else {
      this.setState('IDLE');
    }
  }

  public reset(): void {
    this.cleanupListeners();
    this.state = 'IDLE';
    this.currentRewardType = null;
    this.rewardedAd = null;
    this.mockAdapter = null;
    this.isProcessingShow = false;
  }
}

export const rewardedAdManager = RewardedAdManager.getInstance();
