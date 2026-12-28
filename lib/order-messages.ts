import { SHOW_PRICES } from "./config";
import { money } from "./format";
import type { TFn } from "./i18n";
import type { Key } from "./i18n";
import type { Order, OrderItem } from "./types";

type Line = Pick<OrderItem, "name" | "quantity" | "size" | "color" | "price">;

const lines = (items: Line[], t: TFn, prices = true) =>
  items
    .map((i) => {
      const meta = [i.size && t("cart.size", { s: i.size }), i.color].filter(Boolean).join(", ");
      return `• ${i.name} ×${i.quantity}${meta ? ` (${meta})` : ""}${prices ? ` — ${money(i.price * i.quantity)}` : ""}`;
    })
    .join("\n");

/** Message the CUSTOMER sends to the store right after ordering (in the customer's language). */
export function customerToStoreMessage(o: Pick<Order, "order_number" | "customer_name" | "total" | "address" | "city">, items: Line[], t: TFn) {
  return [
    t("oc.waHello", { n: o.order_number }),
    "",
    lines(items, t, SHOW_PRICES),
    "",
    SHOW_PRICES ? t("oc.waTotal", { total: money(o.total) }) : t("oc.waAskTotal"),
    t("oc.waName", { name: o.customer_name }),
    t("oc.waDeliver", { address: o.address, city: o.city }),
    "",
    t("oc.waClose"),
  ].join("\n");
}

/** Message the STORE (admin) sends to the customer — written in the language the customer ordered in.
 *  Always includes prices: this is where the customer gets their total while prices are hidden on the site. */
export function storeToCustomerMessage(o: Order, items: Line[], t: TFn) {
  return [
    t("wa.storeHello", { name: o.customer_name }),
    "",
    t("wa.storeRegarding", { n: o.order_number }),
    t(`status.msg.${o.status}` as Key),
    "",
    lines(items, t),
    "",
    t("wa.storeTotal", { total: money(o.total), method: o.payment_method === "cod" ? t("wa.cod") : o.payment_method }),
    "",
    t("wa.storeThanks"),
  ].join("\n");
}
