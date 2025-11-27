import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { ConfirmationModal } from "./ConfirmationPage.js";

export function PaymentPage() {
  const container = El({
    element: "div",
    className: "p-6 flex flex-col gap-4",
  });

  const paymentMethods = [
    { id: "wallet", label: "My Wallet", subtitle: "$9.379", icon: "wallet.svg" },
    { id: "paypal", label: "PayPal", icon: "paypal.svg" },
    { id: "google", label: "Google Pay", icon: "google.svg" },
    { id: "apple", label: "Apple Pay", icon: "apple.svg" },
    { id: "card", label: "Mastercard ending in 4679", icon: "mastercard.svg" },
  ];

  let selectedMethod = "wallet";

  // Header
  container.appendChild(
    El({
      element: "div",
      className: "flex gap-4 items-center",
      children: [
        El({
          element: "img",
          src: "back.png", // 👈 SVG برگشت
          className: "w-6 cursor-pointer",
          eventListener: [
            { event: "click", callback: () => router.navigate("/checkout") },
          ],
        }),
        El({
          element: "div",
          innerText: "Payment Methods",
          className: "font-bold text-lg text-center",
        }),
      ],
    })
  );

  container.appendChild(
    El({
      element: "p",
      innerText: "Select the payment method you want to use",
      className: "text-sm text-gray-500",
    })
  );

  // لیست گزینه‌ها
  const methodList = El({
    element: "div",
    className: "flex flex-col gap-2",
    children: paymentMethods.map((method) =>
      El({
        element: "label",
        className:
          "bg-white rounded-lg shadow-sm p-4 flex items-center justify-between cursor-pointer",
        children: [
          El({
            element: "div",
            className: "flex items-center gap-3",
            children: [
              El({
                element: "img",
                src: method.icon, // 👈 SVG آیکون
                className: "w-6 h-6",
              }),
              El({
                element: "div",
                children: [
                  El({
                    element: "p",
                    innerText: method.label,
                    className: "font-semibold text-sm",
                  }),
                  method.subtitle &&
                    El({
                      element: "p",
                      innerText: method.subtitle,
                      className: "text-xs text-gray-500",
                    }),
                ],
              }),
            ],
          }),
          El({
            element: "input",
            type: "radio",
            name: "payment",
            checked: method.id === selectedMethod,
            className: "custom-radio w-5 h-5",

            eventListener: [
              {
                event: "change",
                callback: () => {
                  selectedMethod = method.id;
                },
              },
            ],
          }),
        ],
      })
    ),
  });

  container.appendChild(methodList);

  // دکمه پایین صفحه
  const confirmButton = El({
    element: "button",
    innerText: "Confirm Payment",
    className:
      "fixed bottom-4 left-4 right-4 font-bold bg-black text-white rounded-full py-3 shadow-lg z-50",
    eventListener: [
      {
        event: "click",
        callback: () => {
          console.log("Selected payment method:", selectedMethod);
        document.body.appendChild(ConfirmationModal());
        },
      },
    ],
  });

  container.appendChild(confirmButton);

  return container;
}