import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { addressStore } from "../../utils/AddresStore.js";

export function AddAddressPage() {
  const container = El({
    element: "div",
    className: "min-h-screen bg-white flex flex-col p-4 gap-4",
  });

  container.appendChild(
    El({
      element: "h2",
      innerText: "Add New Address",
      className: "text-lg font-bold mb-4",
    })
  );

  // فیلدهای فرم
  const labelInput = El({
    element: "input",
    placeholder: "Label (e.g. Home, Office)",
    className: "border rounded-lg px-3 py-2 w-full",
  });

  const detailInput = El({
    element: "input",
    placeholder: "Address detail",
    className: "border rounded-lg px-3 py-2 w-full",
  });

  container.appendChild(labelInput);
  container.appendChild(detailInput);

  // دکمه ذخیره
  container.appendChild(
    El({
      element: "button",
      innerText: "Save Address",
      className: "w-full bg-black text-white rounded-full py-3 mt-4",
      eventListener: [
        {
          event: "click",
          callback: () => {
            const newAddress = {
              id: Date.now(),
              label: labelInput.value,
              detail: detailInput.value,
            };

            // اضافه کردن به لیست آدرس‌ها در استور
            addressStore.addAddress(newAddress);

            // برگشت به لیست آدرس‌ها
            router.navigate("/shipping");
          },
        },
      ],
    })
  );

  return container;
}