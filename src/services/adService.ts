import { ADS_CONFIG, getAdUnitId } from '../constants/adsConfig';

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

export interface AdMockAdapter {
  isAvailable?: boolean;
  shouldEarnReward?: boolean;
  simulateError?: boolean;
  consentStatus?: 'OBTAINED' | 'REQUIRED' | 'NOT_REQUIRED' | 'UNKNOWN';
  canRequestAds?: boolean;
}

export type ConsentStatus = 'OBTAINED' | 'REQUIRED' | 'NOT_REQUIRED' | 'UNKNOWN' | 'NOT_APPLICABLE';

class AdService {
  private isInitialized = false;
  private canRequestAds = false;
  private completedLevelsSinceLastAd = 0;
  private totalCompletedLevelsInSession = 0;
  private lastInterstitialShowTime = 0;

  // Interstitial state
  private interstitialAd: any = null;
  private isInterstitialLoaded = false;
  private isInterstitialLoading = false;
  private interstitialUnsubscribeListeners: Array<() => void> = [];

  // Rewarded state
  private rewardedAd: any = null;
  private isRewardedLoaded = false;
  private isRewardedLoading = false;
  private rewardedUnsubscribeListeners: Array<() => void> = [];

  // Testing mock adapter
  private mockAdapter: AdMockAdapter | null = null;

  /**
   * Safe getter for native MobileAds SDK modules.
   * Returns null on web, pure Node test runners, or non-native platforms.
   */
  private getNativeModule() {
    if (this.mockAdapter) {
      return null;
    }
    const os = getPlatformOS();
    if (os !== 'ios' && os !== 'android') {
      return null;
    }
    const gProcess = (globalThis as any).process;
    if (
      gProcess &&
      gProcess.release?.name === 'node' &&
      !gProcess.env?.EXPO_ROUTER_APP_ROOT
    ) {
      return null;
    }

    try {
      // Dynamic require ensures no build-time crash on unsupported platforms
      return (globalThis as any).require ? (globalThis as any).require('react-native-google-mobile-ads') : null;
    } catch {
      return null;
    }
  }

  /**
   * Initializes the Google Mobile Ads SDK and requests user consent (UMP).
   * Ensures consent is collected and canRequestAds is verified before any ad request.
   */
  async initialize(): Promise<{ initialized: boolean; consentStatus: ConsentStatus; canRequestAds: boolean }> {
    if (this.mockAdapter) {
      this.isInitialized = true;
      this.canRequestAds = this.mockAdapter.canRequestAds ?? (this.mockAdapter.consentStatus !== 'REQUIRED');
      return {
        initialized: true,
        consentStatus: (this.mockAdapter.consentStatus as ConsentStatus) || 'OBTAINED',
        canRequestAds: this.canRequestAds,
      };
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) {
      this.isInitialized = true;
      this.canRequestAds = false;
      return { initialized: true, consentStatus: 'NOT_APPLICABLE', canRequestAds: false };
    }

    try {
      // 1. User Messaging Platform (UMP) Consent Flow
      let consentStatus: ConsentStatus = 'UNKNOWN';
      let canRequest = false;

      try {
        const { AdsConsent, AdsConsentStatus } = nativeAds;
        if (AdsConsent) {
          let consentInfo = await AdsConsent.requestInfoUpdate();
          if (
            consentInfo &&
            consentInfo.status === AdsConsentStatus?.REQUIRED &&
            consentInfo.isConsentFormAvailable
          ) {
            consentInfo = await AdsConsent.loadAndShowConsentFormIfRequired();
          }

          canRequest = !!consentInfo?.canRequestAds;
          if (consentInfo?.status === AdsConsentStatus?.OBTAINED) {
            consentStatus = 'OBTAINED';
          } else if (consentInfo?.status === AdsConsentStatus?.NOT_REQUIRED) {
            consentStatus = 'NOT_REQUIRED';
          } else if (consentInfo?.status === AdsConsentStatus?.REQUIRED) {
            consentStatus = 'REQUIRED';
          }
        }
      } catch {
        // Privacy and consent errors should never crash the game; proceed safely
        consentStatus = 'UNKNOWN';
        canRequest = false;
      }

      this.canRequestAds = canRequest;

      // 2. Initialize MobileAds SDK ONLY after UMP consent update
      const mobileAds = nativeAds.default || nativeAds.MobileAds;
      if (typeof mobileAds === 'function') {
        await mobileAds().initialize();
      }

      this.isInitialized = true;

      // 3. Preload initial ads only if user consent explicitly permits requesting ads
      if (this.canRequestAds) {
        this.loadInterstitial();
        this.loadRewarded();
      }

      return { initialized: true, consentStatus, canRequestAds: this.canRequestAds };
    } catch {
      this.isInitialized = false;
      this.canRequestAds = false;
      return { initialized: false, consentStatus: 'UNKNOWN', canRequestAds: false };
    }
  }

  /**
   * Returns whether ads are currently permitted to be requested under user consent.
   */
  getCanRequestAds(): boolean {
    return this.canRequestAds;
  }

  /**
   * Increments session completed level counters for pacing interstitial display.
   */
  recordLevelCompleted() {
    this.completedLevelsSinceLastAd += 1;
    this.totalCompletedLevelsInSession += 1;

    // Proactively preload next interstitial if not ready
    if (!this.isInterstitialLoaded && !this.isInterstitialLoading) {
      this.loadInterstitial();
    }
  }

  /**
   * Checks whether an interstitial ad should be displayed based on frequency rules.
   */
  isEligibleForInterstitial(): boolean {
    const { interstitialLevelInterval, minSecondsBetweenInterstitials, minSessionLevelsBeforeFirstAd } =
      ADS_CONFIG.frequency;

    // Condition 1: Must have played minimum session levels before first ad
    if (this.totalCompletedLevelsInSession < minSessionLevelsBeforeFirstAd) {
      return false;
    }

    // Condition 2: Must meet level interval threshold (e.g. every 3 levels)
    if (this.completedLevelsSinceLastAd < interstitialLevelInterval) {
      return false;
    }

    // Condition 3: Must satisfy time cooldown threshold
    const elapsedSeconds = (Date.now() - this.lastInterstitialShowTime) / 1000;
    if (this.lastInterstitialShowTime > 0 && elapsedSeconds < minSecondsBetweenInterstitials) {
      return false;
    }

    return true;
  }

  /**
   * Preloads an Interstitial Ad in background.
   */
  loadInterstitial() {
    if (!this.canRequestAds || this.isInterstitialLoading || this.isInterstitialLoaded) {
      return;
    }

    if (this.mockAdapter) {
      if (this.mockAdapter.simulateError) {
        this.isInterstitialLoaded = false;
      } else {
        this.isInterstitialLoaded = this.mockAdapter.isAvailable ?? true;
      }
      return;
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) return;

    try {
      const { InterstitialAd, AdEventType } = nativeAds;
      const adUnitId = getAdUnitId('interstitial');

      this.cleanupInterstitialListeners();
      this.isInterstitialLoading = true;

      const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
        requestNonPersonalizedAdsOnly: false,
      });

      const unsubLoaded = interstitial.addAdEventListener(AdEventType.LOADED, () => {
        this.isInterstitialLoaded = true;
        this.isInterstitialLoading = false;
      });

      const unsubError = interstitial.addAdEventListener(AdEventType.ERROR, () => {
        this.isInterstitialLoaded = false;
        this.isInterstitialLoading = false;
      });

      const unsubClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
        this.isInterstitialLoaded = false;
        this.loadInterstitial();
      });

      this.interstitialUnsubscribeListeners = [unsubLoaded, unsubError, unsubClosed];
      this.interstitialAd = interstitial;
      interstitial.load();
    } catch {
      this.isInterstitialLoaded = false;
      this.isInterstitialLoading = false;
    }
  }

  /**
   * Displays an interstitial ad if eligible at natural breaks (e.g. level completion).
   * Returns a promise resolving to true if an ad was shown, false otherwise.
   */
  async showInterstitialIfEligible(onDismiss?: () => void): Promise<boolean> {
    if (!this.isEligibleForInterstitial()) {
      onDismiss?.();
      return false;
    }

    // Reset counters upon meeting eligibility
    this.completedLevelsSinceLastAd = 0;
    this.lastInterstitialShowTime = Date.now();

    if (this.mockAdapter) {
      if (this.mockAdapter.isAvailable !== false && !this.mockAdapter.simulateError) {
        onDismiss?.();
        return true;
      }
      onDismiss?.();
      return false;
    }

    if (!this.interstitialAd || !this.isInterstitialLoaded) {
      // Ad not ready or offline - continue gameplay without blocking
      this.loadInterstitial();
      onDismiss?.();
      return false;
    }

    try {
      const nativeAds = this.getNativeModule();
      const AdEventType = nativeAds?.AdEventType;

      return new Promise<boolean>((resolve) => {
        let resolved = false;

        const cleanupAndResolve = (shown: boolean) => {
          if (!resolved) {
            resolved = true;
            onDismiss?.();
            resolve(shown);
          }
        };

        if (AdEventType) {
          const unsubClose = this.interstitialAd.addAdEventListener(AdEventType.CLOSED, () => {
            unsubClose?.();
            cleanupAndResolve(true);
          });
        }

        this.interstitialAd
          .show()
          .then(() => {
            this.isInterstitialLoaded = false;
          })
          .catch(() => {
            this.isInterstitialLoaded = false;
            cleanupAndResolve(false);
          });
      });
    } catch {
      this.isInterstitialLoaded = false;
      onDismiss?.();
      return false;
    }
  }

  /**
   * Preloads a Rewarded Ad in background for hints.
   */
  loadRewarded() {
    if (!this.canRequestAds || this.isRewardedLoading || this.isRewardedLoaded) {
      return;
    }

    if (this.mockAdapter) {
      if (this.mockAdapter.simulateError) {
        this.isRewardedLoaded = false;
      } else {
        this.isRewardedLoaded = this.mockAdapter.isAvailable ?? true;
      }
      return;
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) return;

    try {
      const { RewardedAd, RewardedAdEventType, AdEventType } = nativeAds;
      const adUnitId = getAdUnitId('rewarded');

      this.cleanupRewardedListeners();
      this.isRewardedLoading = true;

      const rewarded = RewardedAd.createForAdRequest(adUnitId, {
        requestNonPersonalizedAdsOnly: false,
      });

      const unsubLoaded = rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
        this.isRewardedLoaded = true;
        this.isRewardedLoading = false;
      });

      const unsubError = rewarded.addAdEventListener(AdEventType.ERROR, () => {
        this.isRewardedLoaded = false;
        this.isRewardedLoading = false;
      });

      const unsubClosed = rewarded.addAdEventListener(AdEventType.CLOSED, () => {
        this.isRewardedLoaded = false;
        this.loadRewarded();
      });

      this.rewardedUnsubscribeListeners = [unsubLoaded, unsubError, unsubClosed];
      this.rewardedAd = rewarded;
      rewarded.load();
    } catch {
      this.isRewardedLoaded = false;
      this.isRewardedLoading = false;
    }
  }

  /**
   * Displays a rewarded ad for obtaining a level hint.
   * Guarantees `onRewardEarned` is invoked only when user fully completes the ad,
   * with strict duplicate prevention and safe offline fallback.
   */
  async showRewardedForHint(callbacks: {
    onRewardEarned: () => void;
    onAdClosed?: () => void;
    onError?: (message: string) => void;
  }): Promise<void> {
    const { onRewardEarned, onAdClosed, onError } = callbacks;

    // Strict privacy consent check: Never request or show ads if consent was not obtained
    if (!this.canRequestAds) {
      onError?.('User consent is required before requesting advertisements. Please check your privacy settings.');
      return;
    }

    // Handle mock environment
    if (this.mockAdapter) {
      if (this.mockAdapter.simulateError || this.mockAdapter.isAvailable === false) {
        onError?.('Reward advertisement is currently unavailable. Please try again later.');
        return;
      }

      if (this.mockAdapter.shouldEarnReward ?? true) {
        let rewardEarned = false;
        if (!rewardEarned) {
          rewardEarned = true;
          onRewardEarned();
        }
      }
      onAdClosed?.();
      return;
    }

    const nativeAds = this.getNativeModule();
    if (!nativeAds) {
      onError?.('Advertisements are not supported on this platform.');
      return;
    }

    if (!this.rewardedAd || !this.isRewardedLoaded) {
      this.loadRewarded();
      onError?.('Reward advertisement is loading. Please check your connection and try again.');
      return;
    }

    try {
      const { RewardedAdEventType, AdEventType } = nativeAds;
      let hasEarnedReward = false;

      const unsubReward = this.rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        () => {
          // Strict duplicate reward prevention
          if (!hasEarnedReward) {
            hasEarnedReward = true;
            onRewardEarned();
          }
        }
      );

      const unsubClose = this.rewardedAd.addAdEventListener(AdEventType.CLOSED, () => {
        unsubReward?.();
        unsubClose?.();
        this.isRewardedLoaded = false;
        onAdClosed?.();
        this.loadRewarded();
      });

      await this.rewardedAd.show();
      this.isRewardedLoaded = false;
    } catch (err: any) {
      this.isRewardedLoaded = false;
      this.loadRewarded();
      onError?.('Failed to present advertisement. Please try again.');
    }
  }

  /**
   * Configures mock adapter for unit tests.
   */
  setMockAdapter(adapter: AdMockAdapter | null) {
    this.mockAdapter = adapter;
    if (adapter) {
      this.canRequestAds = adapter.canRequestAds ?? (adapter.consentStatus !== 'REQUIRED');
      this.isInterstitialLoaded = this.canRequestAds ? (adapter.isAvailable ?? true) : false;
      this.isRewardedLoaded = this.canRequestAds ? (adapter.isAvailable ?? true) : false;
    }
  }

  /**
   * Resets ad state and frequency counters (used for testing or session reset).
   */
  resetState() {
    this.canRequestAds = false;
    this.completedLevelsSinceLastAd = 0;
    this.totalCompletedLevelsInSession = 0;
    this.lastInterstitialShowTime = 0;
    this.isInterstitialLoaded = false;
    this.isInterstitialLoading = false;
    this.isRewardedLoaded = false;
    this.isRewardedLoading = false;
    this.mockAdapter = null;
    this.cleanupInterstitialListeners();
    this.cleanupRewardedListeners();
  }

  // Getters for inspection & testing
  getCompletedLevelsSinceLastAd() {
    return this.completedLevelsSinceLastAd;
  }

  getTotalCompletedLevelsInSession() {
    return this.totalCompletedLevelsInSession;
  }

  getLastInterstitialShowTime() {
    return this.lastInterstitialShowTime;
  }

  getIsInterstitialLoaded() {
    return this.isInterstitialLoaded;
  }

  getIsRewardedLoaded() {
    return this.isRewardedLoaded;
  }

  private cleanupInterstitialListeners() {
    this.interstitialUnsubscribeListeners.forEach((unsub) => {
      try {
        unsub();
      } catch {}
    });
    this.interstitialUnsubscribeListeners = [];
  }

  private cleanupRewardedListeners() {
    this.rewardedUnsubscribeListeners.forEach((unsub) => {
      try {
        unsub();
      } catch {}
    });
    this.rewardedUnsubscribeListeners = [];
  }
}

export const adService = new AdService();
