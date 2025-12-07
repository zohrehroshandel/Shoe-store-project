// src/pages/onboarding/slides.js
import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";

export const slides = [
  // ✅ Slide 1: Shoea + Loading
  
(() => {
  const container = El({
    element: "div",
    className: "flex flex-col items-center justify-center align-center w-full h-screen bg-white",
  });

  // هدایت بعد از 2 ثانیه
setTimeout(() => {
  router.navigate("/onboarding/1");
}, 3000);

  const logoBox = El({
    element: "div",
    className: "w-[231px] h-[63px] flex justify-center items-center",
    children: [
      El({
        element: "div",
        className: "flex gap-2 justify-center items-center",
        children: [
          El({
            element: "div",
            className: "w-[59px] h-[59px] rounded-full bg-black flex justify-center items-center",
            children: [
              El({
                element: "img",
                className: "w-[26.54px] h-[39.93px]",
                src: "/logo.png",
              }),
            ],
          }),
          El({
            element: "div",
            innerText: "shoea",
            className: "font-bold text-[52px]",
          }),
        ],
      }),
    ],
  });

  const spinner = El({
    element: "div",
    className: "animate-spin rounded-full h-16 w-16 border-b-4 border-black absolute bottom-5",
  });

  container.append(logoBox, spinner);
  return container;
})(),


  // ✅ Slide 2 — Welcome to Shoea
(() => {
  const background = El({
    element: "div",
    style: "background-image: url('/WallpaperDog-205346101.png'); background-size: cover; background-position: center;",
    className: "absolute inset-0 w-full h-full ",
  });

  const gradientOverlay = El({
    element: "div",
    style: "background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)",
    className: "absolute inset-0 w-full h-full",
  });

  const content = El({
    element: "div",
    className: "relative z-10 flex flex-col items-start  justify-end lg:justify-center lg:items-center h-full text-center px-6 text-white ",
    children: [
      El({
        element: "h2",
        innerText: "Welcome to 👋",
        className: "text-3xl md:text-4xl font-bold mb-2",
      }),
      El({
        element: "h1",
        innerText: "Shoea",
        className: "text-5xl md:text-6xl font-extrabold mb-4",
      }),
      El({
        element: "p",
        innerText: "The best sneakers & shoes e-commerce app of the century for your fashion needs!",
        className: "text-lg md:text-xl max-w-xl text-left mb-14 leading-relaxed font-bold",
      }),
    ],
  });

  const container = El({
    element: "div",
    className: "relative h-screen w-full overflow-hidden cursor-pointer",
    eventListener: [
      {
        event: "click",
        callback: () => router.navigate("/onboarding/2"),
      },
    ],
    children: [background, gradientOverlay, content],
  });

  return container;
})(),
//slide3
(() => {
  const container = El({
    element: "div",
    className: "h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-white",
  });

  const image = El({
    element: "img",
    src: "/img-swiper1.jpg",
    className: "w-full h-[60%] object-cover",
  });

  const text = El({
    element: "p",
    innerText: "We provide high quality products just for you.",
    className: "font-semibold leading-relaxed text-[32px] mb-20 text-center",
  });

  const indicator = El({
    element: "div",
    className: "flex gap-2 mb-6",
    children: [0, 1, 2].map((i) =>
      El({
        element: "div",
        className: `h-1 w-8 rounded-full mb-8 ${i === 0 ? "bg-black" : "bg-black/30"}`,
      })
    ),
  });

  const button = El({
    element: "button",
    innerText: "Next",
    className: "bg-[#212529] text-white px-6 py-3 font-medium rounded-full mb-6 w-full lg:w-20",
    eventListener: [
      {
        event: "click",
        callback: () => router.navigate("/onboarding/3"),
      },
    ],
  });

  const content = El({
    element: "div",
    className: "w-full flex flex-col items-center px-6 pb-6",
    children: [text, indicator, button],
  });

  container.append(image, content);
  return container;
})(),
//slide4
(() => {
  const container = El({
    element: "div",
    className: "h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-white",
  });

  const image = El({
    element: "img",
    src: "/img-swiper2.png",
    className: "w-full h-[60%] object-cover",
  });

  const text = El({
    element: "p",
    innerText: "Your satisfaction is our number one priority.",
    className: "font-semibold leading-relaxed text-[32px] mb-20 text-center",
  });

  const indicator = El({
    element: "div",
    className: "flex gap-2 mb-6",
    children: [0, 1, 2].map((i) =>
      El({
        element: "div",
        className: `h-1 w-8 rounded-full mb-8 ${i === 1 ? "bg-black" : "bg-black/30"}`,
      })
    ),
  });

  const button = El({
    element: "button",
    innerText: "Next",
    className: "bg-[#212529] text-white px-6 py-3 font-medium rounded-full mb-6 w-full lg:w-20",
    eventListener: [
      {
        event: "click",
        callback: () => router.navigate("/onboarding/4"),
      },
    ],
  });

  const content = El({
    element: "div",
    className: "w-full flex flex-col items-center px-6 pb-6",
    children: [text, indicator, button],
  });

  container.append(image, content);
  return container;
})(),
//slide5
(() => {
  const container = El({
    element: "div",
    className: "h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-white",
  });

  const image = El({
    element: "img",
    src: "/img-swiper3.png",
    className: "w-full h-[60%] object-cover",
  });

  const text = El({
    element: "p",
    innerText: "Let’s fulfill your fashion needs with Shoea right now!",
    className: "font-semibold leading-relaxed text-[32px] mb-8 text-center",
  });

  const indicator = El({
    element: "div",
    className: "flex gap-2 mb-6",
    children: [0, 1, 2].map((i) =>
      El({
        element: "div",
        className: `h-1 w-8 rounded-full mb-5 ${i === 2 ? "bg-black" : "bg-black/30"}`,
      })
    ),
  });

  const button = El({
    element: "button",
    innerText: "Get Started",
    className: "bg-[#212529] text-white px-6 py-3 font-medium rounded-full mb-6 w-full lg:w-32",
    eventListener: [
      {
        event: "click",
        callback: () => router.navigate("/login"),
      },
    ],
  });

  const content = El({
    element: "div",
    className: "w-full flex flex-col items-center px-6 pb-6",
    children: [text, indicator, button],
  });

  container.append(image, content);
  return container;
})(),
];
