import { El } from "../../utils/el";
import { slides } from "./slides";
import { router } from "../../utils/router";

export function OnboardingPage(params) {
  // فلگ رو از localStorage بخون
  const skipOnboarding = localStorage.getItem("skipOnboarding") === "true";

  // اگر فلگ ست شده باشه → مستقیم برو به home
  if (skipOnboarding) {
    router.navigate("/home");
    return El({
      element: "div",
      innerText: "Redirecting to Home...",
    });
  }

  // گرفتن شماره اسلاید از پارامتر مسیر
  const step = parseInt(params?.step);

  // اگر step معتبر بود، همون اسلاید رو برگردون
  if (!isNaN(step) && slides[step]) {
    return slides[step];
  }

  // اگر step نبود یا اشتباه بود، همیشه اسلاید اول نمایش داده بشه
  return slides[0];
}