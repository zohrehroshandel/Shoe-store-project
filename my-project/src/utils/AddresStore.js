// utils/addressStore.js
import { store } from "./store";

// مقدار اولیه آدرس‌ها
store.setState("addresses", [
  { id: 1, label: "Home", detail: "61480 Sunbrook Park, PC 5679", default: true },
  { id: 2, label: "Office", detail: "6993 Meadow Valley Terra, PC 3637" },
  { id: 3, label: "Apartment", detail: "21833 Clyde Gallagher, PC 4662" },
  { id: 4, label: "Parent's House", detail: "5259 Blue Bill Park, PC 4627" },
]);

// متدهای کمکی برای مدیریت آدرس‌ها
export const addressStore = {
  getAddresses() {
    return store.getState("addresses") || [];
  },

  addAddress(address) {
    const addresses = store.getState("addresses") || [];
    store.setState("addresses", [...addresses, address]);
  },

  removeAddress(id) {
    const addresses = store.getState("addresses") || [];
    store.setState("addresses", addresses.filter(a => a.id !== id));
  },

  setSelected(address) {
    store.setState("selectedShippingAddress", address);
  },

  getSelected() {
    return store.getState("selectedShippingAddress");
  },
};