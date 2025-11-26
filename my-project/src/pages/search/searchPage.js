import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";

export async function SearchPage(params) {
  const rawQuery = (params.query || "").trim();
  const token = localStorage.getItem("authToken");

  const container = El({
    element: "div",
    className: "min-h-screen bg-white p-4",
  });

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
 // سرچ‌بار با آیکن و فاصله 24px از بالا
const searchBar = El({
  element: "div",
  className: "relative mt-6 mb-4", // 👈 mt-6 یعنی حدود 24px فاصله از بالا
  children: [
    El({
      element: "img",
      src: "search.png",
      className:
        "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 cursor-pointer  mt-3",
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
  if (history.length) {
    const historyBox = El({
      element: "div",
      className: "mb-6",
      children: [
        El({
          element: "h2",
          innerText: "Recent searches",
          className: "text-sm font-semibold mb-2",
        }),
        El({
          element: "div",
          className: "flex flex-col gap-2", // 👈 زیر هم
          children: history.map((item, index) =>
            El({
              element: "div",
              className:
                "flex justify-between items-center bg-gray-200 rounded px-3 py-1 text-sm",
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
                  className: "ml-2 text-gray-600 hover:text-black",
                  eventListener: [
                    {
                      event: "click",
                      callback: () => {
                        history.splice(index, 1);
                        localStorage.setItem("searchHistory", JSON.stringify(history));
                        router.navigate("/search"); // رفرش صفحه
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
    container.appendChild(
      El({
        element: "p",
        innerText: "Please enter a search term.",
        className: "text-gray-500",
      })
    );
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
          className: "flex flex-col items-center justify-center mt-10",
          children: [
            El({
              element: "img",
              src: "not-found.png",
              className: "w-32 h-32 mb-4",
            }),
            El({
              element: "p",
              innerText: "Sorry, there’s no result for your search.",
              className: "text-gray-500 text-sm",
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
            className: "border rounded-lg p-2 cursor-pointer hover:shadow-md",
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