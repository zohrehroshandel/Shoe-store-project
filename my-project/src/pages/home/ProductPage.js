import { El } from "../../utils/el.js";

export function ProductPage(params) {
  const productId = params.id;

  const container = El({
    element: "div",
    className: "p-4",
    children: [
      El({ element: "h2", innerText: `Product ID: ${productId}` }),
      // اینجا fetch کن و جزئیات محصول رو نشون بده
    ],
  });

  return container;
}