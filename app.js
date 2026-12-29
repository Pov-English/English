const app = document.getElementById("app");
const tabs = document.querySelectorAll("nav button");
const canSpeak = "speechSynthesis" in window;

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

// Progress counts the quizzes where every answer was correct.
const quizTotal = Object.values(LESSONS).flat().filter(item => item.questions).length;
let done = [];
try { done = JSON.parse(load("done")) || []; } catch {}

function progress() {
  document.getElementById("fill").style.width = (100 * done.length / quizTotal) + "%";
  document.getElementById("progress-text").textContent = `⭐ ${done.length} of ${quizTotal} quizzes completed`;
}

function quiz(questions, parent) {
  const form = el("form", "", parent);
  questions.forEach((item, i) => {
    const set = el("fieldset", "", form);
    el("legend", `${i + 1}. ${item.q}`, set);
    item.options.forEach((option, j) => {
      const label = el("label", "", set);
      const input = el("input", "", label);
      input.type = "radio";
      input.name = "q" + i;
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
    let right = 0;
    form.querySelectorAll("fieldset").forEach((set, i) => {
      const item = questions[i];
      const picked = set.querySelector("input:checked");
      const ok = picked && Number(picked.value) === item.answer;
      if (ok) right++;
      const feedback = set.querySelector(".feedback");
      feedback.textContent = ok ? "✓ Correct" : `✗ Answer: ${item.options[item.answer]}`;
      feedback.className = "feedback " + (ok ? "right" : "wrong");
    });
    const all = right === questions.length;
    score.textContent = `Score: ${right} / ${questions.length} ${all ? "🎉 Excellent!" : "💪 Try again!"}`;
    const id = questions[0].q;
    if (all && !done.includes(id)) {
      done.push(id);
      save("done", JSON.stringify(done));
      progress();
    }
  });
}

function writing(item, card) {
  el("p", item.prompt, card);
  const box = el("textarea", "", card);
  box.rows = 6;
  box.setAttribute("aria-label", item.title);
  const key = "writing:" + item.title;
  box.value = load(key);
  const info = el("p", "", card, "hint");
  const update = () => {
    const count = box.value.trim().split(/\s+/).filter(Boolean).length;
    const kept = save(key, box.value) ? "Saved on this device." : "Not saved. Copy your text before you leave.";
    info.textContent = `${count} / ${item.words} words. ${kept}`;
  };
  box.addEventListener("input", update);
  update();
  el("p", "Check: capital letters, full stops, and the right verb tense.", card, "hint");
}

function speak(text, rate) {
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-US";
  voice.rate = rate;
  speechSynthesis.speak(voice);
}

function listening(item, card) {
  if (canSpeak) {
    el("button", "▶ Play", card, "action").onclick = () => speak(item.audio, 0.95);
    el("button", "🐢 Play slowly", card, "action").onclick = () => speak(item.audio, 0.7);
  } else {
    el("p", "Your browser cannot play audio. Try another browser.", card, "wrong");
  }
  quiz(item.questions, card);
  const details = el("details", "", card);
  el("summary", "Show the text (after you answer)", details);
  el("p", item.audio, details);
}

function show(tab) {
  if (!Object.hasOwn(LESSONS, tab)) tab = "grammar";
  if (canSpeak) speechSynthesis.cancel();
  app.replaceChildren();
  document.body.dataset.tab = tab;
  tabs.forEach(button => button.setAttribute("aria-current", button.dataset.tab === tab));
  LESSONS[tab].forEach(item => {
    const card = el("section", "", app);
    el("h2", item.title, card);
    if (tab === "writing") return writing(item, card);
    if (tab === "listening") return listening(item, card);
    item.text.forEach(line => el("p", line, card));
    quiz(item.questions, card);
  });
}

tabs.forEach(button => button.onclick = () => { location.hash = button.dataset.tab; });
window.addEventListener("hashchange", () => show(location.hash.slice(1)));
show(location.hash.slice(1));
progress();
