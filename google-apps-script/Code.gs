/**
 * GOOGLE APPS SCRIPT BACKEND (Code.gs)
 * -------------------------------------------------------------------------
 * Connects your White-Label Clothing Storefront to a Google Sheet with 4 tabs:
 *   1. Products
 *   2. Orders
 *   3. Reels
 *   4. Website_Inquiries
 *
 * SETUP:
 *   1. Create a new Google Sheet.
 *   2. Open Extensions -> Apps Script and paste this entire file.
 *   3. Run `setupSheets()` once to auto-create all 4 tabs and column headers.
 *   4. Click Deploy -> New deployment -> Web app:
 *        - Execute as: Me
 *        - Who has access: Anyone
 *   5. Copy the Web App URL into `src/config/brandConfig.js` -> `googleDatabase.appsScriptUrl`.
 */

const TABS = {
  PRODUCTS: "Products",
  ORDERS: "Orders",
  REELS: "Reels",
  INQUIRIES: "Website_Inquiries",
};

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const schema = {
    [TABS.PRODUCTS]: [
      "id",
      "sku",
      "title",
      "category",
      "sub_category",
      "mrp_inr",
      "sale_price_inr",
      "discount_percent",
      "sizes_available",
      "stock_qty",
      "is_new_launch",
      "is_bestseller",
      "image_url_1",
      "image_url_2",
      "description",
      "rating",
      "status",
    ],
    [TABS.ORDERS]: [
      "order_id",
      "timestamp",
      "customer_name",
      "phone",
      "address",
      "pincode",
      "items_json",
      "total_inr",
      "payment_method",
      "order_status",
    ],
    [TABS.REELS]: [
      "reel_id",
      "video_url",
      "thumbnail_url",
      "linked_product_id",
      "caption",
    ],
    [TABS.INQUIRIES]: [
      "timestamp",
      "owner_name",
      "brand_name",
      "whatsapp",
      "instagram_url",
      "city",
      "notes",
    ],
  };

  Object.keys(schema).forEach((tabName) => {
    let sheet = ss.getSheetByName(tabName);
    if (!sheet) {
      sheet = ss.insertSheet(tabName);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(schema[tabName]);
      sheet.getRange(1, 1, 1, schema[tabName].length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
  });
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "catalog";

  if (action === "catalog") {
    const products = readSheetAsObjects(TABS.PRODUCTS).filter(
      (p) => !p.status || String(p.status).toLowerCase() === "active"
    );
    const reels = readSheetAsObjects(TABS.REELS);
    return jsonResponse({ ok: true, products, reels });
  }

  return jsonResponse({ ok: true, message: "White-Label Store API active" });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const body = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (body.action === "createOrder") {
      const sheet = ss.getSheetByName(TABS.ORDERS);
      sheet.appendRow([
        body.order_id || "ORD-" + Date.now(),
        body.timestamp || new Date().toISOString(),
        body.customer_name || "",
        body.phone || "",
        body.address || "",
        body.pincode || "",
        typeof body.items_json === "string"
          ? body.items_json
          : JSON.stringify(body.items_json || []),
        Number(body.total_inr) || 0,
        body.payment_method || "COD",
        body.order_status || "Pending",
      ]);
      return jsonResponse({ ok: true, order_id: body.order_id });
    }

    if (body.action === "createInquiry") {
      const sheet = ss.getSheetByName(TABS.INQUIRIES);
      sheet.appendRow([
        body.timestamp || new Date().toISOString(),
        body.owner_name || "",
        body.brand_name || "",
        body.whatsapp || "",
        body.instagram_url || "",
        body.city || "",
        body.notes || "",
      ]);
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function readSheetAsObjects(tabName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(tabName);
  if (!sheet || sheet.getLastRow() < 2) return [];

  const values = sheet.getDataRange().getValues();
  const headers = values[0].map((h) => String(h).trim());

  return values.slice(1).map((row) => {
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = row[idx];
    });
    return obj;
  });
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
