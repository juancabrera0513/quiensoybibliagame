import { TestIds } from 'react-native-google-mobile-ads';

const PRODUCTION_REWARDED_CLUE_AD_UNIT_ID = 'ca-app-pub-8225972630124545/2127087965';

export const REWARDED_CLUE_AD_UNIT_ID = __DEV__ ? TestIds.REWARDED : PRODUCTION_REWARDED_CLUE_AD_UNIT_ID;

export const AD_REQUEST_OPTIONS = {
  requestNonPersonalizedAdsOnly: true,
} as const;
