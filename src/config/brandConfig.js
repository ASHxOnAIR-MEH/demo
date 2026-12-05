/**
 * CENTRALIZED WHITE-LABEL BRAND CONFIGURATION
 * -------------------------------------------------------------------------
 * Swap any value below to rebrand this entire store for a new clothing client
 * in under 5 minutes. No hardcoded store names or locations exist in the UI.
 */

export const brandConfig = {
  // 1. Core Brand Identity
  brandName: "YOUR BRAND NAME",
  logoBadgeText: "YOUR LOGO",
  logoMonogram: "YB",
  tagline: "Your Brand Tagline — Everyday Fashion for Men, Women & Kids",
  foundedYear: "2026",

  // 2. Theme Colors (Injected as CSS variables on app mount)
  theme: {
    brandPrimary: "#B8731E", // Warm Gold/Accent — swap to client's primary hex
    brandPrimaryHover: "#9A5E14",
    brandDark: "#111111", // Charcoal headers, buttons, footer
    bgSurface: "#FAF9F6", // Soft off-white editorial background
    bgCard: "#FFFFFF", // Crisp white product cards
    badgeSave: "#1E7E34", // Discount & savings pills
  },

  // 3. Store Location & Google Map
  storeAddress: "YOUR STORE ADDRESS, Street Name, City, State – PINCODE",
  googleMap: {
    label: "YOUR GOOGLE MAP",
    buttonText: "Open Your Map Location",
    // Replace with client's Google Maps share URL & embed iframe URL
    directionsUrl: "https://maps.google.com/?q=YOUR+STORE+ADDRESS",
    embedUrl: "", // Optional: paste Google Maps Embed iframe src here when ready
  },

  // 4. Opening Hours
  openingHours: {
    weekdays: "Mon – Sat: YOUR OPENING HOURS (e.g., 9:00 AM – 9:00 PM)",
    sunday: "Sunday: YOUR SUNDAY HOURS (e.g., 10:00 AM – 8:00 PM)",
  },

  // 5. Contact & Social Links
  contact: {
    phoneDisplay: "+91 XXXXX XXXXX",
    whatsappNumber: "91XXXXXXXXXX", // 10-12 digits without '+' for wa.me links
    whatsappPlaceholderLabel: "YOUR WHATSAPP NUMBER",
    email: "orders@yourbrandname.com",
    instagramHandle: "@your_brand_handle",
    instagramUrl: "https://instagram.com/your_brand_handle",
    instagramLabel: "YOUR INSTAGRAM LINK",
    facebookUrl: "https://facebook.com/your_brand_page",
    facebookLabel: "YOUR FACEBOOK",
  },

  // 6. Announcement Bar & Trust Strip
  announcementItems: [
    "Free Shipping above ₹999",
    "Cash on Delivery Available",
    "New Arrivals Every Week",
    "Pan-India Delivery",
  ],
  freeShippingThresholdInr: 999,
  shippingFeeInr: 79,

  // 7. Google Database (Google Sheets + Apps Script Web App URL)
  // Leave empty ("") to run in instant Demo Mode using the 16 seed products & 4 reels.
  // Paste your deployed Apps Script Web App URL to connect live Google Sheets!
  googleDatabase: {
    appsScriptUrl: "",
  },

  // 8. Client Pitch & Order-Taking Module (For Selling This Website)
  // Set enabled: false once a client purchases the store!
  demoPitch: {
    enabled: true,
    ribbonText: "Live Demo Preview — Want this website for YOUR BRAND?",
    badgeText: "Order This Website",
    agencyWhatsappNumber: "91XXXXXXXXXX", // Your agency/developer WhatsApp number
    agencyName: "Your Web Studio",
    availablePlans: [
      "Google Sheets Connected Store (Starter)",
      "Custom Domain + Brand Setup (Pro)",
      "Custom Domain + Payment Gateway + Automation (Enterprise)",
    ],
  },
};

export default brandConfig;
