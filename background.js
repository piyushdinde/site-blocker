// Site Blocker - Background Service Worker
// Uses declarativeNetRequest for native-level blocking (zero JS overhead).

const BLOCKED_PAGE = chrome.runtime.getURL("blocked.html");

// Rebuild all blocking rules from the stored site list.
async function syncRules() {
  const { blockedSites = [] } = await chrome.storage.local.get("blockedSites");

  // Remove every existing dynamic rule first.
  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  const removeIds = existing.map((r) => r.id);

  // Build one redirect rule per domain (IDs start at 1).
  const addRules = blockedSites.map((domain, i) => ({
    id: i + 1,
    priority: 1,
    action: {
      type: "redirect",
      redirect: { url: BLOCKED_PAGE + "?site=" + encodeURIComponent(domain) }
    },
    condition: {
      requestDomains: [domain],
      resourceTypes: ["main_frame"]
    }
  }));

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: removeIds,
    addRules
  });
}

// Re-sync whenever storage changes (popup adds/removes a site).
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.blockedSites) {
    syncRules();
  }
});

// Sync on install / update / browser start.
chrome.runtime.onInstalled.addListener(syncRules);
chrome.runtime.onStartup.addListener(syncRules);

// Fallback: catch any blocked site that slips past declarativeNetRequest.
chrome.webNavigation.onCommitted.addListener(async (details) => {
  if (details.frameId !== 0) return; // only main frame
  const url = details.url;
  if (!url || !url.startsWith("http")) return;

  try {
    const hostname = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    const { blockedSites = [] } = await chrome.storage.local.get("blockedSites");
    if (blockedSites.includes(hostname)) {
      chrome.tabs.update(details.tabId, {
        url: BLOCKED_PAGE + "?site=" + encodeURIComponent(hostname)
      });
    }
  } catch {}
});
