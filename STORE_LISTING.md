# Chrome Web Store Listing Content

## Extension Name
Site Blocker

## Short Description (max 132 characters)
Block distracting websites instantly. No limits, no ads, no data collection. Stay focused and productive.

## Detailed Description
Site Blocker is a free, lightweight Chrome extension that blocks distracting websites with zero limits.

Unlike other blockers that cap you at 3 sites or push a premium plan, Site Blocker lets you block as many sites as you want — completely free.

HOW IT WORKS
- Click the extension icon on any website and tap "Block website" to block it instantly
- Or type any domain manually in the popup
- Blocked sites are redirected before the page even loads
- See how many times you've been redirected today with the built-in block counter

WHY SITE BLOCKER?
- No limits — block unlimited websites
- Instant blocking — uses Chrome's native network layer, not JavaScript hacks
- 100% private — no accounts, no servers, no analytics, no data leaves your browser
- Lightweight — under 10KB, no background processes draining your battery
- Simple — one-click to block, one-click to unblock

PERMISSIONS EXPLAINED
- Storage: saves your blocked sites list locally
- DeclarativeNetRequest: registers blocking rules with Chrome
- ActiveTab: reads the current tab URL when you open the popup
- Tabs: redirects the tab when you block a site
- Host permissions: required to block any domain you choose

Your data stays on your device. Always.

## Category
Productivity

## Language
English

## Website
https://pd281994.github.io/site-blocker/

## Privacy Policy URL
https://pd281994.github.io/site-blocker/privacy.html

---

## Screenshots Needed (1280x800 or 640x400)

### Screenshot 1: Popup with blocked sites
- Open the extension on any website
- Have 3-4 sites in the blocked list
- Capture the popup showing the "Block website" button + list

### Screenshot 2: Blocked page
- Navigate to a blocked site
- Capture the full-page blocked screen with the counter showing

### Screenshot 3: Quick block in action
- Be on a site like twitter.com
- Open the popup showing the domain and "Block website" button

### How to capture Chrome extension popup:
1. Open the popup by clicking the extension icon
2. Right-click the popup → Inspect
3. In DevTools, press Cmd+Shift+P → type "screenshot" → select "Capture screenshot"

---

## Promotional Images (optional but recommended)

### Small Tile (440x280)
- Dark background (#1a1a2e)
- "Site Blocker" text with the red accent (#e94560)
- Tagline: "Block distractions. Stay focused."

### Marquee (1400x560)
- Same theme, wider format
- Show a mockup of the popup alongside the tagline

---

## Permission Justifications (for submission form)

| Permission | Justification |
|---|---|
| storage | Stores the user's blocked sites list locally in chrome.storage.local. No data is transmitted externally. |
| declarativeNetRequest | Registers dynamic redirect rules to block user-specified domains at the network layer. |
| activeTab | Reads the URL of the currently active tab when the user opens the extension popup, to enable one-click blocking. |
| tabs | Redirects the active tab to the extension's blocked page when the user blocks a site. |
| host_permissions (<all_urls>) | Required by declarativeNetRequest to match and redirect requests to any domain the user chooses to block. |
