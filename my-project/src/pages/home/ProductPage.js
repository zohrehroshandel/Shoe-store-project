import { El } from "../../utils/el";
import { router } from "../../utils/router.js";

export async function ProductPage(params) {
  const productId = params.id;
  const token = localStorage.getItem("authToken");

  const container = El({
    element: "div",
    className: "min-h-screen bg-white flex flex-col",
  });

  const page = El({
    element: "div",
    className: "flex-1 flex flex-col justify-between pb-24",
  });
  container.appendChild(page);

  try {
    const res = await fetch(`http://localhost:3000/sneaker/item/${productId}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error(await res.text());

    const productData = await res.json();
    const data = productData.data || productData;

    let quantity = 1;
    let selectedSize = null;
    let selectedColor = null;
function renderSingleStar(rating) {
  const percentage = (rating / 5) * 100;

  return El({
    element: "div",
    className: "flex items-center gap-2",
    children: [
      El({
        element: "div",
        className: "relative w-5 h-5",
        children: [
          // ستاره خالی
          El({
            element: "span",
            innerText: "★",
            className: "absolute top-0 left-0 text-gray-300",
          }),
          // ستاره پر شده با عرض متناسب (خاکستری)
          El({
            element: "span",
            innerText: "★",
            className: "absolute top-0 left-0 text-gray-800 overflow-hidden",
            style: `width:${percentage}%`,
          }),
        ],
      }),
      El({
        element: "span",
        innerText: `${rating.toFixed(1)} (${data.reviews || 5389})`,
        className: "text-sm text-gray-800",
      }),
    ],
  });
}
    // عکس اصلی
    const mainImage = El({
      element: "img",
      src: data.imageURL || "shoe.png",
      className: "w-full h-80 object-cover",
    });

    const imageWrapper = El({
      element: "div",
      className: "relative",
      children: [
        mainImage,
        El({
          element: "img",
          src: "back.png",
          className: "w-6 h-6 absolute top-4 left-4 cursor-pointer",
          eventListener: [{ event: "click", callback: () => router.navigate("/home") }],
        }),
      ],
    });
    page.appendChild(imageWrapper);

    // نوار دکوری (ایندیکاتور)
    const indicatorWrapper = El({
      element: "div",
      className: "flex justify-center gap-2",
      children: Array.from({ length: 4 }).map((_, i) =>
        El({
          element: "div",
          className: `w-2 h-2 rounded-full ${i === 0 ? "bg-black" : "bg-gray-300"} cursor-pointer`,
        })
      ),
    });
    page.appendChild(indicatorWrapper);
        // عنوان و متادیتا
    page.appendChild(
      El({
        element: "div",
        className: "px-4",
        children: [
          El({
            element: "div",
            className: "flex items-center justify-between mb-3 ",
            children: [
              El({
                element: "h1",
                innerText: data.name,
                className: "text-2xl font-bold text-[#0F172A]",
              }),
              El({ element: "img", src: "heart.png", className: "w-5 h-5 cursor-pointer" }),
            ],
          }),
          El({
            element: "div",
            className: "flex gap-4 text-sm mt-1",
            children: [
              El({ element: "span", innerText: `${data.sold || 5371} sold`, className: "bg-gray-200 p-1 rounded-sm" }),
              // ستاره‌ها
              renderSingleStar(data.rating || 4.3),
            ],
          }),
        ],
      })
    );

    // توضیحات
    page.appendChild(
      El({
        element: "div",
        className: "px-4 border-t border-gray-200",
        children: [
          El({ element: "h2", innerText: "Description", className: "text-md font-semibold mb-1 mt-2" }),
          El({
            element: "p",
            innerText: data.description || "Lorem ipsum dolor sit amet...",
            className: "text-sm text-gray-600 leading-relaxed",
          }),
        ],
      })
    );
    // سایز و رنگ
    const sizes = (data.sizes || "").split("|").filter(Boolean);
    const colors = (data.colors || "").split("|").filter(Boolean);

    const sizeColorWrapper = El({
      element: "div",
      className: "px-4 flex justify-between gap-4",
      children: [
        El({
          element: "div",
          children: [
            El({ element: "h3", innerText: "Size", className: "text-sm font-semibold mb-2" }),
            El({
              element: "div",
              className: "flex gap-2 overflow-x-auto",
              children: sizes.map((size) =>
                El({
                  element: "button",
                  innerText: size,
                  className: "px-3 py-1 border rounded-full text-sm hover:bg-black hover:text-white",
                  eventListener: [
                    {
                      event: "click",
                      callback: (e) => {
                        selectedSize = size;
                        Array.from(e.currentTarget.parentElement.children).forEach((btn) =>
                          btn.classList.remove("bg-black", "text-white")
                        );
                        e.currentTarget.classList.add("bg-black", "text-white");
                      },
                    },
                  ],
                })
              ),
            }),
          ],
        }),
        El({
          element: "div",
          children: [
            El({ element: "h3", innerText: "Color", className: "text-sm font-semibold mb-2" }),
            El({
              element: "div",
              className: "flex gap-2 overflow-x-auto",
              children: colors.map((color) =>
                El({
                  element: "div",
                  className: "w-6 h-6 rounded-full border cursor-pointer",
                  style: `background-color:${color}`,
                  eventListener: [
                    {
                      event: "click",
                      callback: (e) => {
                        selectedColor = color;
                        Array.from(e.currentTarget.parentElement.children).forEach((c) =>
                          c.classList.remove("ring-2", "ring-black")
                        );
                        e.currentTarget.classList.add("ring-2", "ring-black");
                      },
                    },
                  ],
                })
              ),
            }),
          ],
        }),
      ],
    });
    page.appendChild(sizeColorWrapper);

        const quantityDisplay = El({ element: "span", innerText: quantity, className: "px-4" });

    let priceValue = El({
      element: "p",
      innerText: `$${(data.price * quantity).toFixed(2)}`,
      className: "text-lg font-bold text-[#0F172A]",
    });

    const quantitySection = El({
      element: "div",
      className: "px-4 flex items-center gap-4",
      children: [
        El({ element: "span", innerText: "Quantity", className: "text-lg font-semibold" }),
        El({
          element: "div",
          className: "bg-gray-100 rounded-full flex items-center gap-2 px-3 py-2 w-fit",
          children: [
            El({
              element: "button",
              innerText: "−",
              className: "px-2 py-1 text-xl font-bold",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    if (quantity > 1) {
                      quantity--;
                      quantityDisplay.innerText = quantity;
                      priceValue.innerText = `$${(data.price * quantity).toFixed(2)}`;
                    }
                  },
                },
              ],
            }),
            quantityDisplay,
            El({
              element: "button",
              innerText: "+",
              className: "px-2 py-1 text-xl font-bold",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    quantity++;
                    quantityDisplay.innerText = quantity;
                    priceValue.innerText = `$${(data.price * quantity).toFixed(2)}`;
                  },
                },
              ],
            }),
          ],
        }),
      ],
    });
    page.appendChild(quantitySection);
    // بخش پایین صفحه (قیمت + دکمه Add to Cart)
    const bottomBar = El({
  element: "div",
  className:
    "bg-white mb-10 px-4 py-3 flex justify-between items-center border-t border-gray-200",
  children: [
    El({
      element: "div",
      children: [
        El({
          element: "span",
          innerText: "Total Price",
          className: "text-sm text-gray-500",
        }),
        priceValue,
      ],
    }),
    El({
      element: "button",
      className:
        "bg-black mt-2 w-60 text-center text-white justify-center p-4 rounded-full flex items-center gap-2 shadow-md",
      children: [
        El({ element: "img", src: "shopwhite.png", className: "w-5 h-5" }),
        El({ element: "span", innerText: "Add to Cart", className: "font-semibold" }),
      ],
      eventListener: [
        {
          event: "click",
          callback: async () => {
  if (!selectedSize || !selectedColor) {
    alert("please enter the color and size");
    return;
  }
  try {
    const payloadSneakerId = {
      sneakerId: data.id,
      quantity,
      size: selectedSize,
      color: selectedColor,
    };
    console.log("Cart payload (sneakerId):", payloadSneakerId);

    const resCart = await fetch("http://localhost:3000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payloadSneakerId),
    });

    console.log("POST /cart status:", resCart.status);
    const resText = await resCart.text();
    console.log("POST /cart body:", resText);

    if (!resCart.ok) {
      alert("POST failed");
      return;
    }

    alert("Added to cart!");
    router.navigate("/cart");
  } catch (err) {
    alert(`Error: ${err.message}`);
    console.error(err);
  }
}


        },
      ],
    }),
  ],
});
container.appendChild(bottomBar);
  } catch (err) {
    page.appendChild(
      El({
        element: "p",
        innerText: `Failed to load product: ${err.message}`,
        className: "p-4 text-red-500",
      })
    );
  }

  return container;
}
