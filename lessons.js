// Add new lessons here. In "questions", "answer" is the number of the correct option (first = 0).
const LESSONS = {
  grammar: [
    {
      title: "Present simple and present continuous",
      text: ["Use the present simple for habits: I drink coffee every morning.",
             "Use the present continuous for actions happening now: I am drinking coffee now."],
      questions: [
        { q: "She ___ to work every day.", options: ["is walking", "walks", "walk"], answer: 1 },
        { q: "Be quiet! The baby ___.", options: ["is sleeping", "sleeps", "sleep"], answer: 0 },
        { q: "I usually ___ TV at night.", options: ["am watching", "watches", "watch"], answer: 2 }
      ]
    },
    {
      title: "Past simple",
      text: ["Use the past simple for finished actions: I visited my family last week.",
             "Some verbs are irregular: go → went, see → saw, buy → bought.",
             "In negatives and questions, use did + the basic verb: I didn't go. Did you go?"],
      questions: [
        { q: "Yesterday I ___ a new phone.", options: ["buyed", "bought", "buy"], answer: 1 },
        { q: "They didn't ___ the film.", options: ["see", "saw", "seen"], answer: 0 },
        { q: "___ you study last night?", options: ["Do", "Were", "Did"], answer: 2 }
      ]
    },
    {
      title: "Present perfect",
      text: ["Use have/has + past participle for experiences: I have been to Japan.",
             "If you say when it happened, use the past simple: I went to Japan in 2024."],
      questions: [
        { q: "I have never ___ sushi.", options: ["ate", "eat", "eaten"], answer: 2 },
        { q: "She ___ finished her homework.", options: ["has", "have", "is"], answer: 0 },
        { q: "We ___ him last Monday.", options: ["have met", "met", "meet"], answer: 1 }
      ]
    }
  ],
  reading: [
    {
      title: "Dara's morning",
      text: ["Dara gets up at six o'clock. He makes rice and eggs for his family, and then he rides his motorbike to work.",
             "He works in a small hotel. He likes his job because he can speak English with visitors. Last month, a guest from Canada gave him an English book. Now he reads two pages every evening."],
      questions: [
        { q: "How does Dara go to work?", options: ["By bus", "By motorbike", "On foot"], answer: 1 },
        { q: "Why does he like his job?", options: ["He can speak English", "It is near his home", "The food is free"], answer: 0 },
        { q: "What does he do every evening?", options: ["He cooks eggs", "He meets guests", "He reads two pages"], answer: 2 }
      ]
    },
    {
      title: "The weekend market",
      text: ["Every Saturday, the street near my house becomes a market. People sell fruit, vegetables, clothes and hot food.",
             "I always go early because it is not so crowded and the air is still cool. Last week, I wanted to buy mangoes, but I spent all my money on noodles first!"],
      questions: [
        { q: "When is the market?", options: ["Every day", "On Saturday", "On Sunday"], answer: 1 },
        { q: "Why does the writer go early?", options: ["It is cheaper", "To sell fruit", "It is cooler and quieter"], answer: 2 },
        { q: "Why didn't the writer buy mangoes?", options: ["There was no money left", "There were no mangoes", "The writer dislikes them"], answer: 0 }
      ]
    }
  ],
  writing: [
    { title: "Yesterday", prompt: "What did you do yesterday? Use the past simple.", words: 50 },
    { title: "Free time", prompt: "What do you like doing in your free time? Say why.", words: 60 },
    { title: "My goal", prompt: "Why are you learning English? What do you want to do with it?", words: 80 }
  ],
  listening: [
    {
      title: "A phone message",
      audio: "Hi Lina, it's Sam. I'm sorry, I can't meet you at five today. My bus is late. Can we meet at six thirty, in front of the library? Call me back. Bye.",
      questions: [
        { q: "Why can't Sam come at five?", options: ["He is working", "His bus is late", "He is sick"], answer: 1 },
        { q: "What is the new time?", options: ["6:30", "6:00", "5:30"], answer: 0 },
        { q: "Where will they meet?", options: ["At the bus stop", "At a café", "In front of the library"], answer: 2 }
      ]
    },
    {
      title: "At the shop",
      audio: "Good morning. How much is this blue shirt? It is twelve dollars. Do you have it in a bigger size? Yes, here you are. Great, I will take two, please.",
      questions: [
        { q: "What colour is the shirt?", options: ["Green", "Black", "Blue"], answer: 2 },
        { q: "How much is one shirt?", options: ["$20", "$12", "$2"], answer: 1 },
        { q: "How many does the customer buy?", options: ["Two", "One", "Three"], answer: 0 }
      ]
    }
  ]
};
