import { El } from "../utils/el.js";
import { promoStore } from "../utils/poromoStore.js";
export function PromoCodeBox(onPromoChange) {
  const wrapper = El({
    element: "div",
    className: "mb-4",
    children: [
      El({
        element: "h3",
        innerText: "Promo Code",
        className: "text-lg font-bold mb-2",
      }),
    ],
  });

  const promoInput = El({
    element: "input",
    className: "flex-1 rounded-lg bg-gray-100 p-4 text-sm outline-none",
    placeholder: "Enter discount code",
  });

  const applyButton = El({
    element: "button",
    innerText: "+",
    className:
      "text-white bg-black w-10 h-10 flex items-center justify-center rounded-full text-2xl pb-2",
    eventListener: [
      {
        event: "click",
        callback: () => {
          const value = promoInput.value.trim();
          if (value) {
            promoStore.setPromo(value);
            promoInput.value = "";
            renderAppliedPromo();
            if (onPromoChange) onPromoChange();
          }
        },
      },
    ],
  });

  // ردیف اینپوت + دکمه
  const inputRow = El({
    element: "div",
    className: "flex items-center gap-2 bg-white rounded-lg shadow-md p-4",
    children: [promoInput, applyButton],
  });

  wrapper.appendChild(inputRow);

  function renderAppliedPromo() {
    const appliedPromo = promoStore.getPromo();

    if (appliedPromo) {
      // متن سفارشی برای کدهای خاص
      let promoText = appliedPromo;
      if (appliedPromo === "OFF30") promoText = "Discount 30% Off";
      if (appliedPromo === "OFF10") promoText = "Discount 10% Off";

      // جایگزین کردن اینپوت با pill
      inputRow.replaceChild(
        El({
          element: "div",
          id: "promo-pill",
          className:
            "flex-1 bg-black text-white text-xs px-3 py-2 rounded-full flex items-center justify-between",
          children: [
            El({
              element: "span",
              innerText: promoText,
            }),
            El({
              element: "button",
              innerText: "×",
              className: "text-white text-sm ml-2",
              eventListener: [
                {
                  event: "click",
                  callback: () => {
                    promoStore.clearPromo();
                    inputRow.replaceChild(
                      promoInput,
                      document.getElementById("promo-pill")
                    );
                    if (onPromoChange) onPromoChange();
                  },
                },
              ],
            }),
          ],
        }),
        promoInput
      );
    } else {
      // اگر کد پاک شد، دوباره اینپوت برگرده
      const pill = document.getElementById("promo-pill");
      if (pill) {
        inputRow.replaceChild(promoInput, pill);
      }
    }
  }

  return wrapper;
}