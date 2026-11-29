export type AdRewardType = 'EXTRA_LIVES' | 'PUZZLE_HINT';

export type RewardedAdState =
  | 'IDLE'
  | 'LOADING'
  | 'READY'
  | 'SHOWING'
  | 'REWARDED'
  | 'CLOSED'
  | 'ERROR';

export type ConsentStatus =
  | 'OBTAINED'
  | 'REQUIRED'
  | 'NOT_REQUIRED'
  | 'UNKNOWN'
  | 'NOT_APPLICABLE';

export interface RewardedCallbacks {
  onRewardEarned: (rewardType: AdRewardType) => void;
  onAdClosed?: () => void;
  onError?: (errorMessage: string) => void;
}

export interface AdMobContextValue {
  isInitialized: boolean;
  canRequestAds: boolean;
  consentStatus: ConsentStatus;
  requestConsentAndInit: () => Promise<void>;
}
