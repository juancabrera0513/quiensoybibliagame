import mobileAds, { AdsConsent, MaxAdContentRating } from 'react-native-google-mobile-ads';

export async function initAds() {
  let canRequestAds = true;

  try {
    const consentInfo = await AdsConsent.gatherConsent();
    canRequestAds = consentInfo.canRequestAds;
  } catch {
    // If the UMP consent flow fails (e.g. no network), fall back to initializing ads —
    // requests are already limited to non-personalized ads regardless of consent outcome.
  }

  if (!canRequestAds) {
    return;
  }

  await mobileAds().setRequestConfiguration({ maxAdContentRating: MaxAdContentRating.G });
  await mobileAds().initialize();
}
