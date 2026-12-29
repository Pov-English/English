// Extra explanations and pictures for each day of week.js (same order).
const DETAIL = [
{ scene: "🌅 ⏰ 🚿 🍳 🚌 🏫", diagram: "habit",
  km: "Present simple ប្រើសម្រាប់ទម្លាប់ និងការពិត។ ជាមួយ he, she, it ត្រូវបន្ថែម -s ឬ -es។",
  table: [["", "Positive ✅", "Negative ❌", "Question ❓"], ["I / you / we / they", "I work.", "I don't work.", "Do you work?"], ["he / she / it", "She works.", "She doesn't work.", "Does she work?"]],
  examples: [["I drink coffee every morning.", "ខ្ញុំផឹកកាហ្វេរាល់ព្រឹក។"], ["He goes to school by bike.", "គាត់ជិះកង់ទៅសាលារៀន។"], ["We don't work on Sunday.", "យើងមិនធ្វើការនៅថ្ងៃអាទិត្យទេ។"]],
  mistakes: [["She go to work.", "She goes to work."], ["He doesn't likes fish.", "He doesn't like fish."]] },
{ scene: "👀 🌧️ ☕ 📦 🧒 🍦", diagram: "now",
  km: "Present continuous (am / is / are + -ing) ប្រើសម្រាប់សកម្មភាពដែលកំពុងកើតឡើង។",
  table: [["", "Positive ✅", "Negative ❌", "Question ❓"], ["I", "I am reading.", "I'm not reading.", "Am I reading?"], ["he / she / it", "He is reading.", "He isn't reading.", "Is he reading?"], ["you / we / they", "They are reading.", "They aren't reading.", "Are they reading?"]],
  examples: [["I am studying English now.", "ឥឡូវនេះ ខ្ញុំកំពុងរៀនភាសាអង់គ្លេស។"], ["It is raining.", "ភ្លៀងកំពុងធ្លាក់។"], ["What are you doing?", "អ្នកកំពុងធ្វើអ្វី?"]],
  mistakes: [["I am know him.", "I know him."], ["She cooking now.", "She is cooking now."]] },
{ scene: "📅 👵 🚌 🍲 📸 🏡", diagram: "past",
  km: "Past simple ប្រើសម្រាប់សកម្មភាពដែលបានបញ្ចប់ក្នុងអតីតកាល។",
  table: [["Verb", "Past"], ["go", "went"], ["see", "saw"], ["eat", "ate"], ["buy", "bought"], ["make", "made"], ["work", "worked"]],
  examples: [["I visited my friend yesterday.", "ម្សិលមិញ ខ្ញុំបានទៅលេងមិត្តរបស់ខ្ញុំ។"], ["She didn't go to work.", "នាងមិនបានទៅធ្វើការទេ។"], ["Did you eat?", "អ្នកញ៉ាំបាយហើយឬនៅ?"]],
  mistakes: [["I didn't went.", "I didn't go."], ["Yesterday I buy rice.", "Yesterday I bought rice."]] },
{ scene: "🎆 🎯 💻 💰 🏃 📚", diagram: "future",
  km: "Going to ប្រើសម្រាប់ផែនការដែលគិតទុកមុន។ Will ប្រើសម្រាប់ការសម្រេចចិត្តភ្លាមៗ ឬការសន្យា។",
  table: [["", "going to (a plan)", "will (decide now)"], ["✅", "I'm going to study.", "I'll help you."], ["❌", "I'm not going to study.", "I won't be late."], ["❓", "Are you going to study?", "Will you help me?"]],
  examples: [["I'm going to learn to swim.", "ខ្ញុំនឹងរៀនហែលទឹក។"], ["I'll open the door.", "ខ្ញុំនឹងបើកទ្វារ។"], ["I won't forget.", "ខ្ញុំនឹងមិនភ្លេចទេ។"]],
  mistakes: [["I will to go.", "I will go."], ["I going to study.", "I'm going to study."]] },
{ scene: "🛒 🍌 🥭 🍓 💧 💵", diagram: "count",
  km: "នាមរាប់បាន (apple) អាចថា one, two...។ នាមរាប់មិនបាន (water, rice) មិនបន្ថែម -s ទេ។",
  table: [["", "Countable", "Uncountable"], ["How ___ ?", "How many eggs?", "How much rice?"], ["✅", "some eggs", "some rice"], ["❌ ❓", "any eggs", "any rice"]],
  examples: [["I have some bananas.", "ខ្ញុំមានចេកខ្លះ។"], ["There isn't any water.", "គ្មានទឹកទេ។"], ["How much is it?", "តម្លៃប៉ុន្មាន?"]],
  mistakes: [["I need some moneys.", "I need some money."], ["How much apples?", "How many apples?"]] },
{ scene: "🏙️ 🚗 🆚 🏡 🌳 🌙", diagram: "compare",
  km: "ប្រើ -er ... than ដើម្បីប្រៀបធៀបពីរ។ ប្រើ the -est សម្រាប់លើសគេ។",
  table: [["Adjective", "Comparative", "Superlative"], ["big", "bigger", "the biggest"], ["happy", "happier", "the happiest"], ["beautiful", "more beautiful", "the most beautiful"], ["good", "better", "the best"]],
  examples: [["A bus is cheaper than a taxi.", "ឡានក្រុងថោកជាងតាក់ស៊ី។"], ["This is the best day.", "នេះជាថ្ងៃល្អបំផុត។"], ["Today is hotter than yesterday.", "ថ្ងៃនេះក្ដៅជាងម្សិលមិញ។"]],
  mistakes: [["more cheaper", "cheaper"], ["She is taller that me.", "She is taller than me."]] },
{ scene: "✈️ 🌍 🗼 🍜 🤝 🌟", diagram: "perfect",
  km: "Present perfect (have / has + past participle) ប្រើសម្រាប់បទពិសោធន៍ ដោយមិនបញ្ជាក់ពេលវេលា។",
  table: [["Verb", "Past", "Past participle"], ["be", "was / were", "been"], ["go", "went", "gone"], ["see", "saw", "seen"], ["eat", "ate", "eaten"], ["ride", "rode", "ridden"]],
  examples: [["I have eaten snails.", "ខ្ញុំធ្លាប់ញ៉ាំខ្យង។"], ["She has never flown.", "នាងមិនដែលជិះយន្តហោះទេ។"], ["Have you finished?", "អ្នកធ្វើរួចហើយឬនៅ?"]],
  mistakes: [["I have seen him yesterday.", "I saw him yesterday."], ["He have gone.", "He has gone."]] }
];

const PICTURES = Object.fromEntries(("wake up:⏰,usually:🔁,get dressed:👕,commute:🚌,early:🌅,relax:😌,right now:👉,busy:🐝,wait for:⏳,noisy:📢,carry:📦,at the moment:🕒," +
  "last year:📆,ago:⏪,decide:🤔,arrive:🛬,enjoy:😄,forget:💭,goal:🎯,improve:📈,practise:🔂,save money:💰,join:🤝,promise:🤞," +
  "price:🏷️,cheap:🪙,expensive:💎,a bottle of:🍾,receipt:🧾,fresh:🥬,crowded:👥,quiet:🤫,comfortable:🛋️,village:🏡,traffic:🚦,prefer:❤️," +
  "ever:❓,never:🚫,already:✅,yet:⌛,experience:🌟,abroad:🌍").split(",").map(pair => pair.split(":")));

// Diagrams are drawn here as pictures. Only fixed text from this file goes in.
function diagramSVG(type) {
  const text = (x, y, words, colour = "#f0eeff", size = 14) => `<text x="${x}" y="${y}" fill="${colour}" font-size="${size}" font-weight="600" text-anchor="middle">${words}</text>`;
  const dot = (x, y, colour) => `<circle cx="${x}" cy="${y}" r="9" fill="${colour}"/>`;
  const line = `<path d="M15 70H305" stroke="#b0abd0" stroke-width="4"/><path d="M300 62l14 8-14 8z" fill="#b0abd0"/><path d="M160 50v40" stroke="#ffe066" stroke-width="4"/>` +
    text(50, 110, "PAST", "#7dd3fc") + text(160, 110, "NOW", "#ffe066") + text(270, 110, "FUTURE", "#86efac");
  const pictures = {
    habit: ["Habits happen again and again.", line + [40, 100, 160, 220, 280].map(x => dot(x, 70, "#f472b6")).join("") + text(160, 32, "every day 🔁")],
    now: ["The action is happening around now.", line + `<rect x="115" y="56" width="90" height="28" rx="14" fill="#f472b6" opacity=".85"/>` + text(160, 32, "am / is / are + -ing")],
    past: ["A finished action in the past.", line + dot(65, 70, "#f472b6") + text(65, 32, "I went ✔")],
    future: ["A plan or promise for later.", line + dot(255, 70, "#f472b6") + text(245, 32, "I'm going to…")],
    perfect: ["Some time before now. We don't say when.", line + `<path d="M40 56Q100 20 158 56" fill="none" stroke="#f472b6" stroke-width="4" stroke-dasharray="7 6"/>` + text(100, 28, "I have been ❔")],
    count: ["You can count apples. You cannot count water.", text(80, 58, "🍎🍎🍎", "#fff", 30) + text(80, 92, "three apples", "#86efac") + text(80, 112, "How many?") + `<path d="M160 20v100" stroke="#38335a" stroke-width="3"/>` + text(240, 58, "💧", "#fff", 34) + text(240, 92, "some water", "#7dd3fc") + text(240, 112, "How much?")],
    compare: ["Each step is higher: big, bigger, the biggest.", [[30, 90, 30, "#7dd3fc", "big"], [125, 65, 55, "#c4b5fd", "bigger"], [220, 30, 90, "#f472b6", "the biggest"]].map(([x, y, h, c, w]) => `<rect x="${x}" y="${y}" width="70" height="${h}" rx="8" fill="${c}"/>` + text(x + 35, 140, w)).join("")]
  };
  const [label, shapes] = pictures[type];
  return `<svg viewBox="0 0 320 150" role="img" aria-label="${label}">${shapes}</svg><p class="hint">${label}</p>`;
}
