import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
export function ConfirmationModal() {
  return El({
    element: "div",
    className:
      "fixed inset-0 z-50 flex items-center justify-center ", // 
      style: "background-color: rgba(0,0,0,0.3);",
    children: [
      El({
        element: "div",
        className:
          "bg-white rounded-xl p-6 w-[90%] max-w-md flex flex-col items-center",
        children: [
          El({
            element: "div",
            className:
              "  flex items-center justify-center mb-4",
            children: [
              El({
                element: "img",
                src: "payment-confirm.jpg", // 👈 آیکون سبد خرید
                className: "w-50 ",
              }),
            ],
          }),
          El({
            element: "h2",
            innerText: "Order Successful!",
            className: "text-lg font-bold mb-1",
          }),
          El({
            element: "p",
            innerText: "You have successfully made order",
            className: "text-sm text-gray-500 mb-6 text-center",
          }),
          El({
            element: "button",
            innerText: "View Order",
            className:
              "w-full font-bold bg-black text-white rounded-full py-3 mb-3",
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate("/orders"),
              },
            ],
          }),
          El({
            element: "button",
            innerText: "View E-Receipt",
            className:
              "w-full font-bold bg-gray-200 text-black rounded-full py-3",
            eventListener: [
              {
                event: "click",
                callback: () => router.navigate("/receipt"),
              },
            ],
          }),
        ],
      }),
    ],
  });
}