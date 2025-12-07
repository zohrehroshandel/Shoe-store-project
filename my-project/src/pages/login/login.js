import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { store } from "../../utils/store.js";

// آیکون‌ها
const userIcon = El({
  element: "img",
  src: "emailgray.svg",
  className: "w-5 h-5 absolute left-3 top-2.5",
});

const lockIcon = El({
  element: "img",
  src: "lockgray.svg",
  className: "w-5 h-5 absolute left-3 top-2.5",
});

// فیلد یوزرنیم
const usernameInput = El({
  element: "input",
  type: "text",
  placeholder: "Username",
  className:
    "w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black",
});

const usernameWrapper = El({
  element: "div",
  className: "relative",
  children: [usernameInput, userIcon],
});

// فیلد پسورد
const passwordInput = El({
  element: "input",
  type: "password",
  placeholder: "Password",
  className:
    "w-full pl-10 pr-10 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black",
});

// آیکون چشم
let isVisible = false;
const eyeOpenIcon = El({ element: "img", src: "seeblack.svg", className: "w-5 h-5" });
const eyeClosedIcon = El({ element: "img", src: "eyecloseblack.svg", className: "w-5 h-5" });

const togglePasswordBtn = El({
  element: "button",
  type: "button",
  className: "absolute right-3 top-2.5 p-1",
  children: [eyeClosedIcon],
  eventListener: [
    {
      event: "click",
      callback: () => {
        isVisible = !isVisible;
        passwordInput.type = isVisible ? "text" : "password";
        togglePasswordBtn.innerHTML = "";
        togglePasswordBtn.appendChild(isVisible ? eyeOpenIcon : eyeClosedIcon);
      },
    },
  ],
});

const passwordWrapper = El({
  element: "div",
  className: "relative",
  children: [passwordInput, lockIcon, togglePasswordBtn],
});

// دکمه ورود
const signinBtn = El({
  element: "button",
  disabled: true,
  innerText: "Signin",
  className:
    "fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm py-2 rounded-full bg-gray-300 text-gray-500 cursor-not-allowed",
  eventListener: [
    {
      event: "click",
      callback: async (e) => {
        e.preventDefault();
        if (!signinBtn.disabled) {
          try {
            const res = await fetch("http://localhost:3000/auth/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                username: usernameInput.value.trim(),
                password: passwordInput.value.trim(),
              }),
            });

            const data = await res.json();
            console.log("Login response:", data);

            if (!res.ok) {
              alert(data.message || "Login failed. Please check your credentials.");
              return;
            }

            if (data.token) {
              localStorage.setItem("authToken", data.token);
              localStorage.setItem("skipOnboarding", "true"); // فلگ رد کردن انبوردینگ
              store.setState("currentUser", { username: usernameInput.value });
              store.setState("isLoggedIn", true);
              router.navigate("/home");
            }
          } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong. Try again later.");
          }
        }
      },
    },
  ],
});

// لینک Signup
const signupLink = El({
  element: "a",
  innerText: "Signup",
  href: "/signup",
  className: "block text-center text-8 mt-4 no-underline hover:text-black",
  dataset: { link: true },
  eventListener: [
    {
      event: "click",
      callback: (e) => {
        e.preventDefault();
        router.navigate("/signup");
      },
    },
  ],
});

// فعال‌سازی دکمه + تغییر رنگ آیکون‌ها
const checkValid = () => {
  const usernameFilled = usernameInput.value.trim();
  const passwordFilled = passwordInput.value.trim();
  const isValid = usernameFilled && passwordFilled;

  // تغییر رنگ آیکون‌ها
  userIcon.src = usernameFilled ? "emailblack.svg" : "emailgray.svg";
  lockIcon.src = passwordFilled ? "lockblack.svg" : "lockgray.svg";

  signinBtn.disabled = !isValid;
  signinBtn.className = isValid
    ? "fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm py-2 rounded-full bg-black text-white"
    : "fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm py-2 rounded-full bg-gray-300 text-gray-500 cursor-not-allowed";
};

usernameInput.addEventListener("input", checkValid);
passwordInput.addEventListener("input", checkValid);

// کانتینر اصلی
export function LoginPage() {
  return El({
    element: "div",
    className:
      "min-h-screen flex flex-col items-center justify-center bg-white px-4 relative",
    children: [
      El({
        element: "div",
        className: "w-full max-w-sm",
        children: [
          El({
            element: "div",
            className: "flex justify-center items-center mb-15",
            children: [
              El({
                element: "img",
                src: "../../../public/Vector 1 (4).png",
                className: "w-[54px] h-[81px]",
              }),
            ],
          }),
          El({
            element: "h2",
            className: "text-xl font-semibold text-center mb-6",
            innerText: "Login to Your Account",
          }),
          El({
            element: "form",
            className: "space-y-4",
            children: [usernameWrapper, passwordWrapper, signupLink], 
          }),
        ],
      }),
      signinBtn,
    ],
  });
}