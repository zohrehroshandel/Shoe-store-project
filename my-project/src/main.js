import './style/style.css';
import { OnboardingPage } from './pages/onbording/onboarding.js';
import { router } from './utils/router.js';
import { LoginPage } from './pages/login/login.js';
import { SignupPage } from './pages/login/signup.js';
import { HomePage } from './pages/home/home.js';
import { ProductPage } from './pages/home/ProductPage.js';
import { SearchPage } from './pages/search/searchPage.js';
import { CartPage } from './pages/cart/cart.js';

const app = document.getElementById("app");
const pageContainer = document.createElement("div");
app.appendChild(pageContainer);

router.addRoute("/", OnboardingPage);
router.addRoute("/onboarding", OnboardingPage);
router.addRoute("/onboarding/:step", OnboardingPage);
router.addRoute("/login", LoginPage);
router.addRoute("/signup", SignupPage);
router.addRoute("/home", HomePage);
router.addRoute("/product/:id", ProductPage); 
router.addRoute('/search',SearchPage);
router.addRoute("/cart", CartPage);   
router.init(pageContainer);