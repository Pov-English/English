// Vocabulary (flash cards, word list, quiz) and the sentence builder game.
const GROUPS = ["This week", ...Object.keys(TOPICS)];
const GROUP_ICONS = ["📅", "🏃", "👨‍👩‍👧", "🏠", "🍚", "💼", "🗺️", "😊", "✋", "🎨", "🩺", "🌦️", "⏰", "👕", "🚀", "💵", "✈️", "💡", "💻"];
let mode = "cards";

function sound(text, label, parent) {
  if (!canSpeak) return;
  el("button", label, parent, "action").onclick = () => speak(text, 0.85);
}

function flashCards(all) {
  const gaps = [0, 1, 3, 7, 14];
  const due = all.filter(({ word }) => !state.words[word] || state.words[word].due <= today());
  const s = card("Flash cards 🃏");
  const learned = all.filter(({ word }) => (state.words[word] || {}).box > 0).length;
  const bar = el("div", "", s, "bar meter");
  el("span", "", bar).style.width = (100 * learned / all.length) + "%";
  el("p", `You know ${learned} of ${all.length} words. ${due.length} to review today.`, s, "hint");
  if (!due.length) return el("p", "All done for this group today. Choose another group. 🎉", s);

  // Do not show the same card twice in a row.
  const others = due.filter(w => w.word !== lastWord);
  const pool = others.length ? others : due;
  const item = pool[Math.floor(Math.random() * pool.length)];
  const flash = el("button", "", s, "flash");
  let turned = false;
  const draw = () => {
    flash.replaceChildren();
    if (!turned) {
      if (PICTURES[item.word]) el("span", PICTURES[item.word], flash, "picture");
      el("span", item.word, flash, "bigword");
      el("span", "Tap to turn 🔄", flash, "hint");
    } else {
      el("span", item.km, flash, "bigword").lang = "km";
      el("span", `${item.word}: ${item.meaning}`, flash);
      el("span", item.ex, flash, "say");
    }
  };
  draw();
  flash.onclick = () => { turned = !turned; draw(); };
  sound(item.word, "🔊 Word", s);
  sound(item.ex, "🔊 Sentence", s);
  const answer = known => {
    lastWord = item.word;
    const box = known ? Math.min(((state.words[item.word] || {}).box || 0) + 1, 4) : 0;
    state.words[item.word] = { box, due: today(gaps[box]) };
    studied(); show("words");
  };
  el("p", "Did you know it?", s);
  el("button", "✅ Yes", s, "action").onclick = () => answer(true);
  el("button", "🔁 Not yet", s, "action").onclick = () => answer(false);
}

function wordList(all) {
  const s = card("Word list 📚");
  el("p", "Tap a word to see its meaning and an example.", s, "hint");
  const search = el("input", "", s, "key");
  search.type = "search";
  search.placeholder = "Search in English or Khmer";
  search.setAttribute("aria-label", "Search all words");
  const list = el("div", "", s);
  const fill = () => {
    const q = search.value.trim().toLowerCase();
    const found = q ? GROUPS.flatMap(deckWords).filter(w => w.word.toLowerCase().includes(q) || w.km.includes(q)) : all;
    list.replaceChildren();
    found.forEach(item => {
      const row = el("details", "", list, "word");
      el("summary", `${PICTURES[item.word] || "🔹"} ${item.word}`, row);
      khmer(item.km, row);
      el("p", item.meaning, row);
      el("p", "Example: " + item.ex, row, "say");
      sound(item.word, "🔊 Word", row);
      sound(item.ex, "🔊 Example", row);
    });
    if (!found.length) el("p", "No word found.", list);
  };
  search.oninput = fill;
  fill();
}

function wordQuiz(all) {
  const s = card("Choose the meaning 🎯");
  const best = (state.vocab || {})[deck];
  el("p", `Choose 1 of 4 meanings.${best ? " Your best: " + best : ""}`, s, "hint");
  const everyWord = GROUPS.flatMap(deckWords);
  const label = w => `${w.meaning} · ${w.km}`;
  const questions = shuffle(all).slice(0, 8).map(item => {
    // Three wrong meanings, all different from the right one.
    const wrong = [...new Set(shuffle(everyWord).filter(w => w.word !== item.word && w.km !== item.km).map(label))].slice(0, 3);
    return mix([`What does "${item.word}" mean?`, label(item), ...wrong]);
  });
  quiz(questions, s, (right, total) => {
    const old = (state.vocab || (state.vocab = {}))[deck];
    if (!old || right / total >= parseInt(old) / parseInt(old.split("/")[1])) state.vocab[deck] = `${right}/${total}`;
    if (right === total) celebrate();
  });
  el("button", "🔀 New questions", s, "action").onclick = () => show("words");
}

views.words = () => {
  const s = card("Vocabulary 🔤");
  const modes = el("div", "", s, "modes");
  [["cards", "🃏", "Flash cards"], ["list", "📚", "Word list"], ["quiz", "🎯", "Quiz"]].forEach(([id, icon, name]) => {
    const b = el("button", "", modes, id === mode ? "topic t2 on" : "topic t1");
    el("span", icon, b, "picture");
    el("strong", name, b);
    b.onclick = () => { mode = id; show("words"); };
  });
  el("h3", "Word group", s);
  GROUPS.forEach((name, i) => {
    el("button", `${GROUP_ICONS[i] || "🔹"} ${name}`, s, name === deck ? "chip on" : "chip").onclick = () => { deck = name; show("words"); };
  });
  ({ cards: flashCards, list: wordList, quiz: wordQuiz })[mode](deckWords(deck));
};

function celebrate() {
  const party = el("div", "🎉 🌟 🎊 ⭐ 🥳", document.body, "party");
  party.setAttribute("aria-hidden", "true");
  setTimeout(() => party.remove(), 2200);
}

const SENTENCES = [
  ["I usually wake up at six o'clock", "ជាធម្មតាខ្ញុំភ្ញាក់នៅម៉ោងប្រាំមួយ"],
  ["She is cooking rice now", "ឥឡូវនេះនាងកំពុងដាំបាយ"],
  ["We went to the market yesterday", "ម្សិលមិញ យើងបានទៅផ្សារ"],
  ["Do you like English music", "អ្នកចូលចិត្តតន្ត្រីអង់គ្លេសទេ"],
  ["He doesn't drink coffee", "គាត់មិនផឹកកាហ្វេទេ"],
  ["I am going to study tonight", "យប់នេះខ្ញុំនឹងរៀន"],
  ["How much water do you drink", "អ្នកផឹកទឹកប៉ុន្មាន"],
  ["My house is near the school", "ផ្ទះខ្ញុំនៅជិតសាលារៀន"],
  ["Have you ever seen snow", "អ្នកធ្លាប់ឃើញព្រិលទេ"],
  ["The bus is cheaper than a taxi", "ឡានក្រុងថោកជាងតាក់ស៊ី"]
];
let sentence = 0;

views.build = () => {
  const [english, km] = SENTENCES[sentence % SENTENCES.length];
  const s = card("Build the sentence 🧩");
  el("p", `Sentence ${sentence % SENTENCES.length + 1} of ${SENTENCES.length}. Tap the words in the right order.`, s, "hint");
  khmer(km, s, "khmer note");
  const answer = el("div", "", s, "answer");
  const bank = el("div", "", s, "bank");
  shuffle(english.split(" ")).forEach(word => {
    const tile = el("button", word, bank, "piece");
    tile.onclick = () => { (tile.parentNode === bank ? answer : bank).appendChild(tile); result.textContent = ""; };
  });
  const result = el("p", "", s, "score");
  result.setAttribute("role", "status");
  el("button", "Check", s, "action").onclick = () => {
    if (bank.children.length) return (result.textContent = "Use all the words first.");
    const ok = [...answer.children].map(t => t.textContent).join(" ") === english;
    result.textContent = ok ? "🎉 Correct!" : "💪 Not yet. Tap a word to move it back.";
    if (ok) { celebrate(); studied(); sound(english, "🔊 Hear it", result); }
  };
  el("button", "Next ➡", s, "action").onclick = () => { sentence++; show("build"); };
};
