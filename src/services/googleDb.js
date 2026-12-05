import brandConfig from "../config/brandConfig";
import { SEED_PRODUCTS, SEED_REELS } from "../data/seedData";

/**
 * Fetches catalog products & reels from Google Apps Script Web App.
 * Falls back cleanly to SEED_PRODUCTS / SEED_REELS in Demo Mode.
 */
export async function fetchStoreCatalog() {
  const url = brandConfig.googleDatabase.appsScriptUrl?.trim();

  if (!url) {
    // Brief simulated network delay so skeleton loaders are visible in Demo Mode
    await new Promise((r) => setTimeout(r, 450));
    return {
      products: SEED_PRODUCTS,
      reels: SEED_REELS,
      source: "demo-seed",
    };
  }

  try {
    const res = await fetch(`${url}?action=catalog`, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const products = Array.isArray(data.products) && data.products.length > 0
      ? data.products.map(normalizeSheetProduct)
      : SEED_PRODUCTS;

    const reels = Array.isArray(data.reels) && data.reels.length > 0
      ? data.reels
      : SEED_REELS;

    return { products, reels, source: "google-sheets" };
  } catch (err) {
    console.warn("Google Sheets fetch failed, using demo seed data:", err);
    return {
      products: SEED_PRODUCTS,
      reels: SEED_REELS,
      source: "demo-fallback",
    };
  }
}

function normalizeSheetProduct(row) {
  const sizesRaw = row.sizes_available;
  const sizes = Array.isArray(sizesRaw)
    ? sizesRaw
    : String(sizesRaw || "S,M,L,XL")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  return {
    ...row,
    mrp_inr: Number(row.mrp_inr) || 999,
    sale_price_inr: Number(row.sale_price_inr) || 499,
    discount_percent: Number(row.discount_percent) || 0,
    stock_qty:
      row.stock_qty !== undefined && row.stock_qty !== ""
        ? Number(row.stock_qty)
        : 10,
    rating: Number(row.rating) || 4.5,
    is_new_launch: row.is_new_launch === true || String(row.is_new_launch).toUpperCase() === "TRUE",
    is_bestseller: row.is_bestseller === true || String(row.is_bestseller).toUpperCase() === "TRUE",
    is_combo: row.is_combo === true || String(row.is_combo).toUpperCase() === "TRUE",
    sizes_available: sizes,
  };
}

/**
 * Logs a customer order to the `Orders` tab in Google Sheets.
 */
export async function submitOrderToSheet(orderPayload) {
  const url = brandConfig.googleDatabase.appsScriptUrl?.trim();
  const orderId = `ORD-${Date.now().toString().slice(-6)}`;

  const payload = {
    action: "createOrder",
    order_id: orderId,
    timestamp: new Date().toISOString(),
    ...orderPayload,
  };

  if (!url) {
    return { ok: true, mode: "demo", order_id: orderId };
  }

  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { ok: true, mode: "google-sheets", order_id: orderId };
  } catch (err) {
    console.error("Order submission error:", err);
    return { ok: false, mode: "error", order_id: orderId, error: err.message };
  }
}

/**
 * Logs a client pitch / "Order This Website" lead to `Website_Inquiries` tab.
 */
export async function submitWebsiteInquiry(inquiryPayload) {
  const url = brandConfig.googleDatabase.appsScriptUrl?.trim();

  const payload = {
    action: "createInquiry",
    timestamp: new Date().toISOString(),
    ...inquiryPayload,
  };

  if (!url) {
    return { ok: true, mode: "demo" };
  }

  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { ok: true, mode: "google-sheets" };
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return { ok: false, mode: "error", error: err.message };
  }
}
