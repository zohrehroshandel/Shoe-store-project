import { store } from "./store.js";

store.setState("shippingOptions", [
  {
    id: 1,
    label: "Economy",
    estimate: "Dec 20–23",
    price: "$10",
    icon: "economy.svg",
  },
  {
    id: 2,
    label: "Regular",
    estimate: "Dec 20–22",
    price: "$15",
    icon: "regular.svg",
  },
  {
    id: 3,
    label: "Cargo",
    estimate: "Dec 19–20",
    price: "$20",
    icon: "cargo.svg",
  },
  {
    id: 4,
    label: "Express",
    estimate: "Dec 18–19",
    price: "$30",
    icon: "express.svg",
  },
]);

export const shippingStore = {
  getOptions() {
    return store.getState("shippingOptions") || [];
  },
  setSelected(option) {
    store.setState("selectedShippingType", option);
  },
  getSelected() {
    return store.getState("selectedShippingType");
  },
};