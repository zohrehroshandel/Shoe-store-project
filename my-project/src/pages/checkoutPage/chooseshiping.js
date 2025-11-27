import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { shippingStore } from "../../utils/shipingStore.js";

export function ChooseShippingPage() {
  const container = El({
    element: "div",
    className: "min-h-screen bg-white flex flex-col p-4 gap-4",
  });

  // هدر با دکمه بازگشت
  container.appendChild(
    El({
      element: "div",
      className: "flex items-center gap-3 mb-4",
      children: [
        El({
          element: "img",
          src: "back.png",
          className: "w-6 h-6 cursor-pointer",
          eventListener: [
            { event: "click", callback: () => router.navigate("/checkout") },
          ],
        }),
        El({
          element: "h2",
          innerText: "Choose Shipping Type",
          className: "text-lg font-bold",
        }),
      ],
    })
  );

  // گرفتن گزینه‌ها از استور
  const options = shippingStore.getOptions();
options.forEach(option => {
  const box = El({
    element: "div",
    className:
      "bg-white rounded-lg shadow-sm p-4 flex items-center justify-between border cursor-pointer",
    children: [
      // سمت چپ: آیکون + توضیحات
      El({
        element: "div",
        className: "flex items-center gap-4",
        children: [
          El({ element: "img", src: option.icon, className: "w-7 h-7" }),
          El({
            element: "div",
            children: [
              El({
                element: "p",
                innerText: option.label,
                className: "font-semibold",
              }),
              El({
                element: "p",
                innerText: `Estimated: ${option.estimate}`,
                className: "text-xs text-gray-500",
              }),
            ],
          }),
        ],
      }),

      // سمت راست: رادیو باتن + قیمت
      El({
        element: "div",
        className: "flex items-center gap-2",
        children: [
          El({
            element: "p",
            innerText: option.price,
            className: "text-sm font-semibold text-gray-700",
          }),
          El({
            element: "input",
            type: "radio",
            name: "shippingOption",
            value: option.id,
            className: "w-4 h-4 accent-black cursor-pointer",
            eventListener: [
              {
                event: "change",
                callback: () => {
                  shippingStore.setSelected(option); // ذخیره انتخاب
                },
              },
            ],
          }),
        ],
      }),
    ],
  });

  container.appendChild(box);
});

  // دکمه Apply پایین صفحه
  container.appendChild(
    El({
      element: "button",
      innerText: "Apply",
      className:
        "bg-black text-white rounded-full py-3 fixed bottom-4 left-4 right-4",
      eventListener: [
        { event: "click", callback: () => router.navigate("/checkout") },
      ],
    })
  );

  return container;
}