import { El } from "../../utils/el"; 
// تابع El برای ساخت المنت‌های HTML استفاده می‌شه (به جای document.createElement)

import { slides } from "./slides"; 
// آرایه‌ی همه اسلایدهای انبوردینگ رو از فایل slides.js میاریم

// تابع اصلی صفحه‌ی انبوردینگ
export function OnboardingPage(params) {
  // از پارامترهای مسیر (route params) مقدار step رو می‌گیریم و به عدد تبدیل می‌کنیم
  // مثلا اگر مسیر /onboarding/3 باشه، params.step میشه "3" و اینجا تبدیل به عدد 3 میشه
  const step = parseInt(params?.step);

  // بررسی می‌کنیم آیا step عدد معتبر هست و اسلایدی با اون شماره وجود داره
  if (!isNaN(step) && slides[step]) {
    // اگر معتبر بود، همون اسلاید رو برگردون
    return slides[step];
  }

  // اگر step نبود یا اشتباه بود، همیشه اسلاید اول نمایش داده بشه
  return slides[0];
}