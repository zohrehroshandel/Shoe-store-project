import { El } from "../../utils/el";
import { router } from "../../utils/router.js";
import { slides } from "./slides";

export function OnboardingPage(params) {
  // 👇 چک کردن وضعیت لاگین
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  if (isLoggedIn) {
    router.navigate("/home"); // یا هر صفحه‌ای که بعد از لاگین باید بره
    return El({
      element: "div",
      innerText: "Redirecting...", // فقط یک placeholder تا رندر خالی نباشه
    });
  }

  const step = parseInt(params?.step);

  if (!isNaN(step) && slides[step]) {
    return slides[step];
  }

  // اگر step نبود یا اشتباه بود، برگرد به اسلاید اول
  return slides[0];
}