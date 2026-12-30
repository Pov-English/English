const app = document.getElementById("app");
const tabs = document.querySelectorAll("nav button");
const canSpeak = "speechSynthesis" in window;
const PARTS = ["grammar", "reading", "listening", "speaking", "writing"];

// Makes an element. Text is always inserted as plain text.
function el(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  if (parent) parent.appendChild(node);
  return node;
}

// Saving can fail in some private browser windows.
function load(key) { try { return localStorage.getItem(key) || ""; } catch { return ""; } }
function save(key, value) { try { localStorage.setItem(key, value); return true; } catch { return false; } }

let state = {};
try { state = JSON.parse(load("state")) || {}; } catch {}
state = { days: {}, mistakes: {}, words: {}, dates: [], ...state };

const today = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, "0")).join("-");
};
function keep() { save("state", JSON.stringify(state)); header(); syncSoon(); }
function studied() { if (!state.dates.includes(today())) state.dates.push(today()); keep(); }
function day(i) { return state.days[i] || (state.days[i] = {}); }
const partsDone = i => PARTS.filter(p => (state.days[i] || {})[p]).length;
const nextDay = () => { const i = WEEK.days.findIndex((_, n) => partsDone(n) < PARTS.length); return i < 0 ? WEEK.days.length - 1 : i; };
function streak() {
  let n = 0, offset = state.dates.includes(today()) ? 0 : -1;
  while (state.dates.includes(today(offset - n))) n++;
  return n;
}
function header() {
  const done = WEEK.days.reduce((sum, _, i) => sum + partsDone(i), 0);
  const total = WEEK.days.length * PARTS.length;
  document.getElementById("fill").style.width = (100 * done / total) + "%";
  document.getElementById("progress-text").textContent = `🔥 ${streak()} day streak · ${done} of ${total} tasks this week`;
}

const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
// Turns ["question", correct, wrong, wrong] into a question with mixed answers.
const mix = ([q, correct, ...wrong]) => { const options = shuffle([correct, ...wrong]); return { q, options, answer: options.indexOf(correct) }; };

let groups = 0;
function quiz(questions, parent, onScore) {
  const form = el("form", "", parent);
  const group = ++groups;
  questions.forEach((item, i) => {
    const set = el("fieldset", "", form);
    el("legend", `${i + 1}. ${item.q}`, set);
    item.options.forEach((option, j) => {
      const label = el("label", "", set);
      const input = el("input", "", label);
      input.type = "radio";
      input.name = `g${group}q${i}`;
      input.value = j;
      label.append(" " + option);
    });
    el("p", "", set, "feedback");
  });
  el("button", "Check answers", form, "action").type = "submit";
  const score = el("p", "", form, "score");
  score.setAttribute("role", "status");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const sets = form.querySelectorAll("fieldset");
    if (form.querySelectorAll("input:checked").length < questions.length) {
      score.textContent = "Please answer every question first.";
      return;
    }
    let right = 0;
    sets.forEach((set, i) => {
      const item = questions[i];
      const ok = Number(set.querySelector("input:checked").value) === item.answer;
      const answer = item.options[item.answer];
      if (ok) { right++; delete state.mistakes[item.q]; }
      else state.mistakes[item.q] = [item.q, answer, ...item.options.filter(o => o !== answer)];
      const feedback = set.querySelector(".feedback");
      feedback.textContent = ok ? "✓ Correct" : `✗ Answer: ${answer}`;
      feedback.className = "feedback " + (ok ? "right" : "wrong");
    });
    score.textContent = `Score: ${right} / ${questions.length} ${right === questions.length ? "🎉 Excellent!" : "💪 Saved for review."}`;
    if (onScore) onScore(right, questions.length);
    studied();
  });
}

function writingBox(key, words, parent, onDone) {
  const box = el("textarea", "", parent);
  box.rows = 7;
  box.setAttribute("aria-label", "Your writing");
  box.value = load(key);
  const info = el("p", "", parent, "hint");
  const update = typed => {
    const count = box.value.trim().split(/\s+/).filter(Boolean).length;
    const kept = save(key, box.value) ? "Saved on this device." : "Not saved. Copy your text before you leave.";
    info.textContent = `${count} / ${words} words. ${kept}`;
    if (typed && onDone) onDone(count >= words);
  };
  box.addEventListener("input", () => update(true));
  update(false);
}

function speak(text, rate = 0.95) {
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-US";
  voice.rate = rate;
  // Some browsers accept the request but stay silent, so say what to do.
  const help = setTimeout(() => notice("No sound? Turn up the volume, or open this page in Chrome or Safari."), 2500);
  voice.onstart = () => clearTimeout(help);
  voice.onerror = event => {
    clearTimeout(help);
    if (!["canceled", "interrupted"].includes(event.error)) notice("Sound did not play. Try Chrome or Safari.");
  };
  speechSynthesis.speak(voice);
}
function notice(text) {
  document.querySelector(".toast")?.remove();
  const toast = el("p", text, document.body, "toast");
  toast.setAttribute("role", "status");
  setTimeout(() => toast.remove(), 6000);
}
function playButtons(text, parent) {
  if (!canSpeak) return el("p", "Your browser cannot play audio. Try another browser.", parent, "wrong");
  el("button", "▶ Play", parent, "action").onclick = () => speak(text);
  el("button", "🐢 Slowly", parent, "action").onclick = () => speak(text, 0.7);
}
function transcript(text, parent) {
  const details = el("details", "", parent);
  el("summary", "Show the text (after you answer)", details);
  el("p", text, details);
}
const card = title => { const s = el("section", "", app); el("h2", title, s); return s; };

function lessonExtras(detail, parent) {
  khmer(detail.km, parent, "khmer note");
  el("div", "", parent, "diagram").innerHTML = diagramSVG(detail.diagram);
  el("h3", "Forms", parent);
  const table = el("table", "", el("div", "", parent, "scroll"));
  detail.table.forEach((cells, r) => {
    const row = el("tr", "", table);
    cells.forEach(cell => el(r ? "td" : "th", cell, row));
  });
  el("h3", "Examples", parent);
  detail.examples.forEach(([en, km]) => {
    const box = el("div", "", parent, "example");
    el("strong", en, box);
    if (canSpeak) { const b = el("button", "🔊", box, "mini"); b.setAttribute("aria-label", "Hear: " + en); b.onclick = () => speak(en, 0.85); }
    khmer(km, box);
  });
  el("h3", "Common mistakes", parent);
  detail.mistakes.forEach(([wrong, right]) => {
    const box = el("div", "", parent, "example");
    el("p", "❌ " + wrong, box, "wrong");
    el("p", "✅ " + right, box, "right");
  });
  el("h3", "Now you try", parent);
}

const views = {};
let selected = null;

views.week = () => {
  const i = selected === null ? nextDay() : selected;
  const lesson = WEEK.days[i];
  const top = card(`${WEEK.name}: choose a day`);
  WEEK.days.forEach((d, n) => {
    const b = el("button", `${partsDone(n) === PARTS.length ? "✅" : "Day " + (n + 1)} · ${d.date}`, top, n === i ? "chip on" : "chip");
    b.onclick = () => { selected = n; show("week"); };
  });
  const banner = el("div", "", top, "banner");
  el("div", DETAIL[i].scene, banner, "scene").setAttribute("aria-hidden", "true");
  el("strong", `Day ${i + 1}: ${lesson.title}`, banner);
  el("p", "About 40 minutes. Do the parts in order.", top);

  const score = part => (right, total) => { day(i)[part] = `${right}/${total}`; };

  let s = card("1. New words 🧠");
  const list = el("dl", "", s);
  lesson.words.forEach(([word, meaning]) => {
    const dt = el("dt", `${PICTURES[word]} ${word}`, list);
    if (canSpeak) { const b = el("button", "🔊", dt, "mini"); b.setAttribute("aria-label", "Hear " + word); b.onclick = () => speak(word, 0.85); }
    el("dd", meaning, list);
    el("dd", weekKhmer[word].km, list, "khmer").lang = "km";
  });

  s = card("2. Grammar 📘");
  lesson.grammar.forEach(line => el("p", line, s));
  lessonExtras(DETAIL[i], s);
  quiz(lesson.gq.map(mix), s, score("grammar"));

  s = card("3. Reading 📖");
  el("div", DETAIL[i].scene, s, "scene").setAttribute("aria-hidden", "true");
  el("p", lesson.reading, s);
  quiz(lesson.rq.map(mix), s, score("reading"));

  s = card("4. Listening 🎧");
  el("p", "Listen two times before you read the questions.", s);
  playButtons(lesson.listening, s);
  quiz(lesson.lq.map(mix), s, score("listening"));
  transcript(lesson.listening, s);

  s = card("5. Speaking 🗣️");
  el("p", "Listen, then say each sentence out loud 5 times. Copy the speed and the sound. Record yourself and compare.", s);
  lesson.say.forEach(line => { el("p", line, s, "say"); playButtons(line, s); });
  const label = el("label", "", s);
  const tick = el("input", "", label);
  tick.type = "checkbox";
  tick.checked = Boolean(day(i).speaking);
  label.append(" I said every sentence out loud");
  tick.onchange = () => { day(i).speaking = tick.checked; tick.checked ? studied() : keep(); };

  s = card("6. Writing ✍️");
  el("p", lesson.write[0], s);
  writingBox(`week1:day${i + 1}`, lesson.write[1], s, done => { day(i).writing = done; done ? studied() : keep(); });
};

// Word cards: a word you know comes back after 1, 3, 7, then 14 days.
let deck = "This week";
let lastWord = "";
function deckWords(name) {
  if (name !== "This week") return rows(TOPICS[name]).map(([word, km, meaning, ex]) => ({ word, km, meaning, ex }));
  return WEEK.days.slice(0, nextDay() + 1).flatMap(d => d.words)
    .map(([word, meaning]) => ({ word, meaning, ...weekKhmer[word] }));
}
function khmer(text, parent, className = "khmer") { el("p", text, parent, className).lang = "km"; }

function report() {
  const lines = [`My English report (${today()})`, `Streak: ${streak()} days`];
  WEEK.days.forEach((d, i) => {
    const data = state.days[i] || {};
    lines.push(`Day ${i + 1} ${d.title}: ` + PARTS.map(p => `${p} ${data[p] ? (data[p] === true ? "done" : data[p]) : "-"}`).join(", "));
  });
  lines.push("Word quiz: " + (Object.entries(state.vocab || {}).map(p => p.join(" ")).join("; ") || "none yet"));
  lines.push("Practice stars: " + (Object.entries(state.practice || {}).map(p => p.join(" ")).join("; ") || "none yet"));
  lines.push("Mistakes: " + (Object.values(state.mistakes).map(m => `${m[0]} (${m[1]})`).join("; ") || "none saved"));
  WEEK.days.forEach((_, i) => { const text = load(`week1:day${i + 1}`); if (text) lines.push(`Writing day ${i + 1}: ${text}`); });
  return lines.join("\n");
}

views.progress = () => {
  let s = card("My progress 📈");
  el("p", `Next lesson: Day ${nextDay() + 1}, ${WEEK.days[nextDay()].title}.`, s);
  WEEK.days.forEach((d, i) => {
    el("p", `${partsDone(i) === PARTS.length ? "✅" : "⬜"} Day ${i + 1}: ${d.title} (${partsDone(i)}/${PARTS.length})`, s);
  });
  el("p", "Progress is saved only in this browser. Use the same phone or computer each day.", s, "hint");

  s = card("Auto-save to GitHub ☁️");
  el("p", "Saved in your private repository, english-progress. Use a key for that repository only.", s, "hint");
  const status = el("p", syncMessage || (load("token") ? "Auto-save is on." : "Auto-save is off."), s, "score");
  status.id = "sync-status";
  status.setAttribute("role", "status");
  const share = el("label", "", s);
  const box = el("input", "", share);
  box.type = "checkbox";
  box.checked = load("syncWriting") === "yes";
  share.append(" Also save my writing, so Claude can correct it");
  box.onchange = () => { save("syncWriting", box.checked ? "yes" : ""); syncSoon(); };
  if (load("token")) {
    el("button", "Save now", s, "action").onclick = syncNow;
    el("button", "Turn off", s, "action").onclick = () => { save("token", ""); clearTimeout(syncTimer); syncMessage = ""; show("progress"); };
  } else {
    const key = el("input", "", s, "key");
    key.type = "password";
    key.placeholder = "Paste your GitHub key here";
    key.setAttribute("aria-label", "GitHub key");
    el("button", "Turn on auto-save", s, "action").onclick = () => {
      if (!key.value.trim()) return;
      if (!save("token", key.value.trim())) return syncStatus("⚠️ This browser cannot keep the key.");
      show("progress");
      syncNow();
    };
  }

  s = card("Get my next lessons 🚀");
  el("p", "Copy your report and paste it into your chat with Claude. Claude can correct your writing and make next week's lessons from your mistakes.", s);
  const output = el("textarea", "", s);
  output.rows = 8; output.readOnly = true; output.value = report();
  output.setAttribute("aria-label", "Your report");
  const copy = el("button", "📋 Copy my report", s, "action");
  copy.onclick = () => navigator.clipboard.writeText(output.value)
    .then(() => copy.textContent = "✅ Copied!")
    .catch(() => { output.select(); copy.textContent = "Text selected. Copy it now."; });

  s = card("Review my mistakes 🔁");
  const wrong = Object.values(state.mistakes).slice(0, 8);
  if (!wrong.length) el("p", "No mistakes to review now.", s);
  else quiz(wrong.map(mix), s);
};

views.more = () => RESOURCES.forEach(([topic, links]) => {
  const s = card(topic);
  links.forEach(([name, url, note]) => {
    const p = el("p", "", s);
    const a = el("a", name, p);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    p.append(" · " + note);
  });
});

let lastTab = "";
function show(tab) {
  if (!Object.hasOwn(views, tab)) tab = "home";
  if (canSpeak) speechSynthesis.cancel();
  app.replaceChildren();
  document.body.dataset.tab = tab;
  // The four skills share the "Practice" button; "Learn more" belongs to Home.
  const skills = ["grammar", "reading", "writing", "listening"];
  const extra = ["build", "words"];
  const menu = skills.includes(tab) || tab === "build" ? "grammar" : tab === "more" ? "home" : tab;
  tabs.forEach(button => button.setAttribute("aria-current", button.dataset.tab === menu));
  if (skills.includes(tab) || extra.includes(tab)) {
    const bar = el("div", "", app, "switch");
    [["grammar", "📘 Grammar"], ["words", "🔤 Vocabulary"], ["reading", "📖 Reading"], ["writing", "✍️ Writing"], ["listening", "🎧 Listening"], ["build", "🧩 Sentences"]]
      .forEach(([id, name]) => { el("button", name, bar, id === tab ? "chip on" : "chip").onclick = () => { location.hash = id; }; });
  }
  views[tab]();
  if (tab !== lastTab) window.scrollTo(0, 0);
  lastTab = tab;
}

tabs.forEach(button => button.onclick = () => { location.hash = button.dataset.tab; });
window.addEventListener("hashchange", () => show(location.hash.slice(1)));
// Called after every script has loaded.
function start() {
  document.getElementById("quote").onclick = () => { quoteNumber++; showQuote(); };
  showQuote();
  header();
  show(location.hash.slice(1));
}
