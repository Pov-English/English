// Saves progress to a separate PRIVATE repository. It does nothing until you add a key.
const SYNC_URL = "https://api.github.com/repos/Pov-English/english-progress/contents/progress.json";
let syncTimer = null;
let syncQueue = Promise.resolve();
let syncMessage = "";

function syncStatus(text) {
  syncMessage = text;
  const node = document.getElementById("sync-status");
  if (node) node.textContent = text;
}

function syncData() {
  const data = { updated: new Date().toISOString(), streak: streak(), days: state.days,
    mistakes: state.mistakes, practice: state.practice, vocab: state.vocab, words: state.words, dates: state.dates };
  if (load("syncWriting") === "yes") {
    data.writing = {};
    WEEK.days.forEach((_, i) => { const text = load(`week1:day${i + 1}`); if (text) data.writing[i + 1] = text; });
  }
  return data;
}

async function upload() {
  const token = load("token");
  if (!token) return;
  syncStatus("Saving to GitHub…");
  const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
  try {
    // Never upload unless GitHub confirms that the repository is private.
    const repo = await fetch(SYNC_URL.split("/contents/")[0], { headers, cache: "no-store" });
    if (!repo.ok) throw repo.status;
    if (!(await repo.json()).private) throw "public";
    const old = await fetch(SYNC_URL, { headers, cache: "no-store" });
    if (!old.ok && old.status !== 404) throw old.status;
    const sha = old.ok ? (await old.json()).sha : undefined;
    const bytes = new TextEncoder().encode(JSON.stringify(syncData(), null, 2));
    const content = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(""));
    const result = await fetch(SYNC_URL, { method: "PUT", headers,
      body: JSON.stringify({ message: "Save progress", content, sha }) });
    if (!result.ok) throw result.status;
    syncStatus("✅ Saved to GitHub at " + new Date().toLocaleTimeString());
  } catch (error) {
    syncStatus(error === "public"
      ? "⚠️ Not saved. The english-progress repository is not private."
      : [401, 403, 404].includes(error)
      ? "⚠️ Not saved. Check your key and its permission."
      : "⚠️ Not saved. Check your internet, then tap Save now.");
  }
}

// One upload at a time, so two saves never collide.
function syncNow() { clearTimeout(syncTimer); syncTimer = null; syncQueue = syncQueue.then(upload); }
function syncSoon() {
  if (!load("token")) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, 15000);
}
document.addEventListener("visibilitychange", () => { if (document.hidden && syncTimer) syncNow(); });
