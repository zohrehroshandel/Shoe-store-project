import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { addressStore } from "../../utils/AddresStore.js";

export function ShippingPage() {
  const addresses = addressStore.getAddresses(); // 👈 گرفتن لیست از استور
  let selectedId = addresses.find(a => a.default)?.id || addresses[0]?.id;

  const container = El({
    element: "div",
    className: "min-h-screen bg-white flex flex-col p-4 gap-4",
  });

  // عنوان + دکمه برگشت
  container.appendChild(
    El({
      element: "div",
      className: "flex items-center gap-3 mb-2",
      children: [
        El({
          element: "img",
          src: "back.png",
          className: "w-6 h-6 cursor-pointer",
          eventListener: [
            { event: "click", callback: () => router.navigate("/checkout") },
          ],
        }),
        El({ element: "h2", innerText: "Shipping Address", className: "text-lg font-bold" }),
      ],
    })
  );

  // لیست آدرس‌ها
  addresses.forEach(addr => {
    const radio = El({
      element: "input",
      type: "radio",
      name: "address",
      checked: addr.id === selectedId,
      className: "w-4 h-4 accent-black cursor-pointer",
      eventListener: [{ event: "change", callback: () => { selectedId = addr.id; } }],
    });

    const box = El({
      element: "div",
      className: "bg-white rounded-lg shadow-sm flex items-center justify-between p-3 border border-gray-200",
      children: [
        // آیکون لوکیشن
        El({
          element: "div",
          className: "rounded-full p-2 bg-gray-200",
          children: [El({ element: "img", src: "location.png", className: "w-5" })],
        }),
        // متن آدرس + رادیو
        El({
          element: "div",
          className: "flex items-center gap-3 flex-1 ml-3",
          children: [
            radio,
            El({
              element: "div",
              className: "flex flex-col gap-1",
              children: [
                El({
                  element: "p",
                  innerText: addr.label + (addr.default ? " (Default)" : ""),
                  className: "text-sm font-semibold",
                }),
                El({
                  element: "p",
                  innerText: addr.detail,
                  className: "text-xs text-gray-500",
                }),
              ],
            }),
          ],
        }),
        // دکمه حذف
        El({
          element: "img",
          src: "trash.png",
          className: "w-6 cursor-pointer",
          eventListener: [
            {
              event: "click",
              callback: () => {
                addressStore.removeAddress(addr.id); // 👈 حذف از استور
                router.navigate("/shipping"); // رفرش صفحه
              },
            },
          ],
        }),
      ],
    });

    container.appendChild(box);
  });

  // دکمه Add New Address
  container.appendChild(
    El({
      element: "button",
      innerText: "Add New Address",
      className: "w-full bg-gray-100 shadow-sm font-bold rounded-full py-4  mt-4",
      eventListener: [{ event: "click", callback: () => router.navigate("/add-address") }],
    })
  );

  // دکمه Apply
  container.appendChild(
    El({
      element: "button",
      innerText: "Apply",
      className: "w-full bg-black text-white rounded-full py-3 fixed bottom-4 left-0 px-4 ",
      eventListener: [
        {
          event: "click",
          callback: () => {
            const selectedAddress = addresses.find(a => a.id === selectedId);
            addressStore.setSelected(selectedAddress); // 👈 ذخیره انتخاب در استور
            router.navigate("/checkout");
          },
        },
      ],
    })
  );

  return container;
}