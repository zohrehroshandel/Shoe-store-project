import './style/style.css';
import { CartPage } from './pages/cart/cart.js';
import { CheckoutPage } from './pages/checkoutPage/CheckoutPage.js';
import { ShippingPage } from './pages/checkoutPage/shiping.js';
import { HomePage } from './pages/home/home.js';
import { ProductPage } from './pages/home/ProductPage.js';
import { LoginPage } from './pages/login/login.js';
import { SignupPage } from './pages/login/signup.js';
import { OnboardingPage } from './pages/onbording/onboarding.js';
import { SearchPage } from './pages/search/searchPage.js';
import { AddAddressPage } from './pages/checkoutPage/AddAddressPage.js';
import { ChooseShippingPage } from './pages/checkoutPage/chooseshiping.js';
import { router } from './utils/router.js';
import { PaymentPage } from './pages/checkoutPage/PaymentPage.js';

const app = document.getElementById("app");
const pageContainer = document.createElement("div");
app.appendChild(pageContainer);

// مسیرها
router.addRoute("/", OnboardingPage);
router.addRoute("/onboarding", OnboardingPage);
router.addRoute("/onboarding/:step", OnboardingPage);
router.addRoute("/login", LoginPage);
router.addRoute("/signup", SignupPage);
router.addRoute("/home", HomePage);
router.addRoute("/product/:id", ProductPage); 
router.addRoute('/search', SearchPage);
router.addRoute("/cart", CartPage);   
router.addRoute("/checkout", CheckoutPage);
router.addRoute("/shipping", ShippingPage);
router.addRoute("/add-address", AddAddressPage);
router.addRoute("/choose-shipping", ChooseShippingPage);
router.addRoute("/payment", PaymentPage);

// بررسی فلگ انبوردینگ
const skipOnboarding = localStorage.getItem("skipOnboarding");

if (skipOnboarding === "true") {
  router.navigate("/home");   // 👈 اگر قبلاً لاگین کرده، مستقیم بره به Home
} else {
  router.navigate("/onboarding"); // 👈 اگر فلگ نبود، انبوردینگ نشون بده
}

router.init(pageContainer);