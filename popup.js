// Site Blocker - Popup script

const listEl = document.getElementById("site-list");
const emptyEl = document.getElementById("empty-msg");
const errorEl = document.getElementById("error-msg");
const form = document.getElementById("add-form");
const input = document.getElementById("site-input");

const currentSiteEl = document.getElementById("current-site");
const currentNaEl = document.getElementById("current-na");
const currentDomainEl = document.getElementById("current-domain");
const toggleBtn = document.getElementById("toggle-block-btn");

let currentDomain = null; // domain of the active tab
let currentTabId = null;

// ---- helpers ----

function sanitizeDomain(raw) {
  let d = raw.trim().toLowerCase();
  try {
    if (d.startsWith("http://") || d.startsWith("https://")) {
      d = new URL(d).hostname;
    }
  } catch {
    // not a valid URL, treat as-is
  }
  d = d.replace(/^www\./, "");
  d = d.split("/")[0];
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(d)) {
    return null;
  }
  return d;
}

function extractDomain(url) {
  try {
    const hostname = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return hostname;
  } catch {
    return null;
  }
}

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
}

function clearError() {
  errorEl.classList.add("hidden");
}

// ---- storage ----

async function getList() {
  const { blockedSites = [] } = await chrome.storage.local.get("blockedSites");
  return blockedSites;
}

async function saveList(sites) {
  await chrome.storage.local.set({ blockedSites: sites });
}

// ---- current site section ----

function renderToggle(isBlocked) {
  if (isBlocked) {
    toggleBtn.textContent = "Unblock website";
    toggleBtn.className = "toggle-btn unblock";
  } else {
    toggleBtn.textContent = "Block website";
    toggleBtn.className = "toggle-btn block";
  }
}

async function initCurrentSite() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.url) {
    currentNaEl.classList.remove("hidden");
    return;
  }

  const domain = extractDomain(tab.url);
  // Only show for real websites (not chrome://, extension pages, etc.)
  if (!domain || tab.url.startsWith("chrome://") || tab.url.startsWith("chrome-extension://")) {
    currentNaEl.classList.remove("hidden");
    return;
  }

  currentDomain = domain;
  currentTabId = tab.id;
  currentDomainEl.textContent = domain;
  currentSiteEl.classList.remove("hidden");

  const sites = await getList();
  renderToggle(sites.includes(domain));
}

toggleBtn.addEventListener("click", async () => {
  if (!currentDomain) return;

  let sites = await getList();
  const isBlocked = sites.includes(currentDomain);

  if (isBlocked) {
    // Unblock
    sites = sites.filter((s) => s !== currentDomain);
    await saveList(sites);
    renderToggle(false);
    render(sites);
  } else {
    // Block and redirect the current tab immediately
    sites.push(currentDomain);
    await saveList(sites);
    renderToggle(true);
    render(sites);

    // Redirect the active tab to the blocked page
    const blockedUrl =
      chrome.runtime.getURL("blocked.html") +
      "?site=" +
      encodeURIComponent(currentDomain);
    chrome.tabs.update(currentTabId, { url: blockedUrl });
  }
});

// ---- list rendering ----

function render(sites) {
  listEl.innerHTML = "";
  emptyEl.classList.toggle("hidden", sites.length > 0);
  sites.forEach((domain) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = domain;

    const btn = document.createElement("button");
    btn.textContent = "\u00d7";
    btn.title = "Unblock";
    btn.addEventListener("click", () => removeSite(domain));

    li.appendChild(span);
    li.appendChild(btn);
    listEl.appendChild(li);
  });
}

// ---- actions ----

async function addSite(domain) {
  const sites = await getList();
  if (sites.includes(domain)) {
    showError("Already blocked.");
    return;
  }
  sites.push(domain);
  await saveList(sites);
  render(sites);

  // If we just blocked the current tab's domain, update the toggle & redirect
  if (domain === currentDomain && currentTabId) {
    renderToggle(true);
    const blockedUrl =
      chrome.runtime.getURL("blocked.html") +
      "?site=" +
      encodeURIComponent(domain);
    chrome.tabs.update(currentTabId, { url: blockedUrl });
  }
}

async function removeSite(domain) {
  let sites = await getList();
  sites = sites.filter((s) => s !== domain);
  await saveList(sites);
  render(sites);

  // Update toggle if we just unblocked the current site
  if (domain === currentDomain) {
    renderToggle(false);
  }
}

// ---- events ----

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();
  const domain = sanitizeDomain(input.value);
  if (!domain) {
    showError("Enter a valid domain (e.g. facebook.com).");
    return;
  }
  await addSite(domain);
  input.value = "";
  input.focus();
});

// ---- init ----

async function init() {
  const sites = await getList();
  render(sites);
  await initCurrentSite();
}

init();
