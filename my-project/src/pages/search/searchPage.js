import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";

export async function SearchPage(params) {
  const rawQuery = (params.query || "").trim();
  const token = localStorage.getItem("authToken");

  const container = El({
    element: "div",
    className: "min-h-screen bg-white p-4",
  });

  // آیکن بک بالای صفحه
  const backIcon = El({
    element: "img",
    src: "back.png",
    className: "w-6 h-6 mb-4 cursor-pointer",
    eventListener: [
      {
        event: "click",
        callback: () => {
          router.navigate("/home");
        },
      },
    ],
  });
  container.appendChild(backIcon);

  // اینپوت سرچ
  const searchInput = El({
    element: "input",
    type: "text",
    placeholder: "Search products...",
    value: rawQuery,
    className:
      "w-full pl-10 pr-4 py-2 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-black mt-6",
    eventListener: [
      {
        event: "keydown",
        callback: (e) => {
          if (e.key === "Enter") {
            const newQuery = e.target.value.trim();
            if (newQuery) {
              router.navigate(`/search?query=${encodeURIComponent(newQuery)}`);
            } else {
              alert("Please enter a search term.");
            }
          }
        },
      },
    ],
  });

  // سرچ‌بار با آیکن
  const searchBar = El({
    element: "div",
    className: "relative mt-6 mb-4",
    children: [
      El({
        element: "img",
        src: "search.png",
        className:
          "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 cursor-pointer mt-3",
        eventListener: [
          {
            event: "click",
            callback: () => {
              const newQuery = searchInput.value.trim();
              if (newQuery) {
                router.navigate(`/search?query=${encodeURIComponent(newQuery)}`);
              } else {
                alert("Please enter a search term.");
              }
            },
          },
        ],
      }),
      searchInput,
    ],
  });
  container.appendChild(searchBar);

  // تاریخچه
  let history = JSON.parse(localStorage.getItem("searchHistory") || "[]");
  if (history.length && !rawQuery) {
    const historyBox = El({
      element: "div",
      className: "mb-6",
      children: [
        El({
          element: "div",
          className: "flex justify-between items-center",
          children: [
            El({
              element: "h2",
              innerText: "Recent",
              className: "text-sm font-semibold mb-2",
            }),
            El({
              element: "button",
              innerText: "Clear All",
              className: "text-xs  hover:underline",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    localStorage.removeItem("searchHistory");
                    router.navigate("/search");
                  },
                },
              ],
            }),
          ],
        }),
        El({
          element: "div",
          className: "flex flex-col divide-y divide-gray-200 mt-5",
          children: history.map((item, index) =>
            El({
              element: "div",
              className: "flex justify-between items-center px-3 py-2 text-sm",
              children: [
                El({
                  element: "span",
                  innerText: item,
                  className: "cursor-pointer",
                  eventListener: [
                    {
                      event: "click",
                      callback: () =>
                        router.navigate(`/search?query=${encodeURIComponent(item)}`),
                    },
                  ],
                }),
                El({
                  element: "button",
                  innerText: "×",
                  className:
                    "ml-2 p-1 text-gray-600 border border-gray-700 rounded-full hover:text-black",
                  eventListener: [
                    {
                      event: "click",
                      callback: () => {
                        history.splice(index, 1);
                        localStorage.setItem(
                          "searchHistory",
                          JSON.stringify(history)
                        );
                        router.navigate("/search");
                      },
                    },
                  ],
                }),
              ],
            })
          ),
        }),
      ],
    });
    container.appendChild(historyBox);
  }

  if (!rawQuery) {
    return container;
  }

  // ذخیره تاریخچه (بدون تکرار)
  if (!history.includes(rawQuery)) {
    history.unshift(rawQuery);
    localStorage.setItem("searchHistory", JSON.stringify(history.slice(0, 10)));
  }

  try {
    // برندها Case-insensitive
    const knownBrands = ["NIKE", "ADIDAS", "PUMA", "REEBOK"];
    const isBrand = knownBrands.includes(rawQuery.toUpperCase());

    let url;
    if (isBrand) {
      url = `http://localhost:3000/sneaker?page=1&limit=20&brands=${encodeURIComponent(
        rawQuery.toUpperCase()
      )}`;
    } else {
      url = `http://localhost:3000/sneaker?page=1&limit=20&search=${encodeURIComponent(
        rawQuery
      )}`;
    }

    const res = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) throw new Error(await res.text());

    const data = await res.json();
    const products = Array.isArray(data) ? data : data.data || [];

    if (products.length === 0) {
      container.appendChild(
        El({
          element: "div",
          className: "flex flex-col gap-4 items-center justify-center mt-10",
          children: [
            El({
              element: "div",
              className: "flex justify-between items-center w-full max-w-sm px-2",
              children: [
                El({
                  element: "span",
                  innerText: `not found for “${rawQuery}”`,
                  className: "text-lg font-semibold ",
                }),
                El({
                  element: "span",
                  innerText: "0 Found",
                  className: "text-sm ",
                }),
              ],
            }),
            El({
              element: "img",
              src: "not-found.png",
              className: "w-80 h-80 mb-4 mt-20",
            }),
            El({
              element: "div",
              innerText: "Not Found",
              className: "text-xl font-semibold",
            }),
            El({
              element: "p",
              innerText:
                "Sorry, the keyword you entered cannot be found, please check again or search with another keyword.",
              className: "text-gray-800 text-center ",
            }),
          ],
        })
      );
    } else {
      const list = El({
        element: "div",
        className: "grid grid-cols-2 gap-4",
        children: products.map((item) =>
          El({
            element: "div",
            className: " rounded-lg p-2 cursor-pointer hover:shadow-md",
            children: [
              El({
                element: "img",
                src: item.imageURL,
                className: "w-full h-32 object-cover rounded",
              }),
              El({
                element: "h2",
                innerText: item.name,
                className: "text-sm font-semibold mt-2",
              }),
              El({
                element: "p",
                innerText: `$${item.price}`,
                className: "text-sm text-gray-600",
              }),
            ],
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate(`/product/${item.id}`),
              },
            ],
          })
        ),
      });
      container.appendChild(list);
    }
  } catch (err) {
    container.appendChild(
      El({
        element: "p",
        innerText: `Error loading search results: ${err.message}`,
        className: "text-red-500",
      })
    );
  }

  return container;
}