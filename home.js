// Motivation messages: [English, Khmer]. A new one appears each day; tap it for another.
const MOTIVATION = [
  ["Small steps every day make big changes.", "ជំហានតូចៗរាល់ថ្ងៃ នាំមកនូវការផ្លាស់ប្ដូរធំ។"],
  ["Mistakes help you learn.", "កំហុសជួយឱ្យអ្នករៀន។"],
  ["You know more today than yesterday.", "ថ្ងៃនេះអ្នកចេះច្រើនជាងម្សិលមិញ។"],
  ["Don't stop. Keep going!", "កុំឈប់ បន្តទៅមុខទៀត!"],
  ["Speak, even if it is not perfect.", "និយាយចេញមក ទោះមិនទាន់ល្អឥតខ្ចោះក៏ដោយ។"],
  ["Your future self will thank you.", "ខ្លួនអ្នកនៅថ្ងៃអនាគត នឹងអរគុណអ្នក។"],
  ["One new word is one new door.", "ពាក្យថ្មីមួយ គឺទ្វារថ្មីមួយ។"]
];
let quoteNumber = Math.floor((Date.now() + 7 * 3600000) / 86400000);
function showQuote() {
  const [en, km] = MOTIVATION[quoteNumber % MOTIVATION.length];
  const button = document.getElementById("quote");
  button.replaceChildren();
  el("span", "✨ " + en, button);
  el("span", km, button).lang = "km";
}

views.home = () => {
  const i = nextDay();
  let s = card("Today's lesson 🎯");
  el("p", `Day ${i + 1}: ${WEEK.days[i].title}`, s, "say");
  const dots = el("div", "", s, "steps");
  PARTS.forEach(part => el("span", (day(i)[part] ? "✅ " : "○ ") + part, dots));
  const finished = WEEK.days.every((_, n) => partsDone(n) === PARTS.length);
  if (finished) el("p", "🏆 You finished the week! Open Progress to get your next lessons.", s);
  el("button", partsDone(i) ? "Continue ▶" : "Start ▶", s, "action wide").onclick = () => { selected = i; location.hash = "week"; };

  s = card("Quick practice ⚡");
  const grid = el("div", "", s, "grid");
  [["grammar", "📘 Grammar"], ["reading", "📖 Reading"], ["writing", "✍️ Writing"], ["listening", "🎧 Listening"], ["words", "🔤 Vocabulary"], ["build", "🧩 Sentences"], ["more", "🔗 Learn more"]]
    .forEach(([tab, name]) => { el("button", name, grid, "tile").onclick = () => { location.hash = tab; }; });

  s = card("My badges 🏅");
  const known = Object.values(state.words).filter(w => w.box > 0).length;
  const full = WEEK.days.filter((_, n) => partsDone(n) === PARTS.length).length;
  const badges = el("div", "", s, "grid");
  [["🌱", "First task", state.dates.length > 0], ["🔥", "3-day streak", streak() >= 3], ["🃏", "20 words", known >= 20],
   ["⭐", "First full day", full >= 1], ["📚", "100 words", known >= 100], ["🏆", "Full week", full === WEEK.days.length]]
    .forEach(([icon, name, won]) => el("div", `${won ? icon : "🔒"} ${name}`, badges, won ? "award won" : "award"));
};
