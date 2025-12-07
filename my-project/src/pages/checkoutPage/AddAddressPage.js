import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { addressStore } from "../../utils/AddresStore.js";

export function AddAddressPage() {
  const container = El({
    element: "div",
    className: "min-h-screen bg-white flex flex-col p-4 gap-4",
  });

  // هدر با آیکون برگشت
  container.appendChild(
    El({
      element: "div",
      className: "flex items-center gap-3 mb-2",
      children: [
        El({
          element: "img",
          src: "back.png", // آیکون برگشت
          className: "w-6 h-6 cursor-pointer",
          eventListener: [
            { event: "click", callback: () => router.navigate("/checkout") },
          ],
        }),
        El({
          element: "h2",
          innerText: "Add New Address",
          className: "text-lg font-bold",
        }),
      ],
    })
  );

  // فیلد Label با آیکون
  const labelInput = El({
    element: "input",
    placeholder: "Label (e.g. Home, Office)",
    className: "border rounded-lg px-3 py-2 w-full",
  });

  const labelField = El({
    element: "div",
    className: "flex items-center gap-2",
    children: [
      El({ element: "img", src: "location.png", className: "w-5 h-5" }),
      labelInput,
    ],
  });

  // فیلد Detail با آیکون
  const detailInput = El({
    element: "input",
    placeholder: "Address detail",
    className: "border rounded-lg px-3 py-2 w-full",
  });

  const detailField = El({
    element: "div",
    className: "flex items-center gap-2",
    children: [
      El({ element: "img", src: "location.png", className: "w-5 h-5" }),
      detailInput,
    ],
  });

  container.appendChild(labelField);
  container.appendChild(detailField);

  // دکمه ذخیره
  container.appendChild(
    El({
      element: "button",
      innerText: "Save Address",
      className: "w-full bg-black text-white rounded-full py-3 mt-4 font-bold",
      eventListener: [
        {
          event: "click",
          callback: () => {
            const newAddress = {
              id: Date.now(),
              label: labelInput.value.trim(),
              detail: detailInput.value.trim(),
            };

            if (!newAddress.label || !newAddress.detail) {
              alert("Please fill in both fields.");
              return;
            }

            // ذخیره در استور
            addressStore.addAddress(newAddress);
            addressStore.setSelected(newAddress);

            // برگشت به checkout
            router.navigate("/checkout");
          },
        },
      ],
    })
  );

  return container;
}