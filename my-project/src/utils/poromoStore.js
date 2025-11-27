import { store } from "./store.js";

export const promoStore = {
  // گرفتن کد تخفیف
  getPromo() {
    return store.getState("promoCode");
  },

  // ذخیره کد تخفیف
  setPromo(code) {
    store.setState("promoCode", code);
  },

  // حذف کد تخفیف
  clearPromo() {
    store.setState("promoCode", null);
  },
};