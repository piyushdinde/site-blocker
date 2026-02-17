# Site Blocker - Chrome Extension

## Overview
A lightweight Chrome extension (Manifest V3) that blocks distracting websites with no limits. Built as a free alternative to BlockSite without the 3-site cap.

## Architecture

### Files
- `manifest.json` - Manifest V3 config. Permissions: `storage`, `declarativeNetRequest`, `activeTab`, `tabs`, `<all_urls>`.
- `background.js` - Service worker. Syncs `declarativeNetRequest` dynamic rules from `chrome.storage.local`. Wakes only on install/startup/storage change — no persistent background process.
- `popup.html` / `popup.js` / `popup.css` - Extension popup UI.
- `blocked.html` / `blocked.js` / `blocked.css` - Page shown when a blocked site is visited.
- `icons/` - PNG icons (16, 48, 128px). Generated via pure Python script (no PIL dependency).

### How blocking works
- Uses Chrome's `declarativeNetRequest` API — rules are evaluated natively by Chrome's network layer before requests are made. Zero JS runtime overhead during browsing.
- One dynamic redirect rule per blocked domain. Redirects `main_frame` requests to `blocked.html?site=<domain>`.
- Rules are rebuilt every time `blockedSites` changes in `chrome.storage.local`.

### User flows
1. **Quick block from current tab**: Open a website → click extension icon → tap "Block website" → tab redirects to blocked page instantly.
2. **Revisit blocked site**: `declarativeNetRequest` catches it before the page loads and shows the blocked screen.
3. **Manual add**: Type a domain in the input field → click "Block" → added to the list.
4. **Unblock**: Click x next to any site in the list, or click "Unblock website" when on that site's tab.

### Domain sanitization
- Strips protocol (`http://`, `https://`) and paths from pasted URLs.
- Removes leading `www.`.
- Validates against a strict domain regex.

## Key design decisions
- **No external dependencies** — zero network calls, no analytics, no third-party libraries.
- **Content Security Policy** on all HTML pages: `default-src 'self'; style-src 'self'`.
- **declarativeNetRequest over webRequest** — chosen for performance. Rules run in Chrome's native network stack, not in JS.
- **No limit on blocked sites** — uses dynamic rules (Chrome allows up to 5000 dynamic rules).

## Chrome Web Store publishing checklist
- [ ] Create developer account at https://chrome.google.com/webstore/devconsole ($5 one-time fee)
- [ ] Prepare store listing: name, description, screenshots (popup + blocked page)
- [ ] Create promotional images: small tile (440x280), marquee (1400x560) — optional but recommended
- [ ] Zip the extension directory (exclude `.git`, `CLAUDE.md`, and any dev files)
- [ ] Upload zip at the developer console
- [ ] Fill in privacy practices — this extension stores data locally only, no remote servers
- [ ] Justify permissions in the submission form:
  - `storage` — save blocked sites list locally
  - `declarativeNetRequest` — register URL blocking rules with Chrome
  - `activeTab` — read current tab URL when popup is opened
  - `tabs` — redirect current tab to blocked page on block action
  - `<all_urls>` — required by declarativeNetRequest to match any domain
- [ ] Submit for review (typically 1-3 business days)

## Development
- No build step. Load unpacked directly from this directory in `chrome://extensions/` with Developer mode on.
- Current version: `1.1.0` (set in `manifest.json`).
