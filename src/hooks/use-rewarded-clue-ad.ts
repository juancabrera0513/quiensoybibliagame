import { useEffect } from 'react';
import { useRewardedAd } from 'react-native-google-mobile-ads';

import { AD_REQUEST_OPTIONS, REWARDED_CLUE_AD_UNIT_ID } from '@/constants/ads';

export function useRewardedClueAd(onReward: () => void) {
  const { isLoaded, isClosed, isEarnedReward, load, show } = useRewardedAd(
    REWARDED_CLUE_AD_UNIT_ID,
    AD_REQUEST_OPTIONS
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (isEarnedReward) {
      onReward();
    }
  }, [isEarnedReward, onReward]);

  useEffect(() => {
    if (isClosed) {
      load();
    }
  }, [isClosed, load]);

  return {
    isReady: isLoaded,
    show,
  };
}
