const params = new URLSearchParams(window.location.search);
const site = params.get("site");
if (site) {
  document.getElementById("domain").textContent = site;
}

// Track and display daily block attempts.
(async () => {
  const today = new Date().toISOString().slice(0, 10);
  const { blockStats = {} } = await chrome.storage.local.get("blockStats");

  // Reset if it's a new day.
  if (blockStats.date !== today) {
    blockStats.date = today;
    blockStats.count = 0;
  }

  blockStats.count += 1;
  await chrome.storage.local.set({ blockStats });

  const statsEl = document.getElementById("stats");
  const n = blockStats.count;
  statsEl.textContent = n === 1
    ? "You\u2019ve been redirected 1 time today."
    : `You\u2019ve been redirected ${n} times today.`;
  statsEl.classList.remove("hidden");
})();
