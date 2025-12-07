import { addressStore } from "../../utils/AddresStore.js";
import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { shippingStore } from "../../utils/shipingStore.js";
import { promoStore } from "../../utils/poromoStore.js";
import { PromoCodeBox } from "../../components/PoromoCodeBox.js";

export async function CheckoutPage() {
  const token = localStorage.getItem("authToken");
  const selectedAddress = addressStore.getSelected();
  const selectedShipping = shippingStore.getSelected();

  // کانتینر اصلی
  const container = El({
    element: "div",
    className: "p-6 flex flex-col gap-4",
  });

  try {
    // گرفتن داده‌های واقعی از API
    const res = await fetch("http://localhost:3000/cart", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const cartItems = await res.json();

    // محاسبات اولیه
    const subtotal = cartItems.reduce(
      (sum, i) => sum + i.sneaker.price * i.quantity,
      0
    );
    const shippingCost = 15; // پیش‌فرض اگر کاربر انتخاب نکرده باشد

    // ایکون برگشت و کلمه checkout
    container.appendChild(
      El({
        element: "div",
        className: "flex gap-4 items-center mb-4",
        children: [
          El({
            element: "img",
            src: "back.png",
            className: "w-6 cursor-pointer",
            eventListener: [
              { event: "click", callback: () => router.navigate("/cart") },
            ],
          }),
          El({
            element: "div",
            innerText: "Checkout",
            className: "font-bold text-lg text-center",
          }),
        ],
      })
    );

    // 👇 اولین چیز بعد از هدر: آدرس
    container.appendChild(
      El({
        element: "div",
        children: [
          El({
            element: "h3",
            innerText: "Shipping Address",
            className: "text-sm font-semibold mb-2",
          }),
          El({
            element: "div",
            className:
              "bg-white rounded-lg shadow-sm p-4 flex justify-between items-center cursor-pointer",
            children: [
              El({
                element: "div",
                className: "flex items-center gap-3",
                children: [
                  El({
                    element: "img",
                    src: "location.png",
                    className: "w-5 h-5",
                  }),
                  El({
                    element: "div",
                    children: [
                      El({
                        element: "p",
                        innerText:
                          selectedAddress?.label || "No address selected",
                        className: "text-sm font-semibold",
                      }),
                      El({
                        element: "p",
                        innerText: selectedAddress?.detail || "",
                        className: "text-xs text-gray-500",
                      }),
                    ],
                  }),
                ],
              }),
              El({
                element: "img",
                src: "pen.png", // آیکون فلش
                className: "w-4 h-4",
              }),
            ],
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate("/shipping"),
              },
            ],
          }),
        ],
      })
    );

    // لیست سفارش‌ها
    container.appendChild(
      El({
        element: "h3",
        innerText: "Order List",
        className: "text-lg font-bold mb-2",
        children: [
          El({
            element: "div",
            className: "bg-white rounded-lg shadow-sm p-4",
            children: [
              ...cartItems.map((i) =>
                El({
                  element: "div",
                  className: "flex items-center justify-between mb-2",
                  children: [
                    El({
                      element: "div",
                      className: "flex items-center gap-3",
                      children: [
                        El({
                          element: "img",
                          src: i.sneaker.imageURL,
                          className: "w-20 h-20 object-cover rounded",
                        }),
                        El({
                          element: "div",
                          children: [
                            El({
                              element: "p",
                              innerText: i.sneaker.name,
                              className: "text-sm font-semibold",
                            }),
                            El({
                              element: "p",
                              innerText: `$${(
                                i.sneaker.price * i.quantity
                              ).toFixed(2)}`,
                              className: "text-xs text-gray-500",
                            }),
                          ],
                        }),
                      ],
                    }),
                    El({
                      element: "span",
                      innerText: i.quantity,
                      className:
                        "bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-black",
                    }),
                  ],
                })
              ),
            ],
          }),
        ],
      })
    );

    // بخش انتخاب ارسال
    container.appendChild(
      El({
        element: "div",
        children: [
          El({
            element: "div",
            innerText: "Choose Shipping",
            className: "text-lg font-bold mb-2",
          }),
          El({
            element: "div",
            className:
              "bg-white rounded-lg shadow-sm p-4 flex justify-between items-center cursor-pointer",
            children: [
              El({
                element: "div",
                className: "flex gap-4 items-center",
                children: [
                  El({
                    element: "img",
                    src: selectedShipping?.icon || "cargo.svg",
                    className: "w-7",
                  }),
                  El({
                    element: "div",
                    children: [
                      El({
                        element: "p",
                        innerText:
                          selectedShipping?.label || "Choose Shipping Type",
                        className: "font-semibold",
                      }),
                      El({
                        element: "p",
                        innerText: selectedShipping?.estimate || "",
                        className: "text-xs text-gray-500",
                      }),
                      El({
                        element: "p",
                        innerText: selectedShipping?.price || "",
                        className: "text-xs text-gray-500",
                      }),
                    ],
                  }),
                ],
              }),
              El({
                element: "div",
                innerText: ">",
                className: "text-gray-800",
              }),
            ],
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate("/choose-shipping"),
              },
            ],
          }),
        ],
      })
    );

    // PromoCodeBox
    container.appendChild(
      PromoCodeBox(() => {
        renderSummary(); // هر بار promo تغییر کرد، جمع کل آپدیت بشه
      })
    );

    // تابع ساخت ردیف خلاصه
    function summaryRow(label, value) {
      return El({
        element: "div",
        className: "flex justify-between py-1",
        children: [
          El({
            element: "span",
            innerText: label,
            className: "text-sm text-gray-400",
          }),
          El({
            element: "span",
            innerText: value,
            className: "text-sm text-gray-400",
          }),
        ],
      });
    }

    function getDiscountRate(code) {
      if (code === "OFF30") return 0.3;
      if (code === "OFF10") return 0.1;
      return 0;
    }

    function renderSummary() {
      const old = document.getElementById("summary-box");
      if (old) old.remove();

      const appliedPromo = promoStore.getPromo();
      const discountRate = getDiscountRate(appliedPromo);
      const discountAmount = subtotal * discountRate;

      const shippingCostValue = selectedShipping?.price
        ? parseFloat(selectedShipping.price.replace("$", ""))
        : shippingCost;

      const totalAmount = subtotal + shippingCostValue - discountAmount;

      container.appendChild(
        El({
          element: "div",
          id: "summary-box",
          className: "bg-white rounded-lg shadow-sm p-4",
          children: [
            summaryRow("Subtotal", `$${subtotal.toFixed(2)}`),
            summaryRow("Shipping", `$${shippingCostValue.toFixed(2)}`),
            summaryRow("Discount", `-$${discountAmount.toFixed(2)}`),
            summaryRow("Total", `$${totalAmount.toFixed(2)}`),
          ],
        })
      );
    }

    renderSummary();

    const continueButton = El({
      element: "button",
      innerText: "Continue to Payment ->",
      className: "w-full font-bold bg-black text-white rounded-full py-3 mt-4",
      eventListener: [
        { event: "click", callback: () => router.navigate("/payment") },
      ],
    });

    container.appendChild(continueButton);
  } catch (err) {
    console.error("Error loading checkout:", err);
    container.appendChild(
      El({
        element: "p",
        innerText: "Failed to load checkout data.",
        className: "text-red-500",
      })
    );
  }

  return container;
}