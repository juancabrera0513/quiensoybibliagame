export function useRewardedClueAd(onReward: () => void) {
  void onReward;

  return {
    isReady: false,
    show: () => {
      // No ad SDK on web — react-native-google-mobile-ads is native-only.
    },
  };
}
