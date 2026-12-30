// More Practice topics. Each one is added to LESSONS with its extra help in HELP.
function addTopic(tab, lesson, help) { LESSONS[tab].push(lesson); HELP[lesson.title] = help; }

addTopic("grammar", { title: "Going to and will", text: ["Use going to for a plan. Use will for a quick decision or a promise."],
  questions: [q("Look at those clouds. It ___ rain.", "is going to", "will to", "going to"), q("I'm thirsty. — I ___ get you some water.", "will", "am", "going"), q("We ___ visit Grandma. We bought the tickets.", "are going to", "will to", "going")] },
  { icon: "🚀", km: "going to សម្រាប់ផែនការ។ will សម្រាប់ការសម្រេចចិត្តភ្លាមៗ ឬការសន្យា។", table: [["Plan", "Decide now"], ["I'm going to study.", "I'll help you."]], points: ["After will, use the basic verb.", "won't = will not"] });
addTopic("grammar", { title: "Much, many, some, any", text: ["Use many with things you can count and much with things you can't count."],
  questions: [q("How ___ people are there?", "many", "much", "any"), q("I don't have ___ money.", "much", "many", "a"), q("There are ___ eggs in the fridge.", "some", "much", "any")] },
  { icon: "🥚", km: "many ប្រើជាមួយរបស់រាប់បាន។ much ប្រើជាមួយរបស់រាប់មិនបាន។", table: [["Count", "Can't count"], ["many books", "much water"], ["some eggs", "some rice"]], points: ["Use any in negatives and most questions."] });
addTopic("grammar", { title: "Comparing things", text: ["Short words take -er and -est. Long words take more and the most."],
  questions: [q("An elephant is ___ than a dog.", "bigger", "more big", "biggest"), q("This is the ___ shirt in the shop.", "cheapest", "cheaper", "most cheap"), q("English is ___ useful than I thought.", "more", "most", "much")] },
  { icon: "📏", km: "-er than សម្រាប់ប្រៀបធៀបពីរ។ the -est សម្រាប់លើសគេ។", table: [["Word", "Compare", "Most"], ["small", "smaller", "the smallest"], ["good", "better", "the best"]], points: ["Use than after the comparing word."] });
addTopic("grammar", { title: "Where is it?", text: ["in = inside, on = touching the top, under = below, next to = beside."],
  questions: [q("The milk is ___ the fridge.", "in", "on", "at"), q("The cat is sleeping ___ the bed, on the floor.", "under", "in", "between"), q("The bank is ___ the school and the park.", "between", "under", "next")] },
  { icon: "📍", km: "in = ក្នុង, on = លើ, under = ក្រោម, next to = ជាប់, between = នៅចន្លោះ។", table: [["📦⬇️ in", "⬆️📦 on", "📦⬆️ under"], ["in the bag", "on the table", "under the chair"]], points: ["between is for the middle of two things."] });

addTopic("reading", { title: "A rainy day", text: ["It was raining hard, so Maly could not walk to work. She waited for twenty minutes.", "Then her neighbour stopped his car and offered her a ride. Maly thanked him and brought him a cake the next day."],
  questions: [q("Why couldn't Maly walk?", "It was raining hard", "She was ill", "It was too far"), q("Who helped her?", "Her neighbour", "Her boss", "A taxi driver"), q("What did she bring him?", "A cake", "Coffee", "Money")] },
  { icon: "🌧️", words: [["hard", "ខ្លាំង"], ["neighbour", "អ្នកជិតខាង"], ["a ride", "ការជូនដំណើរ"]] });
addTopic("reading", { title: "Learning to swim", text: ["Rith was afraid of water. At the age of twenty-five, he decided to take swimming lessons.", "At first he only put his feet in the pool. After two months, he could swim across it. Now he goes every Saturday."],
  questions: [q("What was Rith afraid of?", "Water", "The teacher", "Dogs"), q("When could he swim across the pool?", "After two months", "After two days", "After a year"), q("When does he swim now?", "Every Saturday", "Every day", "Every Sunday")] },
  { icon: "🏊", words: [["afraid", "ខ្លាច"], ["pool", "អាងហែលទឹក"], ["across", "ឆ្លងកាត់"]] });

addTopic("listening", { title: "Ordering food", audio: "Hello, are you ready to order? Yes, I'd like chicken fried rice, please. Anything to drink? An iced coffee with no sugar, please. That is four dollars.",
  questions: [q("What food does the customer order?", "Chicken fried rice", "Beef noodles", "Fish soup"), q("What drink?", "Iced coffee", "Hot tea", "Orange juice"), q("How much is it?", "$4", "$14", "$5")] },
  { icon: "🍛", words: [["order", "កម្មង់"], ["iced", "ដាក់ទឹកកក"], ["sugar", "ស្ករ"]] });
addTopic("listening", { title: "At the doctor", audio: "Good morning. What's the problem? I have a headache and I feel very tired. How long have you felt like this? Since Monday. You should drink more water and rest.",
  questions: [q("What is the problem?", "A headache", "A sore leg", "A toothache"), q("Since when?", "Monday", "Friday", "Sunday"), q("What does the doctor say?", "Drink water and rest", "Go to work", "Run every day")] },
  { icon: "🩺", words: [["headache", "ឈឺក្បាល"], ["tired", "ហត់"], ["rest", "សម្រាក"]] });

addTopic("writing", { title: "My family", prompt: "Describe your family. Who are they and what do they do?", words: 60 },
  { icon: "👨‍👩‍👧", phrases: ["There are … people in my family.", "My … works as…", "We like to … together."], model: "There are four people in my family. My father works as a driver and my mother sells vegetables. My sister is a student. In the evening, we like to eat dinner together and talk about our day." });
addTopic("writing", { title: "A message to a friend", prompt: "Invite a friend to do something this weekend. Say where and when.", words: 40 },
  { icon: "💌", phrases: ["Hi …, how are you?", "Would you like to…?", "Let's meet at…"], model: "Hi Sreyneang, how are you? Would you like to go to the river on Sunday? We can eat snacks and take photos. Let's meet at my house at four o'clock. Tell me if you can come!" });
