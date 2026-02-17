// Runs on every page at document_start (before anything renders).
// Checks if this site is blocked and redirects if so.
(async () => {
  const hostname = location.hostname.toLowerCase().replace(/^www\./, "");
  const { blockedSites = [] } = await chrome.storage.local.get("blockedSites");
  if (blockedSites.includes(hostname)) {
    window.stop();
    location.replace(
      chrome.runtime.getURL("blocked.html") + "?site=" + encodeURIComponent(hostname)
    );
  }
})();
