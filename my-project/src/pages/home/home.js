import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { store } from "../../utils/store.js";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return " 👋 good morning";
  if (hour >= 12 && hour < 17) return " 👋 good noon";
  if (hour >= 17 && hour < 20) return " 👋 good eveninng";
  return " 👋good night";
}

export function HomePage() {
  const token = localStorage.getItem("authToken");

  const container = El({
    element: "div",
    className: "min-h-screen bg-white px-4 pb-20 pt-6",
    children: [],
  });

  // نوار بالا
  const topBar = El({
    element: "div",
    className: "flex justify-between items-center mb-6",
    children: [
      El({
        element: "div",
        children: [
          El({
            element: "h2",
            className: "text-gray-600 ",
            innerText: getGreeting(),
          }),
          El({
            element: "p",
            className: "ml-2",
            innerText: store.getState("currentUser")?.username || "guest",
          }),
        ],
      }),
      El({
        element: "div",
        className: "flex gap-4",
        children: [
          El({ element: "img", src: "bell.png", className: "w-6 h-6 cursor-pointer" }),
          El({ element: "img", src: "heart.png", className: "w-6 h-6 cursor-pointer" }),
        ],
      }),
    ],
  });
  container.appendChild(topBar);

  // سرچ‌بار
  const searchWrapper = El({
    element: "div",
    className: "relative mb-6",
    children: [
      El({
        element: "input",
        type: "text",
        placeholder: "Search",
        className:
          "w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-black",
        eventListener: [
          {
            event: "focus",
            callback: () => router.navigate("/search"),
          },
        ],
      }),
      El({
        element: "img",
        src: "search.png",
        className: "w-5 h-5 absolute left-3 top-2.5",
      }),
    ],
  });
  container.appendChild(searchWrapper);

  // برندها
  const brandsWrapper = El({
    element: "div",
    className: "flex gap-3 overflow-x-auto flex-nowrap mb-6",
  });
  container.appendChild(brandsWrapper);

  // عنوان محصولات
  container.appendChild(
    El({
      element: "h3",
      className: "text-base font-semibold mb-4",
      innerText: "Most Popular",
    })
  );

  // محصولات
  const sneakersWrapper = El({
    element: "div",
    className: "grid grid-cols-2 gap-4",
  });
  container.appendChild(sneakersWrapper);

  // ناوبری پایین
  const navBar = El({
    element: "div",
    className:
      "fixed bottom-0 left-0 right-0 bg-white flex justify-around py-2 shadow-md",
    children: [
      { label: "Home", icon: "home.png" },
      { label: "Search", icon: "search.png" },
      { label: "Orders", icon: "orders.png" },
      { label: "Wallet", icon: "wallet.png" },
      { label: "Profile", icon: "profile.png" },
    ].map(({ label, icon }) =>
      El({
        element: "div",
        className: "flex flex-col items-center text-xs text-gray-600 hover:text-black",
        children: [
          El({ element: "img", src: icon, className: "w-5 h-5 mb-1" }),
          El({ element: "span", innerText: label }),
        ],
      })
    ),
  });
  container.appendChild(navBar);

  // گرفتن دیتا از بک‌اند
  (async () => {
    if (!token) return;

    try {
      // برندها
      const resBrands = await fetch("http://localhost:3000/sneaker/brands", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const brands = await resBrands.json();

      brands.forEach((brand) => {
        const brandBtn = El({
          element: "button",
          innerText: brand,
          className:
            "px-3 py-1 rounded-full border border-gray-700 font-semibold whitespace-nowrap hover:bg-black hover:text-white transition",
          eventListener: [
            {
              event: "click",
              callback: async () => {
                // همه دکمه‌ها رو ریست کن
                Array.from(brandsWrapper.children).forEach((btn) => {
                  btn.className =
                    "px-3 py-1 rounded-full border border-gray-700 font-semibold whitespace-nowrap hover:bg-black hover:text-white transition";
                });

                // دکمه انتخابی رو active کن
                brandBtn.className =
                  "px-3 py-1 rounded-full border border-gray-700 font-semibold whitespace-nowrap bg-black text-white shadow";

                // محصولات قبلی رو پاک کن
                sneakersWrapper.innerHTML = "";

                // گرفتن محصولات فقط برای همین برند
                const resSneakers = await fetch(
                  `http://localhost:3000/sneaker?page=1&limit=10&brands=${encodeURIComponent(
                    brand.toUpperCase()
                  )}`,
                  {
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${token}`,
                    },
                  }
                );

                const sneakersData = await resSneakers.json();
                const items = sneakersData.data || [];

                items.forEach((item) => {
                  sneakersWrapper.appendChild(
                    El({
                      element: "div",
                      className:
                        "rounded-xl p-3 cursor-pointer hover:shadow-md transition",
                      children: [
                        El({
                          element: "img",
                          src: item.imageURL || "shoe.png",
                          className: "w-full h-32 object-cover mb-2 rounded-xl",
                        }),
                        El({
                          element: "h3",
                          className: "text-sm font-semibold mb-1",
                          innerText: item.name,
                        }),
                        El({
                          element: "p",
                          className: "text-[#152536] text-sm",
                          innerText: `$${item.price || "?"}`,
                        }),
                      ],
                      eventListener: [
                        {
                          event: "click",
                          callback: () => router.navigate(`/product/${item.id}`),
                        },
                      ],
                    })
                  );
                });
              },
            },
          ],
        });

        brandsWrapper.appendChild(brandBtn);
      });

      // محصولات اولیه (همه)
      const resSneakers = await fetch(
        "http://localhost:3000/sneaker?page=1&limit=10",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const sneakersData = await resSneakers.json();
      const items = sneakersData.data || [];

      items.forEach((item) => {
        sneakersWrapper.appendChild(
          El({
            element: "div",
            className: "rounded-xl p-3 cursor-pointer hover:shadow-md transition",
            children: [
              El({
                element: "img",
                src: item.imageURL || "shoe.png",
                className: "w-full h-32 object-cover mb-2 rounded-xl",
              }),
              El({
                element: "h3",
                className: "text-xl font-bold mb-1",
                innerText: item.name,
              }),
              El({
                element: "p",
                className: "text-[#152536]",
                innerText: `$${item.price || "?"}`,
              }),
            ],
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate(`/product/${item.id}`),
              },
            ],
          })
        );
      });
    } catch (err) {
      console.error("Fetch error:", err);
    }
  })();

  return container;
}