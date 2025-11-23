import { El } from "../../utils/el";
// src/pages/onboarding/onboarding.js
import { slides } from "./slides";
// src/pages/onboarding/onboarding.js
export function OnboardingPage(params) {
  const step = parseInt(params?.step);

  if (!isNaN(step) && slides[step]) {
    return slides[step];
  }

  // اگر step نبود یا اشتباه بود، برگرد به اسلاید اول
  return slides[0];
}