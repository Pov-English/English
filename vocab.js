// Each word: "English|Khmer|easy meaning|example". Add your own words at the end of a group.
// "This week" words take their meaning from week.js, so they only need "English|Khmer|example".
const WEEK_KHMER = `wake up|ភ្ញាក់ពីគេង|I wake up at six.
usually|ជាធម្មតា|I usually walk to school.
get dressed|ស្លៀកពាក់|I get dressed after my shower.
commute|ការធ្វើដំណើរទៅធ្វើការ ឬទៅរៀន|My commute takes one hour.
early|ពីព្រលឹម, មុនម៉ោង|She arrived early.
relax|សម្រាក, លំហែ|I relax on Sunday.
right now|ឥឡូវនេះ|I am busy right now.
busy|រវល់|My mother is busy today.
wait for|រង់ចាំ|Please wait for me.
noisy|អ៊ូអរ, ថ្លង់|The street is noisy.
carry|លីសែង, យួរ|Can you carry this bag?
at the moment|នៅពេលនេះ|He is sleeping at the moment.
last year|ឆ្នាំមុន|I moved here last year.
ago|...មុន|I ate two hours ago.
decide|សម្រេចចិត្ត|We decided to stay.
arrive|មកដល់|The bus will arrive soon.
enjoy|ចូលចិត្ត, រីករាយ|I enjoy cooking.
forget|ភ្លេច|Don't forget your keys.
goal|គោលដៅ|My goal is to speak English.
improve|ធ្វើឱ្យប្រសើរឡើង|I want to improve my writing.
practise|អនុវត្ត, ហាត់|I practise every day.
save money|សន្សំប្រាក់|We save money for a house.
join|ចូលរួម|Can I join your team?
promise|សន្យា|I promise to call you.
price|តម្លៃ|What is the price?
cheap|ថោក|This shirt is cheap.
expensive|ថ្លៃ|That phone is expensive.
a bottle of|មួយដប|I need a bottle of water.
receipt|វិក្កយបត្រ, បង្កាន់ដៃ|Keep your receipt.
fresh|ស្រស់|These fish are fresh.
crowded|មានមនុស្សច្រើនកកកុញ|The market is crowded.
quiet|ស្ងាត់|The library is quiet.
comfortable|ស្រួល, ផាសុកភាព|This chair is comfortable.
village|ភូមិ|My uncle lives in a village.
traffic|ចរាចរណ៍|The traffic is bad today.
prefer|ចូលចិត្តជាង|I prefer tea.
ever|ធ្លាប់ (ក្នុងសំណួរ)|Have you ever seen snow?
never|មិនដែល|I never smoke.
already|...រួចហើយ|I have already eaten.
yet|នៅឡើយ|He hasn't come yet.
experience|បទពិសោធន៍|It was a good experience.
abroad|នៅបរទេស|She works abroad.`;

const TOPICS = {
"Common verbs": `ask|សួរ|to say a question|Can I ask you something?
answer|ឆ្លើយ|to reply to a question|Please answer me.
buy|ទិញ|to get something with money|I buy rice at the market.
sell|លក់|to give something for money|They sell fruit.
give|ឱ្យ|to hand something to someone|Give me the pen, please.
take|យក|to get and carry away|Take an umbrella.
bring|នាំមក, យកមក|to carry something here|Bring your book.
help|ជួយ|to make work easier for someone|Can you help me?
learn|រៀន|to get new knowledge|I learn English.
teach|បង្រៀន|to help someone learn|She teaches maths.
need|ត្រូវការ|must have something|I need some sleep.
try|ព្យាយាម, សាក|to make an effort|Try again.`,
"Family and people": `parents|ឪពុកម្ដាយ|mother and father|My parents live nearby.
husband|ប្ដី|a married man|Her husband is a doctor.
wife|ប្រពន្ធ|a married woman|His wife works at a bank.
son|កូនប្រុស|a male child|Their son is five.
daughter|កូនស្រី|a female child|My daughter likes music.
cousin|បងប្អូនជីដូនមួយ|the child of your aunt or uncle|My cousin is visiting.
neighbour|អ្នកជិតខាង|a person who lives near you|Our neighbour is kind.
friend|មិត្តភក្តិ|a person you like and know well|He is my best friend.`,
"Home": `kitchen|ផ្ទះបាយ|the room for cooking|Dad is in the kitchen.
bedroom|បន្ទប់គេង|the room for sleeping|My bedroom is small.
bathroom|បន្ទប់ទឹក|the room with a toilet or shower|Where is the bathroom?
window|បង្អួច|glass you can see through|Open the window.
door|ទ្វារ|you open it to go in|Close the door.
chair|កៅអី|a seat for one person|Sit on this chair.
table|តុ|furniture with a flat top|The food is on the table.
key|កូនសោ|it opens a lock|I lost my key.`,
"Food and drink": `rice|អង្ករ, បាយ|small white grains we cook|We eat rice every day.
vegetable|បន្លែ|a plant we eat|Eat more vegetables.
fruit|ផ្លែឈើ|sweet food from plants|Mango is my favourite fruit.
meat|សាច់|food from animals|I don't eat much meat.
egg|ស៊ុត, ពង|a food from chickens|I had an egg for breakfast.
breakfast|អាហារពេលព្រឹក|the morning meal|Breakfast is ready.
lunch|អាហារថ្ងៃត្រង់|the midday meal|Let's have lunch.
dinner|អាហារពេលល្ងាច|the evening meal|We cook dinner together.
hungry|ឃ្លាន|wanting food|I am hungry.
thirsty|ស្រេកទឹក|wanting a drink|Are you thirsty?`,
"Work and school": `job|ការងារ|work you are paid for|I like my job.
office|ការិយាល័យ|a place to do desk work|She is at the office.
meeting|ការប្រជុំ|people talking about work|The meeting starts at nine.
salary|ប្រាក់ខែ|money you get for your job|My salary is paid monthly.
homework|កិច្ចការផ្ទះ|study you do at home|I finished my homework.
exam|ការប្រឡង|a test|The exam was difficult.
difficult|ពិបាក|not easy|This word is difficult.
easy|ងាយ|not difficult|The lesson is easy.`,
"Places and travel": `market|ផ្សារ|a place to buy things|The market opens early.
hospital|មន្ទីរពេទ្យ|a place for sick people|He is in hospital.
bank|ធនាគារ|a place that keeps money|I am going to the bank.
airport|ព្រលានយន្តហោះ|where planes leave from|We drove to the airport.
ticket|សំបុត្រ|paper that lets you travel or enter|I bought a bus ticket.
turn left|បត់ឆ្វេង|to change direction to the left|Turn left at the bank.
turn right|បត់ស្ដាំ|to change direction to the right|Turn right here.
near|ជិត|not far|The school is near my house.`,
"Feelings": `happy|សប្បាយចិត្ត|feeling good|I am happy today.
sad|ក្រៀមក្រំ|feeling unhappy|The film was sad.
angry|ខឹង|feeling very annoyed|Don't be angry.
tired|ហត់, អស់កម្លាំង|needing rest|I am tired after work.
worried|ព្រួយបារម្ភ|thinking about problems|She is worried about the exam.
excited|រំភើប|very happy about something coming|We are excited about the trip.
nervous|ភ័យ|a little afraid|I feel nervous.
proud|មានមោទនភាព|pleased about something you did|I am proud of you.`
};

const rows = text => text.split("\n").map(line => line.split("|"));
const weekKhmer = Object.fromEntries(rows(WEEK_KHMER).map(([w, km, ex]) => [w, { km, ex }]));
