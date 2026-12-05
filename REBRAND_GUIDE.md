# Quick Rebrand Guide (5-Step Client Launch Checklist)

Use this checklist to turn this white-label demo into a live storefront for any new clothing brand client in under 5 minutes.

## Step 1: Update Brand Identity & Contact Details
Open `src/config/brandConfig.js` and replace the white-label placeholders:
- `brandName`, `logoBadgeText`, `tagline`
- `storeAddress`, `googleMap.directionsUrl`, `googleMap.embedUrl`
- `openingHours.weekdays` & `openingHours.sunday`
- `contact.phoneDisplay`, `contact.whatsappNumber`, `contact.email`, `contact.instagramHandle`, `contact.instagramUrl`

## Step 2: Swap Client Brand Colors
In `src/config/brandConfig.js` -> `theme`:
- Set `brandPrimary` to the client's primary hex color (default `#B8731E`).
- All buttons, badges, accents, and highlights update automatically via CSS variables.

## Step 3: Set Up the Google Sheet Database
1. Create a new Google Sheet.
2. Go to **Extensions -> Apps Script**, paste the contents of `google-apps-script/Code.gs`, and save.
3. Run the `setupSheets()` function once from the Apps Script editor to auto-create the 4 tabs (`Products`, `Orders`, `Reels`, `Website_Inquiries`) with column headers.
4. Add the client's products to the `Products` tab and reels to the `Reels` tab.

## Step 4: Connect the Apps Script Web App URL
1. In Apps Script, click **Deploy -> New deployment -> Web app**.
2. Set **Execute as:** `Me` and **Who has access:** `Anyone`.
3. Copy the Web App URL and paste it into `src/config/brandConfig.js` -> `googleDatabase.appsScriptUrl`.

## Step 5: Disable the Demo Pitch Bar (When Client Buys)
In `src/config/brandConfig.js` -> `demoPitch`:
- Set `enabled: false` to hide the top pitch ribbon and floating `"Order This Website"` button.
- Run `npm run build` and deploy `dist/` to Vercel, Netlify, or Cloudflare Pages!
