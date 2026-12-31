export const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || "PKR";
/**
 * Prices are hidden from shoppers for now (until the real product photos are in).
 * Set to true to show them again everywhere: cards, product pages, bag, checkout, tracking, messages.
 * The admin panel always shows prices.
 */
export const SHOW_PRICES: boolean = false;
/**
 * Shows a popup, once per visit, saying the listed items are samples.
 * Set to false when the real collection is in the shop.
 */
export const SHOW_SAMPLE_NOTICE: boolean = true;
/**
 * While false, no orders can be placed: the bag and checkout page say so, and the server refuses orders.
 * Set to true when the real collection is in the shop.
 */
export const CHECKOUT_OPEN: boolean = false;
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const hasSupabase = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
export const hasServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

export const DEFAULT_SETTINGS = {
  store_name: "Anaya Abayas",
  whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923042525475",
  shipping_fee: 250,
  free_shipping_over: 15000,
  announcement:
    "Complimentary shipping on orders over PKR 15,000 · Cash on delivery available",
  contact_email: "hello@anaya.store",
  instagram: "anaya.abayas",
  address: "Near Darbar Noor Shah Bukhari, Ahmedpur East, District Bahawalpur, Punjab, Pakistan",
  phones: "03154043456, 03042525475",
  announcement_ur: "PKR 15,000 سے زائد کے آرڈر پر شپنگ مفت · کیش آن ڈیلیوری دستیاب",
  address_ur: "نزد دربار نور شاہ بخاری، احمد پور شرقیہ، ضلع بہاولپور، پنجاب، پاکستان",
};
