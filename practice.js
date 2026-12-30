// The Practice pages: a topic menu, then one full lesson at a time.
// New topics are added here; extra help for every topic is in HELP, found by its title.
const q = (...parts) => mix(parts); // first answer is the correct one

LESSONS.grammar.push(
  { title: "A, an and the", text: ["Use a or an for one thing when we don't know which one.", "Use the when we both know which one."],
    questions: [q("I have ___ umbrella.", "an", "a", "some"), q("She is ___ teacher.", "a", "an", "the"), q("Please close ___ door.", "the", "a", "an")] },
  { title: "In, on and at (time)", text: ["at + clock time, in + month or year, on + day or date."],
    questions: [q("The class starts ___ eight.", "at", "on", "in"), q("I was born ___ May.", "in", "on", "at"), q("See you ___ Monday.", "on", "at", "in")] });
LESSONS.reading.push(
  { title: "A new phone", text: ["Chan saved money for six months to buy a new phone. When he got to the shop, the phone he wanted was too expensive.", "A shop worker showed him an older model. It was cheaper and had a good camera. Chan bought it and used the rest of the money for an English course."],
    questions: [q("How long did Chan save?", "Six months", "Six weeks", "One year"), q("Why didn't he buy the first phone?", "It cost too much", "It was broken", "It was sold"), q("What did he do with the other money?", "Paid for a course", "Bought a camera", "Saved it again")] });
LESSONS.listening.push(
  { title: "Asking the way", audio: "Excuse me, where is the post office? Go straight for two streets, then turn left. It is next to the bank. Is it far? No, it is about five minutes on foot.",
    questions: [q("What is the person looking for?", "The post office", "The bank", "The market"), q("Which way do they turn?", "Left", "Right", "Back"), q("How long is the walk?", "Five minutes", "Fifteen minutes", "Two minutes")] });

const HELP = {
  "Present simple and present continuous": { icon: "🔁", km: "Present simple សម្រាប់ទម្លាប់។ Present continuous សម្រាប់អ្វីដែលកំពុងកើតឡើង។",
    table: [["Habit", "Now"], ["I work.", "I am working."], ["She reads.", "She is reading."]], points: ["Words for habits: always, usually, often, every day", "Words for now: now, right now, at the moment"] },
  "Past simple": { icon: "⏪", km: "Past simple សម្រាប់អ្វីដែលបានបញ្ចប់ហើយ។",
    table: [["Positive", "Negative", "Question"], ["I went.", "I didn't go.", "Did you go?"], ["She saw.", "She didn't see.", "Did she see?"]], points: ["Time words: yesterday, last week, two days ago", "After did or didn't, use the basic verb."] },
  "Present perfect": { icon: "🌍", km: "Present perfect សម្រាប់បទពិសោធន៍ ឬអ្វីដែលនៅជាប់នឹងបច្ចុប្បន្ន។",
    table: [["Subject", "Form"], ["I / you / we / they", "have eaten"], ["he / she / it", "has eaten"]], points: ["Words: ever, never, already, yet", "With yesterday or last year, use the past simple."] },
  "A, an and the": { icon: "🍎", km: "a/an សម្រាប់របស់មួយដែលមិនជាក់លាក់។ the សម្រាប់របស់ដែលយើងដឹងថាមួយណា។",
    table: [["a", "an", "the"], ["a book", "an apple", "the sun"], ["a house", "an hour", "the door"]], points: ["Use an before a vowel sound: an egg, an hour.", "I saw a dog. The dog was small."] },
  "In, on and at (time)": { icon: "⏰", km: "at សម្រាប់ម៉ោង, on សម្រាប់ថ្ងៃ, in សម្រាប់ខែ ឬឆ្នាំ។",
    table: [["at", "on", "in"], ["at 7:00", "on Friday", "in June"], ["at night", "on 5 May", "in 2027"]], points: ["No in, on or at before today, tomorrow, next week."] },
  "Dara's morning": { icon: "🌅", words: [["motorbike", "ម៉ូតូ"], ["guest", "ភ្ញៀវ"], ["evening", "ពេលល្ងាច"]] },
  "The weekend market": { icon: "🛒", words: [["street", "ផ្លូវ"], ["crowded", "កកកុញ"], ["noodles", "មី"]] },
  "A new phone": { icon: "📱", words: [["save", "សន្សំ"], ["expensive", "ថ្លៃ"], ["course", "វគ្គសិក្សា"]] },
  "Yesterday": { icon: "📅", phrases: ["First, I…", "After that, I…", "In the evening, I…"], model: "Yesterday I got up at six. First, I helped my mother. After that, I went to work by bus. In the evening, I watched a film and went to bed early." },
  "Free time": { icon: "⚽", phrases: ["In my free time, I…", "I really enjoy…", "because it is…"], model: "In my free time, I usually play football with my friends. I really enjoy it because it is fun and it keeps me healthy. On rainy days, I watch videos in English." },
  "My goal": { icon: "🎯", phrases: ["I'm learning English because…", "In the future, I want to…", "To do this, I'm going to…"], model: "I'm learning English because I want a better job. In the future, I want to work in a hotel and talk with visitors. To do this, I'm going to study every day. I will also practise speaking with my friends." },
  "A phone message": { icon: "📞", words: [["late", "យឺត"], ["library", "បណ្ណាល័យ"], ["call back", "ទូរស័ព្ទទៅវិញ"]] },
  "At the shop": { icon: "👕", words: [["shirt", "អាវ"], ["size", "ទំហំ"], ["dollar", "ដុល្លារ"]] },
  "Asking the way": { icon: "🗺️", words: [["post office", "ប្រៃសណីយ៍"], ["straight", "ត្រង់"], ["next to", "ជាប់នឹង"]] }
};

const TIPS = {
  grammar: ["Read the rule", "Say the examples", "Answer the questions"],
  reading: ["Look at the new words", "Read once for the idea", "Read again, then answer"],
  writing: ["Read the model", "Write your own, don't copy", "Check verbs and full stops"],
  listening: ["Listen twice", "Answer", "Read the text and listen again"]
};
const openTopic = {};

function practicePage(tab) {
  const items = LESSONS[tab];
  const stars = state.practice || (state.practice = {});
  const item = items.find(entry => entry.title === openTopic[tab]);

  if (!item) {
    const s = card("Choose a topic ✨");
    const grid = el("div", "", s, "topics");
    items.forEach((entry, i) => {
      const tile = el("button", "", grid, "topic t" + (i % 5));
      el("span", HELP[entry.title].icon, tile, "picture");
      el("strong", entry.title, tile);
      el("span", stars[entry.title] || "☆☆☆", tile);
      tile.onclick = () => { openTopic[tab] = entry.title; show(tab); window.scrollTo(0, 0); };
    });
    return;
  }

  const help = HELP[item.title];
  el("button", "← All topics", app, "chip").onclick = () => { delete openTopic[tab]; show(tab); };
  let s = card(`${help.icon} ${item.title}`);
  const steps = el("ol", "", s, "how");
  TIPS[tab].forEach(step => el("li", step, steps));

  // Stars: 3 for all correct, 2 for more than half, 1 for trying.
  const award = (right, total) => {
    const count = right === total ? 3 : right > total / 2 ? 2 : 1;
    const before = (stars[item.title] || "").split("★").length - 1;
    if (count === 3) celebrate();
    if (count > before) stars[item.title] = "★".repeat(count) + "☆".repeat(3 - count);
  };
  const wordList = () => {
    el("h3", "New words", s);
    help.words.forEach(([word, km]) => {
      const box = el("div", "", s, "example");
      el("strong", word, box);
      if (canSpeak) { const b = el("button", "🔊", box, "mini"); b.setAttribute("aria-label", "Hear " + word); b.onclick = () => speak(word, 0.85); }
      khmer(km, box);
    });
  };

  if (tab === "grammar") {
    item.text.forEach(line => el("p", line, s));
    khmer(help.km, s, "khmer note");
    const table = el("table", "", el("div", "", s, "scroll"));
    help.table.forEach((cells, r) => { const row = el("tr", "", table); cells.forEach(cell => el(r ? "td" : "th", cell, row)); });
    el("h3", "Remember 💡", s);
    help.points.forEach(point => el("div", point, s, "example"));
    s = card("Test yourself 🎯");
    quiz(item.questions, s, award);
  } else if (tab === "reading") {
    wordList();
    s = card("Story 📖");
    el("div", help.icon, s, "banner picture");
    item.text.forEach(line => el("p", line, s));
    if (canSpeak) el("button", "🔊 Read to me", s, "action").onclick = () => speak(item.text.join(" "), 0.85);
    s = card("Questions 🎯");
    quiz(item.questions, s, award);
  } else if (tab === "writing") {
    el("p", item.prompt, s, "say");
    el("h3", "Useful phrases", s);
    help.phrases.forEach(phrase => el("div", phrase, s, "example"));
    const details = el("details", "", s);
    el("summary", "See a model answer", details);
    el("p", help.model, details);
    s = card("Your turn ✍️");
    writingBox("writing:" + item.title, item.words, s, done => { if (done) { stars[item.title] = "★★★"; studied(); } });
  } else {
    wordList();
    s = card("Listen 🎧");
    el("div", help.icon, s, "banner picture");
    playButtons(item.audio, s);
    quiz(item.questions, s, award);
    transcript(item.audio, s);
  }
}
["grammar", "reading", "writing", "listening"].forEach(tab => { views[tab] = () => practicePage(tab); });
