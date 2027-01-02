/* MJ Arena: ৯৫টি টাইপিং গেম */
(()=>{
'use strict';
const S=s=>s.split(' '),P=s=>s.split(';').map(x=>x.split(':'));
const BANK={
en:[
S('sun map cup dog hat pen red box bus cat egg fan ice jam key leg man net owl pig rat sky tea toy van web zoo arm bed car day eye fox gum hen ink jar kite lamp milk nest rain road ship star tree wind book fish bird door hand moon'),
S('garden window yellow travel school friend orange bridge market silver planet rocket pencil summer winter doctor farmer flower forest island jungle monkey rabbit banana butter cheese dinner family guitar hammer letter mirror number office parrot people pocket puzzle river saddle tiger train village water wonder candle castle'),
S('adventure beautiful challenge dangerous education fantastic generation happiness important knowledge landscape mysterious necessary opportunity particular question remember strength technology umbrella vegetable wonderful absolute boundary calendar decision elephant frequency guarantee hospital industry journalist keyboard language mountain newspaper ordinary pleasure quantity research')],
bn:[
S('বই ফুল ফল নদী পাখি গাছ মাঠ ঘর পথ কাজ আলো দিন রাত গান ছবি কলম মাছ দুধ ভাত জল মেঘ রোদ চাঁদ তারা পাতা হাত পা চোখ নাক কান মুখ মাথা আম জাম কলা লাল নীল সাদা কালো বন ঘাস হাঁস মোরগ গরু ছাগল বাঘ হাতি নৌকা'),
S('আকাশ বাতাস সকাল বিকাল শিক্ষা মানুষ বন্ধু স্কুল শহর গ্রাম বাগান জানালা দরজা বাজার কৃষক শিক্ষক ডাক্তার পাহাড় সাগর জঙ্গল বানর খরগোশ প্রজাপতি পেঁয়াজ রসুন সবজি পরিবার আনন্দ স্বপ্ন সাহস ভাষা দেশপ্রেম খেলাধুলা পড়াশোনা রান্নাঘর টেবিল চেয়ার কাগজ পেন্সিল ঘড়ি ছাতা জুতা বালিশ চাদর আয়না পুকুর উঠান বারান্দা রাস্তা সেতু'),
S('স্বাধীনতা প্রযুক্তি অভিজ্ঞতা প্রতিযোগিতা অধ্যবসায় পরিকল্পনা সহযোগিতা যোগাযোগ ব্যবস্থাপনা দায়িত্ব মনোযোগ গবেষণা বিজ্ঞান পরিবেশ সংস্কৃতি অর্থনীতি নেতৃত্ব প্রতিষ্ঠান নিরাপত্তা ভবিষ্যৎ সম্ভাবনা প্রশিক্ষণ কার্যক্রম প্রস্তুতি কর্মসংস্থান স্বাস্থ্যসেবা বিশ্ববিদ্যালয় জ্ঞানার্জন আত্মবিশ্বাস শৃঙ্খলা কৃতজ্ঞতা ঐতিহ্য মুক্তিযুদ্ধ বঙ্গোপসাগর আন্তর্জাতিক পর্যবেক্ষণ উন্নয়ন সৃজনশীলতা ব্যক্তিত্ব শ্রদ্ধা')]};
const SENT={
en:['The sun rises in the east.','I like to read a good book.','Our school has a big playground.','She writes a letter to her friend.','Birds are singing in the green trees.','Practice every day to type faster.','Honesty is the best policy.','A small step can begin a long journey.','We should keep our city clean.','The farmer works hard in the field.','Clean water is essential for good health.','Reading helps us learn about the world.','Never put off until tomorrow what you can do today.','Teamwork makes a difficult task easier.','The boat moved slowly across the river.','Technology changes the way people communicate.','Plant a tree and protect the environment.','Good manners cost nothing but mean a lot.'],
bn:['আমি বই পড়তে ভালোবাসি।','সূর্য পূর্ব দিকে ওঠে।','আমাদের গ্রামটি খুব সুন্দর।','নদীতে নৌকা চলছে।','পাখিরা গাছে গান গায়।','প্রতিদিন অনুশীলন করলে গতি বাড়ে।','সততাই সর্বোৎকৃষ্ট পন্থা।','আমরা আমাদের শহর পরিষ্কার রাখব।','কৃষক মাঠে কঠোর পরিশ্রম করেন।','বিশুদ্ধ পানি সুস্বাস্থ্যের জন্য জরুরি।','গাছ লাগান, পরিবেশ বাঁচান।','সময়ের কাজ সময়ে করা উচিত।','বই আমাদের সবচেয়ে ভালো বন্ধু।','পরিশ্রম সৌভাগ্যের চাবিকাঠি।','মা রান্নাঘরে ভাত রান্না করছেন।','শিশুরা মাঠে ফুটবল খেলছে।','শিক্ষা মানুষের জীবনকে আলোকিত করে।','বর্ষাকালে খাল-বিল পানিতে ভরে যায়।']};
const PARA={
en:['A good habit grows slowly. When you practise for a few minutes every day, your fingers begin to remember where each key lives. Speed follows accuracy.','The morning market was full of colour. Farmers arranged fresh vegetables, children carried small bags, and the smell of warm bread filled the narrow street.','Rain had stopped before noon. The river looked calm, the air felt clean, and a row of white ducks walked happily towards the pond beside the old school.','Libraries are quiet places where curious minds travel far. One shelf may take you to the ocean floor, and the next may carry you among distant stars.'],
bn:['ভালো অভ্যাস ধীরে ধীরে গড়ে ওঠে। প্রতিদিন কিছুক্ষণ অনুশীলন করলে আঙুলগুলো নিজে থেকেই প্রতিটি অক্ষরের অবস্থান মনে রাখতে শেখে।','সকালের বাজার নানা রঙে ভরে উঠেছে। কৃষকেরা টাটকা সবজি সাজিয়ে বসেছেন, আর গরম পিঠার গন্ধে চারদিক ম ম করছে।','দুপুরের আগেই বৃষ্টি থেমে গেল। নদী শান্ত হলো, বাতাস নির্মল লাগল, আর এক সারি হাঁস হেলেদুলে পুকুরের দিকে চলল।','গ্রন্থাগার এমন এক নীরব জায়গা, যেখানে কৌতূহলী মন বহু দূরে ঘুরে আসে। একটি বই সাগরের তলে নেয়, আরেকটি নিয়ে যায় তারার দেশে।']};
/* প্রশ্ন: [বাংলা প্রশ্ন, উত্তর, English question, answer] — একাধিক উত্তর | দিয়ে */
const QZ={
bd:[['বাংলাদেশের রাজধানী কোনটি?','ঢাকা','Capital of Bangladesh?','Dhaka'],['জাতীয় ফুল কী?','শাপলা','National flower of Bangladesh?','water lily|shapla'],['জাতীয় মাছ কী?','ইলিশ','National fish of Bangladesh?','hilsa|ilish'],['জাতীয় পাখি কী?','দোয়েল','National bird of Bangladesh?','doel|magpie robin'],['জাতীয় ফল কী?','কাঁঠাল','National fruit of Bangladesh?','jackfruit'],['জাতীয় কবি কে?','নজরুল|কাজী নজরুল ইসলাম','National poet of Bangladesh?','Nazrul|Kazi Nazrul Islam'],['জাতীয় সংগীতের রচয়িতা কে?','রবীন্দ্রনাথ|রবীন্দ্রনাথ ঠাকুর','Who wrote the national anthem?','Tagore|Rabindranath Tagore'],['বাংলাদেশের মুদ্রার নাম কী?','টাকা','Currency of Bangladesh?','taka'],['বিশ্বের বৃহত্তম ম্যানগ্রোভ বন কোনটি?','সুন্দরবন','Largest mangrove forest of Bangladesh?','Sundarbans|Sundarban'],['দীর্ঘতম সমুদ্রসৈকত কোথায়?','কক্সবাজার','Where is the longest sea beach?',"Cox's Bazar|Coxs Bazar"],['বাংলাদেশে বিভাগ কয়টি?','৮','How many divisions are there?','8'],['বাংলাদেশে জেলা কয়টি?','৬৪','How many districts are there?','64']],
world:[['জাপানের রাজধানী? 🇯🇵','টোকিও','Capital of Japan? 🇯🇵','Tokyo'],['ফ্রান্সের রাজধানী? 🇫🇷','প্যারিস','Capital of France? 🇫🇷','Paris'],['নেপালের রাজধানী? 🇳🇵','কাঠমান্ডু','Capital of Nepal? 🇳🇵','Kathmandu'],['ইতালির রাজধানী? 🇮🇹','রোম','Capital of Italy? 🇮🇹','Rome'],['মিশরের রাজধানী? 🇪🇬','কায়রো','Capital of Egypt? 🇪🇬','Cairo'],['থাইল্যান্ডের রাজধানী? 🇹🇭','ব্যাংকক','Capital of Thailand? 🇹🇭','Bangkok'],['বৃহত্তম মহাদেশ? 🌏','এশিয়া','Largest continent? 🌏','Asia'],['বৃহত্তম মহাসাগর? 🌊','প্রশান্ত|প্রশান্ত মহাসাগর','Largest ocean? 🌊','Pacific'],['সর্বোচ্চ পর্বতশৃঙ্গ? 🏔️','এভারেস্ট','Highest mountain? 🏔️','Everest'],['ক্ষুদ্রতম দেশ? ⛪','ভ্যাটিকান|ভ্যাটিকান সিটি','Smallest country? ⛪','Vatican|Vatican City']],
sci:[['পানির রাসায়নিক সংকেত?','H2O','Chemical formula of water?','H2O'],['লাল গ্রহ কোনটি?','মঙ্গল','Which is the red planet?','Mars'],['উদ্ভিদ সালোকসংশ্লেষণে কোন গ্যাস নেয়?','কার্বন ডাই অক্সাইড','Gas used by plants in photosynthesis?','carbon dioxide|CO2'],['শ্বাস নিতে আমাদের কোন গ্যাস দরকার?','অক্সিজেন','Which gas do we need to breathe?','oxygen'],['রক্ত পাম্প করে কোন অঙ্গ?','হৃদপিণ্ড|হৃৎপিণ্ড','Which organ pumps blood?','heart'],['মানবদেহের বৃহত্তম অঙ্গ?','ত্বক|চামড়া','Largest organ of the human body?','skin'],['সমুদ্রপৃষ্ঠে পানি কত ডিগ্রি সেলসিয়াসে ফোটে?','১০০','Boiling point of water in Celsius at sea level?','100'],['বস্তুকে পৃথিবীর দিকে টানে কোন বল?','অভিকর্ষ|মাধ্যাকর্ষণ','Force that pulls objects to Earth?','gravity'],['সৌরজগতের বৃহত্তম গ্রহ?','বৃহস্পতি','Largest planet in the solar system?','Jupiter']],
hist:[['পলাশীর যুদ্ধ কোন সালে?','১৭৫৭','Year of the Battle of Plassey?','1757'],['বঙ্গভঙ্গ কোন সালে?','১৯০৫','Year of the first Partition of Bengal?','1905'],['ভারত বিভাগ কোন সালে?','১৯৪৭','Year of the Partition of India?','1947'],['ভাষা আন্দোলনে শহিদ দিবস কোন সালে?','১৯৫২','Year of the Language Movement martyrdom?','1952'],['ছয় দফা ঘোষণা হয় কোন সালে?','১৯৬৬','Year of the Six Point demand?','1966'],['ঊনসত্তরের গণঅভ্যুত্থান কোন সালে?','১৯৬৯','Year of the mass uprising in East Pakistan?','1969'],['পাকিস্তানের প্রথম সাধারণ নির্বাচন কোন সালে?','১৯৭০','Year of the first general election of Pakistan?','1970'],['বাংলাদেশের মুক্তিযুদ্ধ কোন সালে?','১৯৭১','Year of the Liberation War of Bangladesh?','1971']],
geo:[['বাংলাদেশের দক্ষিণে কোন উপসাগর?','বঙ্গোপসাগর','Which bay lies south of Bangladesh?','Bay of Bengal|Bengal'],['গঙ্গা বাংলাদেশে কী নামে প্রবাহিত?','পদ্মা','Name of the Ganges inside Bangladesh?','Padma'],['বিশ্বের বৃহত্তম উষ্ণ মরুভূমি?','সাহারা','Largest hot desert?','Sahara'],['ক্ষুদ্রতম মহাদেশ?','অস্ট্রেলিয়া|ওশেনিয়া','Smallest continent?','Australia|Oceania'],['কাঠমান্ডু কোন দেশের রাজধানী?','নেপাল','Which country is Kathmandu the capital of?','Nepal'],['বাংলাদেশের দক্ষিণ-পূর্বের প্রতিবেশী দেশ?','মিয়ানমার','South-eastern neighbour of Bangladesh?','Myanmar'],['চা-বাগানের জন্য বিখ্যাত বিভাগ?','সিলেট','Division famous for tea gardens?','Sylhet'],['আমাজন নদী কোন মহাদেশে?','দক্ষিণ আমেরিকা','Continent of the Amazon river?','South America']],
gram:[['"পড়" ধাতু: সে বই ___ (বর্তমান)','পড়ে','He ___ a book every day. (read)','reads'],['বহুবচন: "ছাত্র" (-রা যোগে)','ছাত্ররা','Plural of "child"?','children'],['স্ত্রীলিঙ্গ: "শিক্ষক"','শিক্ষিকা','Past tense of "go"?','went'],['সন্ধি করো: বিদ্যা + আলয়','বিদ্যালয়','Comparative of "good"?','better'],['সন্ধি করো: হিম + আলয়','হিমালয়','Plural of "mouse"?','mice'],['স্ত্রীলিঙ্গ: "নায়ক"','নায়িকা','Article: ___ apple','an'],['বিশেষণ করো: "জল"','জলীয়','Past participle of "write"?','written'],['বিশেষ্য করো: "সুন্দর"','সৌন্দর্য','Noun form of "happy"?','happiness'],['স্ত্রীলিঙ্গ: "লেখক"','লেখিকা','Superlative of "bad"?','worst']]};
const SYN={bn:[['সূর্য','রবি|দিবাকর|ভানু'],['চাঁদ','চন্দ্র|শশী'],['পানি','জল|সলিল|নীর'],['নদী','তটিনী|স্রোতস্বিনী'],['আকাশ','গগন|অম্বর|নভ'],['ফুল','পুষ্প|কুসুম'],['পাখি','পক্ষী|বিহঙ্গ'],['রাত','রজনী|নিশি'],['পৃথিবী','ধরণী|বসুন্ধরা'],['বন','অরণ্য|জঙ্গল']],en:[['big','large|huge'],['happy','glad|joyful'],['fast','quick|rapid'],['begin','start|commence'],['smart','clever|bright'],['small','little|tiny'],['end','finish|stop'],['silent','quiet|mute'],['rich','wealthy'],['brave','bold|fearless']]};
const ANT={bn:P('আলো:অন্ধকার;দিন:রাত;ভালো:মন্দ|খারাপ;বড়:ছোট;সত্য:মিথ্যা;সুখ:দুঃখ;আশা:নিরাশা|হতাশা;জয়:পরাজয়;উপরে:নিচে;নতুন:পুরাতন|পুরনো;গরম:ঠান্ডা;আয়:ব্যয়;শুরু:শেষ;কঠিন:সহজ'),en:P('light:dark;day:night;good:bad;big:small;true:false;happy:sad;hot:cold;early:late;open:close|closed|shut;rich:poor;strong:weak;win:lose;up:down;easy:hard|difficult')};
const RID={bn:P('পা আছে চারটি, তবু হাঁটে না:টেবিল|চেয়ার|খাট;মাথার ওপর থাকে, বৃষ্টিতে ভেজে, আমাকে বাঁচায়:ছাতা;হাত আছে, মুখ আছে, সারাদিন টিকটিক করে:ঘড়ি;যত কাটবে তত বড় হবে:গর্ত;দিনে ঘুমায়, রাতে ডাকে হুতুম:পেঁচা;কাটলে কাঁদায়, রান্নায় হাসায়:পেঁয়াজ;সবুজ বাইরে, লাল ভেতরে, কালো দানা:তরমুজ;মুখ দেখায়, কথা বলে না:আয়না;রাতের আকাশে থালার মতো:চাঁদ;পাতা আছে কিন্তু গাছ নয়:বই|খাতা'),en:P('I have hands but cannot clap:clock|watch;I have keys but open no locks:keyboard|piano;The more you take from me the bigger I get:hole;I fall but never get hurt:rain|snow;I have a neck but no head:bottle;I get wet while drying you:towel;I have pages but I am not a tree:book;I shine at night and change my shape:moon;You can catch me but not throw me:cold;I show your face but never speak:mirror')};
const SPELL={bn:P('মুহূর্ত:মূহুর্ত:মুহুর্ত;শ্রদ্ধাঞ্জলি:শ্রদ্ধাঞ্জলী:শ্রদ্ধান্জলি;পিপীলিকা:পিপিলিকা:পীপিলিকা;বুদ্ধিজীবী:বুদ্ধিজীবি:বুদ্ধিজিবী;পৈতৃক:পৈত্রিক:পৈত্রীক;স্বাতন্ত্র্য:স্বাতন্ত্র:সাতন্ত্র্য;মরীচিকা:মরিচিকা:মরীচীকা;সমীচীন:সমিচীন:সমীচিন;কৃষিজীবী:কৃষিজীবি:কৃষীজিবী;উজ্জ্বল:উজ্বল:উজ্জল'),en:P('necessary:neccessary:necesary;receive:recieve:receeve;separate:seperate:separete;definitely:definately:definitly;accommodate:accomodate:acommodate;beginning:begining:beggining;government:goverment:govermnent;occurrence:occurence:ocurrence;embarrass:embarass:embarras;calendar:calender:calander')};
const MEAN={bn:P('যা সহজে ভাঙে:ভঙ্গুর;যার শত্রু জন্মায়নি:অজাতশত্রু;যা বলা হয়নি:অনুক্ত;জানার ইচ্ছা:জিজ্ঞাসা;যার তুলনা নেই:অতুলনীয়;উপকারীর উপকার যে স্বীকার করে:কৃতজ্ঞ;যা কষ্টে জয় করা যায়:দুর্জয়;অনেকের মধ্যে একজন:অন্যতম;যে সব জানে:সর্বজ্ঞ;আকাশে যে চরে:খেচর'),en:P('very big:enormous;full of hope (আশাবাদী):hopeful;to make better (উন্নত করা):improve;very old (প্রাচীন):ancient;able to be trusted (নির্ভরযোগ্য):reliable;to look at carefully (পর্যবেক্ষণ):observe;not common (বিরল):rare;to give help (সহায়তা):assist;a great wish (উচ্চাকাঙ্ক্ষা):ambition;easily broken (ভঙ্গুর):fragile')};
const BLANK={bn:P('সূর্য ___ দিকে অস্ত যায়।:পশ্চিম;আমরা ___ দিয়ে দেখি।:চোখ;মৌমাছি ___ তৈরি করে।:মধু;গরু আমাদের ___ দেয়।:দুধ;বাংলা আমাদের ___ ভাষা।:মাতৃ;পাখি আকাশে ___।:ওড়ে;মাছ ___ বাস করে।:পানিতে|জলে;শীতকালে ___ পিঠা খাই।:আমরা;রাতের আকাশে ___ ওঠে।:চাঁদ'),en:P('The sun sets in the ___.:west;We see with our ___.:eyes;Bees make ___.:honey;A cow gives us ___.:milk;Fish live in ___.:water;Birds ___ in the sky.:fly;There are seven days in a ___.:week;Ice is very ___.:cold;We read books in a ___.:library')};
const ODD={bn:['আম কলা জাম আলু','গরু ছাগল ভেড়া ইলিশ','লাল নীল সবুজ টেবিল','ঢাকা খুলনা রাজশাহী পদ্মা','দোয়েল ময়না টিয়া বাদুড়','বই খাতা কলম হাঁড়ি','শনিবার রবিবার সোমবার বৈশাখ','চোখ কান নাক জুতা'],en:['mango banana apple potato','cow goat sheep salmon','red blue green table','London Paris Tokyo Asia','car bus truck banana','book pen paper spoon','Monday Friday Sunday April','eye ear nose shoe']};/* শেষেরটি আলাদা */
const EMOJI={bn:P('🍎:আপেল;🐘:হাতি;🌙:চাঁদ;☂️:ছাতা;🐟:মাছ;🌹:গোলাপ;🏠:বাড়ি|ঘর;🚲:সাইকেল;📚:বই;🐅:বাঘ;🍌:কলা;⏰:ঘড়ি;✈️:বিমান|উড়োজাহাজ;🥚:ডিম;🌳:গাছ;⚽:বল|ফুটবল'),en:P('🍎:apple;🐘:elephant;🌙:moon;☂️:umbrella;🐟:fish;🌹:rose;🏠:house|home;🚲:bicycle|cycle;📚:book|books;🐅:tiger;🍌:banana;⏰:clock;✈️:plane|airplane;🥚:egg;🌳:tree;⚽:ball|football')};
const FEEL={bn:P('😀:খুশি;😢:দুঃখ;😡:রাগ;😴:ঘুম;😱:ভয়;🤔:ভাবনা|চিন্তা;😋:মজা;🥶:ঠান্ডা;🥵:গরম;🤒:জ্বর;😂:হাসি;😍:ভালোবাসা'),en:P('😀:happy;😢:sad;😡:angry;😴:sleepy|sleep;😱:scared;🤔:thinking;😋:yummy|tasty;🥶:cold;🥵:hot;🤒:sick;😂:laughing|funny;😍:love')};
const ANIMAL={bn:S('বাঘ সিংহ হাতি ঘোড়া গরু ছাগল ভেড়া কুকুর বিড়াল হরিণ বানর ভালুক শিয়াল খরগোশ ইঁদুর সাপ কুমির ব্যাঙ মাছ পাখি হাঁস মুরগি কবুতর কাক ময়ূর টিয়া পেঁচা উট গাধা মহিষ জিরাফ জেব্রা গণ্ডার নেকড়ে কচ্ছপ তিমি হাঙর ডলফিন বাদুড় কাঠবিড়ালি শূকর দোয়েল শালিক ময়না চিল শকুন ঈগল'),en:S('tiger lion elephant horse cow goat sheep dog cat deer monkey bear fox rabbit rat mouse snake crocodile frog fish bird duck hen pigeon crow peacock parrot owl camel donkey buffalo giraffe zebra rhino wolf turtle whale shark dolphin bat squirrel pig eagle kangaroo panda leopard cheetah hippo otter')};
const FOOD={bn:S('ভাত ডাল মাছ মাংস ডিম দুধ রুটি পরোটা খিচুড়ি বিরিয়ানি পোলাও পিঠা পায়েস সেমাই দই মিষ্টি রসগোল্লা সন্দেশ আলু বেগুন টমেটো শসা আম কলা আপেল কমলা'),en:S('rice soup fish meat egg milk bread cake curry salad noodles pizza burger yogurt sweet honey butter cheese potato tomato mango banana apple orange pudding juice')};
const FUNNY={bn:S('ফুচকা ঝালমুড়ি টুংটাং ধুমধাড়াক্কা হিজিবিজি ক্যাঁচক্যাঁচ ঘ্যানঘ্যান ফিসফাস গপাগপ টইটম্বুর হুলস্থুল ল্যাবেন্ডিস খটমট ঝিরিঝিরি ভ্যাবাচ্যাকা'),en:S('bubble giggle wobble noodle pickle doodle zigzag hiccup snuggle bamboozle flabbergast kerfuffle gobbledygook wiggle squish')};
const FSENT={bn:['বিড়ালটি চশমা পরে খবরের কাগজ পড়ছে।','একটি ব্যাঙ ছাতা মাথায় বাজারে গেল।','মামা ঘুমের মধ্যে রসগোল্লা গুনছেন।','ছাগলটি পরীক্ষার খাতা চিবিয়ে ফেলল।','হাতি সাইকেল চালিয়ে স্কুলে যাচ্ছে।','তেলাপোকা দেখে পালোয়ান টেবিলে উঠল।'],en:['The cat is reading a newspaper with glasses.','A frog took an umbrella to the market.','My uncle counts sweets in his sleep.','The goat ate my homework for lunch.','An elephant rides a bicycle to school.','The strong man jumped away from a tiny cockroach.']};
const TWIST={bn:['কাঁচা পাপড় পাকা পাপড়।','পাখি পাকা পেঁপে খায়।','চারটি চড়ুই চারটি চিনা চাল চিবোয়।','জলে চুন তাজা, তেলে চুল তাজা।','লাল বুলবুল লাল ফল খায়।'],en:['She sells sea shells by the sea shore.','Red lorry, yellow lorry, red lorry.','Six slippery snails slid slowly south.','Fresh fried fish from the fifth ship.','Black bugs bleed black blood.']};
/* মৌলিক (এই সাইটের জন্য লেখা) সিনেমার মতো সংলাপ */
const DIALOG={bn:[['নায়ক','আমি হার মানতে শিখিনি।'],['বন্ধু','তাহলে চলো, আজই শুরু করি।'],['মা','বাবা, সাবধানে ফিরে আসিস।'],['নায়ক','সত্যের পথ কঠিন, তবু সুন্দর।'],['খলনায়ক','তুমি একা কী করতে পারবে?'],['নায়ক','একা নই, পুরো গ্রাম আমার সঙ্গে।'],['বন্ধু','শেষ ট্রেনটা এখনই ছেড়ে যাবে!']],en:[['Hero','I never learned how to give up.'],['Friend','Then let us begin today.'],['Mother','Come home safely, my child.'],['Hero','The honest road is hard but bright.'],['Villain','What can you do all alone?'],['Hero','I am not alone. The village stands with me.'],['Friend','The last train is leaving right now!']]};
const COLORS=[['লাল','red','#e5383b'],['নীল','blue','#2563eb'],['সবুজ','green','#16a34a'],['হলুদ','yellow','#eab308'],['কালো','black','#111827'],['গোলাপি','pink','#ec4899'],['কমলা','orange','#f97316'],['বেগুনি','purple','#8b5cf6']];
const SHAPES=[['বৃত্ত','circle','<circle cx="50" cy="50" r="40"/>'],['ত্রিভুজ','triangle','<path d="M50 8 92 88H8Z"/>'],['বর্গ','square','<rect x="14" y="14" width="72" height="72"/>'],['আয়তক্ষেত্র','rectangle','<rect x="4" y="27" width="92" height="46"/>'],['তারা','star','<path d="M50 5l11 31h33L67 56l10 33-27-20-27 20 10-33L6 36h33z"/>'],['পঞ্চভুজ','pentagon','<path d="M50 6 94 38 77 91H23L6 38Z"/>'],['ষড়ভুজ','hexagon','<path d="M27 10h46l23 40-23 40H27L4 50Z"/>'],['ডিম্বাকৃতি','oval','<ellipse cx="50" cy="50" rx="46" ry="29"/>'],['হৃদয়','heart','<path d="M50 90C-20 45 20-5 50 28 80-5 120 45 50 90Z"/>'],['রম্বস','rhombus','<path d="M50 4 82 50 50 96 18 50Z"/>']];
const CODE=['let x = 10;','const name = "MJ";','if (a > b) { return a; }','for (let i = 0; i < 5; i++) {}','console.log("Hello");','<h1>Bangla Lab</h1>','body { margin: 0; }','def add(a, b): return a + b','print(len(items))','SELECT * FROM users;','const sum = arr.length * 2;','while (n > 0) n--;'];
const CAPS=['Dhaka is the capital of Bangladesh.','Rina and Karim visited Sylhet in May.','The Padma and the Meghna are rivers.','We celebrate Victory Day in December.','Mount Everest is in Asia.','NASA sent Apollo to the Moon.','I met Mr. Ali on Friday.','Eid Mubarak to You and Your Family.'];
const PUNCT={bn:['তুমি কি আজ আসবে?','বাহ! কী সুন্দর ফুল!','আমি, তুমি ও সে যাব।','তিনি বললেন, "সত্য কথা বলো।"','সকাল হলো; পাখিরা ডাকল।','রং তিনটি: লাল, নীল ও সবুজ।'],en:['Are you coming today?','Wow! What a lovely flower!','I bought rice, fish, and salt.','He said, "Always tell the truth."',"It's raining; take an umbrella.",'Three colours: red, blue, and green.',"Don't stop (not yet)."]};
const ANAG=[{bn:['ক','ল','ম','ন','া'],w:S('কল কম কলম নল মন নাক কান মালা কলা নাম মান কাল')},{en:'TEAMS',w:S('team tea eat ate sea set mate meat seat east meet steam mast sat met am at as')},{bn:['ব','ন','া','র','দ'],w:S('বন রব নর বান বার দান নদ দর বাদ রান')},{en:'PLANET',w:S('plan plane plant plate pan pen pet net ten tan ant ate eat late lane leap pale neat tale lap tap nap pea tea let')},{en:'STREAM',w:S('stream master team meat mate steam smart rest set sat rat art arm are ear tear east seat mast star term same')}];

/* ---------- গ্রাফিক্স: ক্যানভাসে আঁকা দৃশ্য, চরিত্র ও প্রভাব (বাইরের কোনো ছবি লাগে না) ---------- */
const TAU=Math.PI*2;
const grad=(c,x0,y0,x1,y1,cols)=>{const g=c.createLinearGradient(x0,y0,x1,y1);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g};
const ball=(c,x,y,r,light,dark)=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,light);g.addColorStop(1,dark);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const oval=(c,x,y,rx,ry,f,rot)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);c.fill()};
const box=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);c.fill()};
const poly=(c,pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const line=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};

/* ===== পরিবেশ: W×H, t = সেকেন্ড ===== */
const sky=(c,W,H,a,b)=>{c.fillStyle=grad(c,0,0,0,H,[a,b]);c.fillRect(0,0,W,H)};
const sun=(c,x,y,r)=>{const g=c.createRadialGradient(x,y,r*.3,x,y,r*3);g.addColorStop(0,'#fff7c2cc');g.addColorStop(1,'#fff7c200');c.fillStyle=g;c.fillRect(x-r*3,y-r*3,r*6,r*6);ball(c,x,y,r,'#fffbe0','#ffc531')};
const cloud=(c,x,y,s)=>{c.globalAlpha=.9;[[0,0,16],[18,-7,20],[40,0,15],[20,5,18]].forEach(p=>ball(c,x+p[0]*s,y+p[1]*s,p[2]*s,'#ffffff','#dbe7f5'));c.globalAlpha=1};
const clouds=(c,W,H,t)=>{for(let i=0;i<3;i++)cloud(c,((i*W/2.6+t*(6+i*3))%(W+120))-70,H*(.16+i*.11),.5+i*.14)};
const hills=(c,W,H,base,amp,col,shift,n)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8;x+=8)c.lineTo(x,base+Math.sin((x+shift)/(n||60))*amp+Math.sin((x+shift)/23)*amp*.25);c.lineTo(W,H);c.fill()};
const peaks=(c,W,H,base,col,snow)=>{for(let i=-1;i<5;i++){const x=i*W/4+40,h=H*(.34+hash(i+3)*.25);poly(c,[[x-h,base],[x,base-h],[x+h,base]],col);if(snow)poly(c,[[x-h*.28,base-h*.72],[x,base-h],[x+h*.28,base-h*.72],[x+h*.08,base-h*.64],[x-h*.08,base-h*.74]],'#f4f8ff')}};
const stars=(c,W,H,t,n)=>{for(let i=0;i<n;i++){c.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.5+i));c.fillStyle='#fff';c.fillRect(hash(i)*W,hash(i+99)*H,1.6,1.6)}c.globalAlpha=1};
const pine=(c,x,y,s,col)=>{box(c,x-2*s,y-7*s,4*s,8*s,1,'#6b4226');for(let i=0;i<3;i++)poly(c,[[x-(15-i*3)*s,y-(6+i*9)*s],[x,y-(24+i*9)*s],[x+(15-i*3)*s,y-(6+i*9)*s]],col)};
const leafy=(c,x,y,s)=>{box(c,x-3*s,y-22*s,6*s,23*s,2,'#7a4a28');[[0,-32,15],[-11,-25,11],[11,-25,11]].forEach(p=>ball(c,x+p[0]*s,y+p[1]*s,p[2]*s,'#6fd66a','#1d6b35'))};
const tower=(c,x,y,w,h,t,i)=>{c.fillStyle=grad(c,x,0,x+w,0,['#5b6b8c','#2c3550']);c.fillRect(x,y-h,w,h);for(let r=6;r<h-6;r+=10)for(let k=4;k<w-6;k+=9){c.fillStyle=hash(i*31+r+k+(t/3|0)%3)>.5?'#ffe58a':'#3b4766';c.fillRect(x+k,y-h+r,4,5)}};
const shelf=(c,W,y)=>{box(c,0,y,W,5,0,'#6d4423');for(let x=6,i=0;x<W;i++){const w=7+hash(i+y)*8,h=16+hash(i*3+y)*14;box(c,x,y-h,w,h,1,'hsl('+(hash(i*7+y)*360|0)+' 55% 48%)');c.fillStyle='#ffffff66';c.fillRect(x+1,y-h+4,w-2,2);x+=w+1}};
const bricks=(c,W,H,a,b)=>{c.fillStyle=a;c.fillRect(0,0,W,H);for(let y=0,r=0;y<H;y+=14,r++)for(let x=-(r%2)*16;x<W;x+=32)box(c,x+1,y+1,30,12,2,b)};
const torch=(c,x,y,t)=>{box(c,x-2,y,4,16,1,'#5a3a1c');const f=1+Math.sin(t*11+x)*.12;oval(c,x,y-5,6*f,10*f,'#ff8a1f');oval(c,x,y-3,3,6*f,'#ffe066')};
const bubbles=(c,W,H,t)=>{for(let i=0;i<14;i++){const y=H-((t*(14+hash(i)*20)+hash(i+5)*H)%H);c.strokeStyle='#ffffff88';c.lineWidth=1;c.beginPath();c.arc(hash(i+2)*W+Math.sin(t*2+i)*4,y,2+hash(i+8)*3,0,TAU);c.stroke()}};
const ENV={
  road(c,W,H,t){sky(c,W,H,'#79c3ff','#e8f6ff');sun(c,W*.84,H*.2,11);clouds(c,W,H,t);hills(c,W,H,H*.58,8,'#79b96b',t*8);for(let i=0;i<7;i++)leafy(c,((i*90-t*45)%(W+80)+W+80)%(W+80)-40,H*.66,.6);c.fillStyle=grad(c,0,H*.65,0,H,['#5b6270','#2f343d']);c.fillRect(0,H*.65,W,H*.35);c.fillStyle='#fff';c.fillRect(0,H*.67,W,2);for(let x=-((t*120)%44);x<W;x+=44){c.fillStyle='#ffd84a';c.fillRect(x,H*.84,24,3)}},
  sky(c,W,H,t){sky(c,W,H,'#3f9bf0','#cdeeff');sun(c,W*.15,H*.22,12);clouds(c,W,H,t*1.6);hills(c,W,H,H*.86,7,'#8fcf7a',0);hills(c,W,H,H*.94,5,'#5fae58',30)},
  space(c,W,H,t){sky(c,W,H,'#050817','#1b1f4b');stars(c,W,H,t,70);const x=W*.16,y=H*.3;ball(c,x,y,15,'#e7a6ff','#47227a');c.strokeStyle='#d8c4ff99';c.lineWidth=2;c.beginPath();c.ellipse(x,y,25,7,-.3,0,TAU);c.stroke();ball(c,W*.62,H*1.35,H*.55,'#6fa8ff','#142a63')},
  forest(c,W,H,t){sky(c,W,H,'#9fd8c9','#e9f8e4');sun(c,W*.8,H*.18,9);for(let i=0;i<16;i++)pine(c,i*W/15,H*.68+hash(i)*8,.8+hash(i+1)*.3,'#4f8f6a');hills(c,W,H,H*.74,5,'#3f7d45',0);for(let i=0;i<7;i++)pine(c,i*W/6+20,H*.9+hash(i+7)*10,1,'#1f5c38');for(let i=0;i<6;i++)oval(c,(hash(i)*W+t*12)%W,(hash(i+4)*H+t*9)%H,3,1.6,'#c9a227',t+i)},
  ocean(c,W,H,t){sky(c,W,H,'#7fd0ff','#fff1cc');sun(c,W*.8,H*.25,12);clouds(c,W,H,t);for(let i=0;i<4;i++)hills(c,W,H,H*(.56+i*.11),3+i,['#4fb8e8','#2f9ad3','#1d7cbb','#125f99'][i],t*(14+i*9)*(i%2?1:-1),22+i*6)},
  deep(c,W,H,t){sky(c,W,H,'#1a93c4','#053456');c.globalAlpha=.12;for(let i=0;i<5;i++){const x=i*W/4+Math.sin(t*.5+i)*18;poly(c,[[x,0],[x+22,0],[x+62,H],[x+4,H]],'#fff')}c.globalAlpha=1;hills(c,W,H,H*.9,4,'#d8b774',0);for(let i=0;i<12;i++){const x=hash(i)*W;line(c,[[x,H*.93],[x+Math.sin(t*2+i)*5,H*.78],[x+Math.sin(t*2+i+1)*7,H*.66+hash(i+3)*12]],'#1f9e6a',3)}bubbles(c,W,H,t)},
  mountain(c,W,H,t){sky(c,W,H,'#6aa9e9','#ffe1c4');sun(c,W*.2,H*.28,11);clouds(c,W,H,t*.6);peaks(c,W,H,H*.8,'#8b93b8',true);peaks(c,W,H*.8,H*.9,'#5d6690',false);hills(c,W,H,H*.88,5,'#3d7a4c',0)},
  desert(c,W,H,t){sky(c,W,H,'#ffb562','#ffe9b8');sun(c,W*.75,H*.3,15);poly(c,[[W*.12,H*.72],[W*.28,H*.3],[W*.44,H*.72]],'#d19a52');poly(c,[[W*.28,H*.3],[W*.44,H*.72],[W*.33,H*.72]],'#a97735');hills(c,W,H,H*.72,8,'#e8bd6c',0,90);hills(c,W,H,H*.86,7,'#d9a551',50,70)},
  island(c,W,H,t){ENV.ocean(c,W,H,t);oval(c,W*.5,H*.86,W*.3,H*.13,'#eccb86');const x=W*.34,y=H*.8;line(c,[[x,y],[x+4,y-18],[x+12,y-34]],'#8b5a2b',5);for(let a=0;a<5;a++)line(c,[[x+12,y-34],[x+12+Math.cos(a*1.26+3)*20,y-34+Math.sin(a*1.26+3)*11+Math.sin(t*2)*1.5]],'#27894a',4)},
  castle(c,W,H,t){sky(c,W,H,'#33407a','#f3a46b');stars(c,W,H*.4,t,18);peaks(c,W,H,H*.84,'#4a4670',false);const s='#8d8f99';box(c,W*.72,H*.42,W*.2,H*.45,0,s);[W*.7,W*.9].forEach(x=>{box(c,x,H*.3,W*.06,H*.57,0,'#9b9da8');poly(c,[[x-3,H*.3],[x+W*.03,H*.1],[x+W*.06+3,H*.3]],'#a63d3d')});for(let i=0;i<5;i++)box(c,W*.74+i*W*.035,H*.37,W*.018,H*.07,0,s);box(c,W*.795,H*.64,W*.05,H*.23,12,'#4b3220');hills(c,W,H,H*.86,4,'#3c6b45',0)},
  city(c,W,H,t){sky(c,W,H,'#2b3a75','#ff9e7a');sun(c,W*.5,H*.55,13);for(let i=0;i<14;i++)tower(c,i*W/13-8,H*.84,W/18+hash(i)*10,H*(.25+hash(i+2)*.45),t,i);c.fillStyle='#2f343d';c.fillRect(0,H*.84,W,H*.16);for(let i=0;i<3;i++){const x=(t*(40+i*22)+i*150)%(W+50)-25;box(c,x,H*.88+i*3,20,6,3,['#ff5d5d','#5dc8ff','#ffd84a'][i])}},
  stadium(c,W,H,t){sky(c,W,H,'#0e1430','#34437a');for(let r=0;r<4;r++)for(let x=r*4;x<W;x+=9)oval(c,x,H*(.3+r*.1)+Math.sin(t*5+x+r)*1.2,3,4,'hsl('+(hash(x+r*77)*360|0)+' 65% 62%)');[W*.1,W*.9].forEach(x=>{line(c,[[x,H*.7],[x,H*.08]],'#aab',3);box(c,x-12,H*.04,24,9,2,'#fffbe0');c.globalAlpha=.12;poly(c,[[x,H*.08],[x-55,H],[x+55,H]],'#fff');c.globalAlpha=1});c.fillStyle=grad(c,0,H*.7,0,H,['#3fa854','#1f6b35']);c.fillRect(0,H*.7,W,H*.3);c.strokeStyle='#ffffff99';c.lineWidth=2;c.strokeRect(8,H*.76,W-16,H*.2)},
  library(c,W,H){sky(c,W,H,'#5b3b26','#8a5a36');shelf(c,W,H*.28);shelf(c,W,H*.56);box(c,0,H*.8,W,H*.2,0,'#4a2d18');for(let x=0;x<W;x+=46){c.fillStyle='#00000033';c.fillRect(x,H*.8,2,H*.2)}},
  class(c,W,H,t){sky(c,W,H,'#f3e7cf','#e6d2ac');box(c,W*.14,H*.08,W*.72,H*.62,4,'#8b5a2b');box(c,W*.14+5,H*.08+5,W*.72-10,H*.62-10,2,'#1f5c46');c.fillStyle='#ffffffcc';c.font='bold '+(H*.14|0)+'px sans-serif';c.textAlign='left';c.fillText('অ আ ক খ',W*.18,H*.26);c.fillText('A B C 1 2 3',W*.5,H*.26);box(c,0,H*.82,W,H*.18,0,'#b07c49')},
  lab(c,W,H,t){sky(c,W,H,'#dbeafe','#f4f8ff');c.strokeStyle='#b9cbe6';c.lineWidth=1;for(let x=0;x<W;x+=24){c.beginPath();c.moveTo(x,0);c.lineTo(x,H*.78);c.stroke()}box(c,0,H*.8,W,H*.2,0,'#5b6b85');[[.12,'#22c55e'],[.2,'#f97316'],[.82,'#a855f7'],[.9,'#06b6d4']].forEach((p,i)=>{const x=W*p[0],y=H*.8;poly(c,[[x-5,y-34],[x+5,y-34],[x+5,y-22],[x+15,y],[x-15,y],[x-5,y-22]],'#ffffffaa');poly(c,[[x-9,y-13],[x+9,y-13],[x+15,y],[x-15,y]],p[1]);ball(c,x+Math.sin(t*3+i)*3,y-40-(t*14+i*9)%18,2.5,'#fff',p[1])})},
  dungeon(c,W,H,t){bricks(c,W,H,'#1d1a22','#453f4f');torch(c,W*.14,H*.3,t);torch(c,W*.86,H*.3,t);const g=c.createRadialGradient(W/2,H/2,20,W/2,H/2,W*.65);g.addColorStop(0,'#0000');g.addColorStop(1,'#000a');c.fillStyle=g;c.fillRect(0,0,W,H);box(c,0,H*.86,W,H*.14,0,'#2b2631')},
  garden(c,W,H,t){sky(c,W,H,'#a8dcff','#f2fbe9');sun(c,W*.85,H*.18,10);clouds(c,W,H,t);for(let x=6;x<W;x+=16)box(c,x,H*.52,9,H*.22,3,'#fff');box(c,0,H*.6,W,4,0,'#e8e2d0');c.fillStyle=grad(c,0,H*.72,0,H,['#69bf52','#2f7d34']);c.fillRect(0,H*.72,W,H*.28);for(let i=0;i<26;i++){const x=hash(i)*W,y=H*.76+hash(i+3)*H*.2;ball(c,x,y,3,'#fff','hsl('+(hash(i+6)*360|0)+' 80% 55%)')}},
  farm(c,W,H,t){ENV.sky(c,W,H,t);box(c,W*.06,H*.52,W*.14,H*.34,0,'#b83b32');poly(c,[[W*.04,H*.52],[W*.13,H*.34],[W*.22,H*.52]],'#6d2b25');box(c,W*.11,H*.66,W*.04,H*.2,0,'#f3dcc0')},
  terminal(c,W,H,t){sky(c,W,H,'#04140f','#0b2a25');c.font='11px monospace';c.textAlign='left';for(let i=0;i<W/16;i++)for(let k=0;k<6;k++){const y=(hash(i)*H+t*(20+hash(i+1)*34)+k*13)%H;c.fillStyle='rgba(74,222,128,'+(k/7)+')';c.fillText('01<>{}#;$='[(i*3+k+(t*4|0))%10],i*16+4,y)}},
  neon(c,W,H,t){sky(c,W,H,'#170b3b','#3b0f5c');ball(c,W*.5,H*.55,H*.3,'#ffd36e','#ff3d9a');c.fillStyle='#170b3b';for(let i=0;i<4;i++)c.fillRect(0,H*(.5+i*.07),W,2+i);c.strokeStyle='#31e1ff';c.lineWidth=1;for(let i=-8;i<=8;i++){c.beginPath();c.moveTo(W/2+i*12,H*.68);c.lineTo(W/2+i*70,H);c.stroke()}for(let k=0;k<5;k++){const y=H*.68+Math.pow(((k+t)%5)/5,2)*H*.32;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}},
  rain(c,W,H,t){sky(c,W,H,'#3b4a63','#8597ad');for(let i=0;i<4;i++){c.globalAlpha=.75;oval(c,(i*W/3+t*9)%(W+90)-45,H*.14,52,17,'#57637a')}c.globalAlpha=1;hills(c,W,H,H*.78,6,'#46674f',0);for(let i=0;i<60;i++){const y=(hash(i)*H+t*220)%H,x=(hash(i+9)*W+t*30)%W;line(c,[[x,y],[x-2,y+8]],'#cfe6ff99',1.3)}},
  volcano(c,W,H,t){sky(c,W,H,'#240a12','#a83a20');poly(c,[[W*.22,H*.9],[W*.43,H*.24],[W*.57,H*.24],[W*.78,H*.9]],'#3a2226');oval(c,W*.5,H*.24,W*.07,5,'#ffb02e');line(c,[[W*.5,H*.26],[W*.47,H*.48],[W*.5,H*.68]],'#ff7a18',4);for(let i=0;i<18;i++){const p=(t*.5+hash(i))%1;ball(c,W*.5+(hash(i+2)-.5)*W*.35*p,H*.24-Math.sin(p*3.1)*H*.2+p*p*H*.5,2.4,'#ffe066','#ff4d00')}hills(c,W,H,H*.9,4,'#1c0f12',0)},
  night(c,W,H,t){sky(c,W,H,'#0b1533','#31406e');stars(c,W,H*.7,t,45);ball(c,W*.8,H*.24,14,'#fffbe8','#cfc7a0');hills(c,W,H,H*.7,10,'#1d2b4a',0);for(let i=0;i<9;i++)pine(c,i*W/8+12,H*.92,.8,'#0f1c30')}
};

/* ===== চরিত্র ও বস্তু: (0,0) নিচের মাঝখানে, আকার প্রায় ৬০ ===== */
const wheel=(c,x,y,r,t)=>{ball(c,x,y,r,'#555','#111');ball(c,x,y,r*.5,'#eee','#888');line(c,[[x,y],[x+Math.cos(t*14)*r*.5,y+Math.sin(t*14)*r*.5]],'#444',1.2)};
const person=(c,t,body,o)=>{o=o||{};const s=o.still?0:Math.sin(t*9)*7;line(c,[[-3,-20],[-6+s,-10],[-5+s,-1]],o.leg||'#28334d',6);line(c,[[3,-20],[6-s,-10],[5-s,-1]],o.leg||'#28334d',6);box(c,-10,-42,20,25,7,body);line(c,[[-8,-38],[-16,-30-s*.5],[-17,-22]],body,5);line(c,[[8,-38],[16,-30+s*.5],[19,-24]],body,5);ball(c,0,-51,10,'#ffd9b0','#c98a5c');c.fillStyle=o.hair||'#2b1c12';c.beginPath();c.arc(0,-53,10.5,Math.PI,0);c.fill();ball(c,3,-50,1.4,'#222','#000');ball(c,8,-50,1.4,'#222','#000')};
const animal=(c,t,body,dark)=>{const s=Math.sin(t*8)*4;[-14,-6,9,16].forEach((x,i)=>box(c,x+(i%2?s:-s)*.4,-13,5,13,2,dark));oval(c,0,-19,22,12,body);ball(c,20,-32,11,body,dark);poly(c,[[13,-39],[16,-49],[20,-41]],dark);poly(c,[[23,-42],[28,-49],[29,-38]],dark);ball(c,24,-33,1.6,'#222','#000');ball(c,30,-29,2.2,'#333','#000');line(c,[[-20,-22],[-30,-28+s],[-31,-38+s]],dark,4)};
const ART={
  car(c,t,col){c.fillStyle=grad(c,0,-30,0,-7,['#fff8',col||'#e53935']);box(c,-32,-19,64,13,6,col||'#e53935');poly(c,[[-18,-19],[-8,-32],[12,-32],[23,-19]],col||'#e53935');poly(c,[[-13,-20],[-6,-29],[1,-29],[1,-20]],'#bfe7ff');poly(c,[[5,-20],[5,-29],[11,-29],[18,-20]],'#bfe7ff');box(c,-30,-17,58,3,2,'#fff6');ball(c,30,-14,2.6,'#fff','#ffd23f');wheel(c,-19,-7,7,t);wheel(c,19,-7,7,t)},
  runner(c,t,col){person(c,t,col||'#2563eb')},
  explorer(c,t){box(c,-18,-42,10,20,4,'#7a4a24');person(c,t,'#8a9a4b');oval(c,0,-60,15,3,'#a9793f');box(c,-8,-69,16,9,5,'#a9793f')},
  ninja(c,t){person(c,t,'#1f2433',{leg:'#11151f',hair:'#11151f'});box(c,-11,-56,22,6,3,'#c62828');line(c,[[19,-24],[36,-44]],'#dfe7f0',3);line(c,[[-10,-54],[-22,-52+Math.sin(t*7)*3]],'#c62828',3)},
  archer(c,t){person(c,t,'#3f7d45',{still:true});c.strokeStyle='#8b5a2b';c.lineWidth=3;c.beginPath();c.arc(14,-31,17,-1.2,1.2);c.stroke();line(c,[[20,-47],[20,-15]],'#eee',1);line(c,[[8,-31],[38,-31]],'#d7ccc8',2);poly(c,[[38,-35],[45,-31],[38,-27]],'#90a4ae')},
  knight(c,t){person(c,t,'#9aa7b8',{leg:'#5f6b7c',still:true});ball(c,0,-51,11,'#eef3fa','#6b7688');box(c,-2,-54,13,4,1,'#222');oval(c,-16,-28,9,13,'#b03a2e');line(c,[[19,-24],[19,-56]],'#e8eef5',4);line(c,[[14,-28],[24,-28]],'#c9a227',3)},
  student(c,t){person(c,t,'#7c3aed',{still:true});box(c,6,-34,18,13,2,'#fff');line(c,[[15,-34],[15,-21]],'#888',1)},
  rocket(c,t){const f=1+Math.sin(t*30)*.25;c.save();c.translate(0,-22);c.rotate(Math.PI/2);poly(c,[[-7,20],[0,20+18*f],[7,20]],'#ff9f1c');poly(c,[[-3,20],[0,20+10*f],[3,20]],'#fff3b0');poly(c,[[-10,6],[-20,23],[-9,20]],'#d32f2f');poly(c,[[10,6],[20,23],[9,20]],'#d32f2f');c.fillStyle=grad(c,-11,0,11,0,['#fff','#aab6c8']);c.beginPath();c.moveTo(0,-30);c.bezierCurveTo(16,-14,12,12,9,21);c.lineTo(-9,21);c.bezierCurveTo(-12,12,-16,-14,0,-30);c.fill();ball(c,0,-7,6,'#d6f2ff','#1769aa');c.restore()},
  plane(c,t){c.save();c.translate(0,-22+Math.sin(t*2)*3);oval(c,0,0,33,8,'#eef2f7');poly(c,[[-6,0],[-20,20],[-9,21],[9,0]],'#94a3b8');poly(c,[[-23,-3],[-33,-19],[-25,-19],[-13,-4]],'#2563eb');for(let i=0;i<5;i++)ball(c,-8+i*7,-2,2,'#bfe7ff','#1769aa');ball(c,28,-1,4,'#9bd','#246');c.restore()},
  boat(c,t){c.save();c.rotate(Math.sin(t*2)*.04);poly(c,[[-32,-14],[32,-14],[20,0],[-22,0]],'#8b4a22');line(c,[[0,-14],[0,-62]],'#5a3a1c',3);poly(c,[[3,-60],[30,-20],[3,-20]],'#fff');poly(c,[[-3,-52],[-24,-20],[-3,-20]],'#ffd8a8');c.restore()},
  turtle(c,t){const s=Math.sin(t*7)*3;[-16,12].forEach((x,i)=>oval(c,x+(i?s:-s),-4,6,5,'#5d9b47'));ball(c,27,-16,8,'#9ccc65','#33691e');ball(c,30,-18,1.5,'#222','#000');c.fillStyle=grad(c,0,-34,0,-6,['#b08d3c','#3e6b2b']);c.beginPath();c.ellipse(0,-9,24,23,0,Math.PI,0);c.fill();[[-9,-20],[7,-22],[0,-13],[-15,-12],[15,-13]].forEach(p=>oval(c,p[0],p[1],5,4,'#6d8f34'))},
  mouse(c,t){line(c,[[-18,-9],[-30,-4],[-36,-14+Math.sin(t*5)*3]],'#d48fa0',2.5);oval(c,-3,-11,18,11,'#a8adb8');ball(c,14,-14,9,'#c7ccd6','#7c8190');ball(c,10,-24,6,'#f3c1cc','#a8adb8');ball(c,18,-16,1.6,'#222','#000');ball(c,23,-12,2.3,'#f99','#c55')},
  fish(c,t,col){c.save();c.translate(0,-20+Math.sin(t*3)*4);const w=Math.sin(t*9)*5;poly(c,[[-18,0],[-34,-13+w],[-34,13+w]],col||'#ff8a3d');c.fillStyle=grad(c,0,-15,0,15,['#fff',col||'#ff8a3d']);c.beginPath();c.ellipse(0,0,23,14,0,0,TAU);c.fill();poly(c,[[-4,-13],[8,-23],[12,-12]],col||'#ff8a3d');line(c,[[-4,-10],[-6,0],[-4,10]],'#fff9',3);ball(c,13,-3,4,'#fff','#ddd');ball(c,14,-3,2,'#222','#000');c.restore()},
  bird(c,t){c.save();c.translate(0,-28+Math.sin(t*4)*5);const w=Math.sin(t*10)*16;oval(c,0,0,17,11,'#ef6c00');ball(c,15,-8,9,'#ffb74d','#e65100');poly(c,[[22,-9],[34,-6],[22,-3]],'#ffca28');ball(c,17,-10,2,'#222','#000');poly(c,[[-8,-3],[-18,-3-w],[8,-3]],'#bf360c');poly(c,[[-15,0],[-30,-6],[-28,8]],'#bf360c');c.restore()},
  balloon(c,t,col){c.save();c.translate(Math.sin(t*1.7)*4,0);line(c,[[0,-22],[3,-10],[-2,0]],'#666',1);const g=c.createRadialGradient(-7,-50,2,0,-42,24);g.addColorStop(0,'#fff');g.addColorStop(.25,col||'#ff5a76');g.addColorStop(1,'#7a1030');oval(c,0,-43,17,21,g);poly(c,[[-4,-18],[4,-18],[0,-24]],col||'#c2185b');c.restore()},
  bomb(c,t){ball(c,0,-19,19,'#7b8494','#0b0d12');box(c,-6,-42,12,8,2,'#4b5160');line(c,[[0,-42],[6,-51],[15,-49]],'#c9a36a',3);const f=1+Math.sin(t*25)*.35;ball(c,17,-49,5*f,'#fff59d','#ff5722')},
  monster(c,t,col){const b=Math.sin(t*3)*2;oval(c,0,-28+b,26,29,col||'#7b2cbf');poly(c,[[-22,-48],[-30,-68],[-10,-54]],'#e9d8a6');poly(c,[[22,-48],[30,-68],[10,-54]],'#e9d8a6');[-9,9].forEach(x=>{ball(c,x,-37+b,7,'#fff','#ddd');ball(c,x,-36+b,3,'#d00','#300')});box(c,-13,-20+b,26,9,3,'#240c30');for(let i=0;i<5;i++)poly(c,[[-12+i*5,-20+b],[-9.5+i*5,-14+b],[-7+i*5,-20+b]],'#fff');box(c,-18,-4,12,5,2,'#3c096c');box(c,6,-4,12,5,2,'#3c096c')},
  robot(c,t){box(c,-15,-38,30,28,6,grad(c,-15,0,15,0,['#e8eef7','#8795ac']));box(c,-12,-58,24,18,6,'#b7c3d6');box(c,-9,-54,18,9,4,'#0f172a');[-4,4].forEach(x=>ball(c,x,-49.5,2.4,'#aff','#0bd'));line(c,[[0,-58],[0,-66]],'#667',2);ball(c,0,-67,3,'#f88',Math.sin(t*6)>0?'#f00':'#600');box(c,-11,-10,8,10,2,'#56637a');box(c,3,-10,8,10,2,'#56637a');line(c,[[-15,-33],[-23,-22]],'#8795ac',5);line(c,[[15,-33],[23,-22+Math.sin(t*5)*4]],'#8795ac',5);ball(c,0,-24,5,'#cfc','#2a2')},
  tiger(c,t){animal(c,t,'#f59e0b','#b45309');for(let i=0;i<4;i++)line(c,[[-13+i*8,-29],[-11+i*8,-20]],'#3b1d00',2.5)},
  dog(c,t){animal(c,t,'#c89563','#7a5232')},
  elephant(c,t){const s=Math.sin(t*5)*3;[-17,-6,8,18].forEach((x,i)=>box(c,x,-16,8,16,3,'#7d8896'));oval(c,-2,-28,27,19,'#9aa5b4');ball(c,21,-38,15,'#b6c0cd','#7d8896');oval(c,14,-38,9,13,'#8792a2');line(c,[[31,-36],[38,-23],[36,-9+s]],'#9aa5b4',7);poly(c,[[29,-29],[39,-22],[31,-24]],'#fff8e1');ball(c,26,-43,2,'#222','#000')},
  chest(c,t,col,p){const open=Math.min(1,p*1.15);if(open>.15){const g=c.createRadialGradient(0,-24,3,0,-24,40);g.addColorStop(0,'#fff3a0ee');g.addColorStop(1,'#fff3a000');c.fillStyle=g;c.fillRect(-40,-64,80,60);for(let i=0;i<7;i++)ball(c,-18+i*6,-27-hash(i)*8,4.5,'#fff8c4','#d99a00')}box(c,-26,-25,52,25,3,grad(c,0,-25,0,0,['#a86a32','#5a3318']));c.save();c.translate(-26,-25);c.rotate(-open*1.2);box(c,0,-15,52,15,7,'#8d5527');box(c,23,-15,6,15,1,'#e0b03a');c.restore();box(c,-18,-25,5,25,1,'#e0b03a');box(c,13,-25,5,25,1,'#e0b03a');box(c,-5,-22,10,11,2,'#ffd54f')},
  door(c,t,col,p){box(c,-24,-66,48,66,3,'#5b4636');box(c,-20,-62,40,62,1,'#ffe9a8');const w=40*(1-Math.min(.85,p));box(c,-20,-62,w,62,1,grad(c,-20,0,20,0,['#a0622e','#6d3f1b']));if(w>14){box(c,-16,-56,w-9,22,2,'#0002');box(c,-16,-28,w-9,22,2,'#0002');ball(c,-24+w,-31,3,'#fff3b0','#b8860b')}},
  lock(c,t,col,p){c.strokeStyle='#cfd8e3';c.lineWidth=7;c.beginPath();const up=p>=.98?12:p*5;c.arc(0,-34-up,13,Math.PI,0);c.lineTo(13,-30-(up>8?up:0));c.stroke();box(c,-20,-34,40,34,7,grad(c,-20,-34,20,0,['#ffe082','#b7791f']));ball(c,0,-20,5,'#6b4a10','#2b1c00');box(c,-2,-18,4,10,1,'#2b1c00')},
  gem(c,t){const y=Math.sin(t*3)*3;poly(c,[[-22,-36+y],[-11,-50+y],[11,-50+y],[22,-36+y],[0,-6+y]],'#27c4ff');poly(c,[[-22,-36+y],[0,-36+y],[0,-6+y]],'#0d8fd0');poly(c,[[-11,-50+y],[0,-36+y],[11,-50+y]],'#b8efff');poly(c,[[11,-50+y],[22,-36+y],[0,-36+y]],'#5fd6ff')},
  key(c,t){c.save();c.translate(0,-28+Math.sin(t*3)*3);c.strokeStyle='#f0b429';c.lineWidth=7;c.beginPath();c.arc(-15,0,10,0,TAU);c.stroke();line(c,[[-5,0],[26,0],[26,10]],'#f0b429',7);line(c,[[16,0],[16,8]],'#f0b429',6);c.restore()},
  trophy(c,t){box(c,-14,-7,28,7,2,'#6d4c1b');box(c,-4,-19,8,13,1,'#d4a017');c.strokeStyle='#e0ac1f';c.lineWidth=5;[-17,17].forEach(x=>{c.beginPath();c.arc(x,-40,8,0,TAU);c.stroke()});c.fillStyle=grad(c,-18,0,18,0,['#fff3b0','#d99a00']);c.beginPath();c.moveTo(-18,-52);c.lineTo(18,-52);c.bezierCurveTo(16,-24,6,-18,0,-18);c.bezierCurveTo(-6,-18,-16,-24,-18,-52);c.fill();ball(c,Math.sin(t*2)*8,-42,2.5,'#fff','#fff0')},
  flag(c,t){line(c,[[-8,0],[-8,-60]],'#dfe6ee',4);const w=Math.sin(t*6)*3;poly(c,[[-6,-60],[24,-55+w],[-6,-40]],'#e53935');ball(c,-8,-61,3,'#ffd54f','#b8860b')},
  planet(c){ball(c,0,-28,24,'#9be7ff','#14507a');oval(c,-7,-35,9,5,'#4caf50aa',.4);oval(c,8,-18,11,6,'#4caf50aa',-.3);c.strokeStyle='#ffe0b2cc';c.lineWidth=3;c.beginPath();c.ellipse(0,-28,36,9,-.25,0,TAU);c.stroke()},
  star(c,t){c.save();c.translate(0,-30);c.rotate(Math.sin(t*2)*.2);const pts=[];for(let i=0;i<10;i++){const r=i%2?11:26,a=i*Math.PI/5-Math.PI/2;pts.push([Math.cos(a)*r,Math.sin(a)*r])}poly(c,pts,'#ffc928');ball(c,-4,-4,7,'#fff6c9','#ffc92800');c.restore()},
  clock(c,t){ball(c,0,-28,25,'#fff','#c3ccda');c.strokeStyle='#334155';c.lineWidth=4;c.beginPath();c.arc(0,-28,25,0,TAU);c.stroke();line(c,[[0,-28],[Math.sin(t*3)*17,-28-Math.cos(t*3)*17]],'#e53935',2.5);line(c,[[0,-28],[Math.sin(t*.25)*11,-28-Math.cos(t*.25)*11]],'#1f2937',3.5);box(c,-5,-60,10,6,2,'#64748b')},
  bulb(c,t,col,p){const g=c.createRadialGradient(0,-38,4,0,-38,36);g.addColorStop(0,'rgba(255,240,150,'+(.25+p*.7)+')');g.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=g;c.fillRect(-36,-74,72,72);ball(c,0,-38,17,'#fffde7',p>.5?'#ffca28':'#b0bec5');box(c,-8,-23,16,14,3,'#78909c');line(c,[[-7,-17],[7,-17]],'#455a64',2);line(c,[[-5,-25],[-2,-36],[2,-31],[5,-38]],'#f57c00',1.5)},
  lens(c,t){c.save();c.translate(Math.sin(t*1.5)*6,0);line(c,[[7,-24],[23,-4]],'#6d4c41',8);c.fillStyle='#bfe9ff99';c.beginPath();c.arc(-4,-37,17,0,TAU);c.fill();c.strokeStyle='#b0893f';c.lineWidth=5;c.stroke();line(c,[[-14,-42],[-8,-49]],'#fff',3);c.restore()},
  book(c,t){c.save();c.translate(0,Math.sin(t*2)*2);poly(c,[[-31,-36],[0,-29],[31,-36],[31,-5],[0,1],[-31,-5]],'#8d3b2f');poly(c,[[-27,-39],[0,-32],[0,-3],[-27,-9]],'#fffaf0');poly(c,[[27,-39],[0,-32],[0,-3],[27,-9]],'#f3ead8');for(let i=0;i<4;i++){line(c,[[-22,-32+i*6],[-5,-28+i*6]],'#9ca3af',1.2);line(c,[[5,-28+i*6],[22,-32+i*6]],'#9ca3af',1.2)}c.restore()},
  globe(c,t){box(c,-14,-5,28,5,2,'#6d4c1b');line(c,[[0,-5],[0,-11]],'#8d6e34',4);ball(c,0,-34,23,'#8fd8ff','#12598c');c.save();c.beginPath();c.arc(0,-34,23,0,TAU);c.clip();for(let i=0;i<5;i++){const x=((i*19+t*11)%76)-38;oval(c,x,-46+hash(i)*24,8+hash(i+1)*5,6,'#43a047')}c.restore()},
  flask(c,t,col,p){const g=Math.max(.12,p);c.save();c.beginPath();c.moveTo(-8,-58);c.lineTo(8,-58);c.lineTo(8,-38);c.lineTo(24,0);c.lineTo(-24,0);c.lineTo(-8,-38);c.closePath();c.fillStyle='#ffffff99';c.fill();c.clip();box(c,-26,-58*g,52,58*g,0,col||'#22c55e');for(let i=0;i<5;i++)ball(c,-12+i*6,-((t*18+i*13)%(58*g+1)),2.5,'#fff','#fff4');c.restore();line(c,[[-10,-58],[10,-58]],'#64748b',4)},
  pot(c,t,col,p){poly(c,[[-17,-18],[17,-18],[12,0],[-12,0]],'#b5562b');box(c,-19,-22,38,6,2,'#d46a3a');const h=8+p*34;line(c,[[0,-22],[Math.sin(t*2)*2,-22-h]],'#2e7d32',3.5);for(let i=1;i<3;i++){const y=-22-h*i/3;oval(c,-7,y,8,3.5,'#43a047',.5);oval(c,7,y-4,8,3.5,'#43a047',-.5)}if(p>.4){const y=-22-h;for(let a=0;a<6;a++)oval(c,Math.cos(a*1.05)*8*p,y+Math.sin(a*1.05)*8*p,5*p+1,5*p+1,col||'#ec4899');ball(c,0,y,4.5,'#fff59d','#f59e0b')}},
  tree(c,t,col,p){const s=.45+p*1.1;leafy(c,0,0,s);if(p>.6)[[-9,-30],[8,-34],[2,-24]].forEach(q=>ball(c,q[0]*s,q[1]*s,3,'#ff8a80','#c62828'))},
  building(c,t,col,p){const h=16+p*46;tower(c,-20,0,40,h,t,3);poly(c,[[-22,-h],[0,-h-11],[22,-h]],'#c0392b');if(p<.95){line(c,[[27,0],[27,-66],[2,-66]],'#f59e0b',3);line(c,[[8,-66],[8,-56+Math.sin(t*2)*3]],'#555',1)}},
  palette(c,t,col,p){oval(c,0,-28,30,25,'#d7a86e',-.2);oval(c,9,-18,6,5,'#0003');COLORS.slice(0,6).forEach((k,i)=>ball(c,-19+(i%3)*14+(i>2?3:0),i<3?-40:-25,5.5,'#fff',k[2]));line(c,[[12,-8],[36,-50+Math.sin(t*5)*3]],'#6d4c41',4);oval(c,37,-52+Math.sin(t*5)*3,4,7,'#e53935',.5)},
  note(c,t){[[-16,0,'#7c3aed'],[10,1.6,'#db2777']].forEach(([x,o,k])=>{const y=Math.sin(t*5+o)*6-10;oval(c,x,y,9,7,k,-.4);line(c,[[x+8,y-2],[x+8,y-36]],k,3);line(c,[[x+8,y-36],[x+19,y-27]],k,4)})},
  drum(c,t){oval(c,0,-7,27,8,'#7f1d1d');box(c,-27,-31,54,24,0,grad(c,-27,0,27,0,['#ef4444','#7f1d1d']));oval(c,0,-31,27,8,'#fef3c7');for(let x=-22;x<26;x+=11)line(c,[[x,-26],[x+6,-9]],'#fde68a',1.5);const s=Math.sin(t*10)*8;line(c,[[-24,-56+s],[-5,-33]],'#a16207',3.5);line(c,[[24,-56-s],[5,-33]],'#a16207',3.5)},
  keyboard(c,t){box(c,-36,-34,72,32,6,'#1f2937');const k=(t*7|0)%24;for(let i=0;i<24;i++)box(c,-32+(i%8)*8.3,-30+(i/8|0)*9,6.6,7,1.5,i===k?'#facc15':'#e5e7eb')},
  laptop(c,t){box(c,-29,-48,58,38,4,'#334155');box(c,-25,-44,50,30,2,'#0b1220');for(let i=0;i<4;i++)box(c,-21+(i%2)*6,-40+i*6.5,12+hash(i+(t*2|0))*24,2.5,1,['#4ade80','#60a5fa','#facc15','#f472b6'][i]);poly(c,[[-36,-2],[-29,-10],[29,-10],[36,-2]],'#94a3b8')},
  target(c,t){line(c,[[-14,0],[0,-24],[14,0]],'#8b5a2b',4);[24,18,12,6].forEach((r,i)=>ball(c,0,-34,r,'#fff',['#e53935','#eeeeee','#e53935','#ffd600'][i]));line(c,[[2,-36],[25,-52+Math.sin(t*20)*.6]],'#5d4037',2.5)},
  coin(c,t){for(let i=0;i<3;i++){const x=(i-1)*18,y=-16-Math.abs(Math.sin(t*3+i))*18;oval(c,x,y,11*Math.abs(Math.cos(t*2+i))+2,12,'#d99a00');oval(c,x,y,8*Math.abs(Math.cos(t*2+i))+1,9,'#ffe27a')}},
  bubble(c,t){const y=Math.sin(t*3)*3;box(c,-27,-52+y,54,34,14,'#fff');poly(c,[[-10,-20+y],[-16,-6+y],[2,-19+y]],'#fff');[-12,0,12].forEach((x,i)=>ball(c,x,-35+y-Math.max(0,Math.sin(t*6-i))*4,4,'#a5b4fc','#4f46e5'))},
  food(c,t){oval(c,0,-7,32,8,'#cbd5e1');oval(c,0,-10,27,7,'#fff');c.fillStyle='#fffdf2';c.beginPath();c.ellipse(-4,-12,17,14,0,Math.PI,0);c.fill();oval(c,13,-15,10,6,'#b45309',-.4);oval(c,6,-23,6,4,'#22c55e');ball(c,-16,-14,5,'#ff8a65','#c62828');for(let i=0;i<3;i++)line(c,[[-10+i*9,-32],[-7+i*9+Math.sin(t*4+i)*3,-40],[-10+i*9,-48]],'#fff9',2)},
  maskdrama(c,t){[[-13,'#ffd54f',1],[14,'#90caf9',-1]].forEach(([x,k,m])=>{const y=-30+Math.sin(t*2+m)*3;oval(c,x,y,15,19,k);ball(c,x-5,y-5,2.5,'#333','#000');ball(c,x+5,y-5,2.5,'#333','#000');c.strokeStyle='#333';c.lineWidth=2.5;c.beginPath();if(m>0)c.arc(x,y+4,7,0,Math.PI);else c.arc(x,y+12,7,Math.PI,0);c.stroke()})}
};
/* যেখানে ছবির বস্তু দরকার (রেস, রকেট ইত্যাদি) — ক্যানভাস থেকে স্প্রাইট */
const SPR={};
function sprite(name,col,h){const key=name+col+h;if(!SPR[key]){const v=document.createElement('canvas');v.width=v.height=160;const c=v.getContext('2d');c.translate(80,142);c.scale(2,2);ART[name](c,.4,col,1);SPR[key]=v.toDataURL()}return'<img alt="" src="'+SPR[key]+'" style="height:'+(h||44)+'px;width:'+(h||44)+'px;vertical-align:bottom;pointer-events:none">'}

/* ===== প্রতিটি গেমের দৃশ্য: পরিবেশ চরিত্র লক্ষ্য ভঙ্গি ===== */
const SCENES=(
'neon:runner:trophy:run,rain:keyboard:star:hold,road:car:flag:run,forest:lens:gem:run,volcano:bomb:star:hold,sky:balloon:star:rise,night:ninja:target:run,library:student:bulb:hold,class:student:book:run,library:book:key:run,'+
'neon:keyboard:target:hold,class:book:star:run,class:robot:bulb:run,island:explorer:chest:run,stadium:target:trophy:hold,mountain:explorer:castle:run,forest:knight:flag:run,dungeon:key:door:open,dungeon:key:chest:open,island:boat:chest:run,'+
'space:rocket:planet:fly,forest:tiger:flag:run,castle:archer:monster:shoot,night:lens:lock:run,mountain:explorer:star:climb,stadium:runner:clock:run,stadium:clock:trophy:hold,night:bird:bulb:fly,volcano:runner:flag:run,terminal:keyboard:coin:hold,'+
'road:car:clock:run,mountain:explorer:flag:climb,volcano:monster:coin:hold,neon:gem:trophy:rise,volcano:knight:monster:shoot,class:student:bulb:hold,library:book:lens:hold,night:lens:bulb:run,terminal:robot:star:hold,forest:dog:flag:run,'+
'library:book:bulb:run,class:student:book:run,farm:dog:star:run,mountain:bird:trophy:fly,dungeon:lock:chest:open,sky:balloon:star:rise,garden:bird:coin:fly,forest:elephant:trophy:run,farm:food:coin:hold,night:maskdrama:star:hold,'+
'stadium:bubble:trophy:run,farm:turtle:flag:run,garden:palette:star:hold,city:robot:trophy:run,neon:balloon:gem:rise,library:book:trophy:run,class:book:bulb:run,city:car:flag:run,sky:plane:planet:fly,lab:flask:trophy:fill,'+
'desert:explorer:castle:run,mountain:explorer:flag:climb,class:student:trophy:run,garden:bird:book:fly,stadium:target:bubble:shoot,neon:palette:star:hold,garden:palette:trophy:hold,neon:drum:note:hold,neon:keyboard:note:hold,class:gem:star:rise,'+
'neon:palette:gem:hold,sky:tree:star:grow,garden:pot:bird:grow,deep:fish:gem:fly,city:building:coin:grow,volcano:knight:monster:shoot,stadium:runner:trophy:run,mountain:clock:flag:hold,stadium:trophy:star:hold,road:runner:flag:run,'+
'ocean:boat:flag:run,neon:target:coin:hold,road:car:clock:run,stadium:target:trophy:shoot,desert:car:clock:run,night:ninja:target:shoot,dungeon:lock:key:open,class:book:star:run,library:book:star:run,terminal:laptop:gem:hold,'+
'library:book:trophy:run,night:bird:lens:fly,dungeon:mouse:door:run,rain:boat:flag:run,space:rocket:planet:fly').split(',').map(s=>s.split(':'));

let stage2d=null;
const calm=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function makeScene(canvas){
  const c=canvas.getContext('2d');let id=1,raf=0,parts=[],shake=0,jy=0,vy=0,kx=0,kv=0,vs=0,lv=1,shot=1,flash='',fa=0,shown=0,won=false,t0=performance.now(),prev=t0;
  function draw(now){
    const W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;
    const dpr=Math.min(2,window.devicePixelRatio||1);if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
    const dt=Math.min(.05,(now-prev)/1000);prev=now;const g=run,frozen=calm()||(g&&g.paused),t=frozen?2:(now-t0)/1000;
    let p=0;if(g){p=g.prog!==null?g.prog:g.limit?g.t/1000/g.limit:Math.min(1,g.correct/20);canvas.dataset.p=p}else p=won?1:+canvas.dataset.p||0;
    /* স্প্রিং-ড্যাম্পার: গতি বাড়ে-কমে বাস্তব বস্তুর মতো */
    vs+=((Math.max(0,Math.min(1,p))-shown)*60-vs*11)*dt;shown+=vs*dt;
    const[env,actor,goal,mode]=SCENES[id-1],k=Math.max(.55,H/112),base=H*.93;
    c.setTransform(dpr,0,0,dpr,0,0);c.save();if(shake>0){c.translate((Math.random()-.5)*8*shake,0);shake=Math.max(0,shake-dt*3)}
    ENV[env](c,W,H,t);
    let ax=W*.2,ay=base,gx=W-46*k,gy=base;
    if(mode==='run')ax=36*k+(W-128*k)*shown;
    if(mode==='fly'){ax=36*k+(W-128*k)*shown;ay=base-H*.18-Math.sin(shown*Math.PI)*H*.18;gy=base-H*.15}
    if(mode==='climb'){ax=36*k+(W-128*k)*shown;ay=base-shown*H*.38;gy=base-H*.38}
    if(mode==='rise'){ax=W*.24;ay=base-shown*H*.4}
    if(mode==='open'||mode==='grow'||mode==='fill')ax=W*.24;
    const put=(name,x,y,s,col,v)=>{c.save();c.translate(x,y);c.scale(s,s);oval(c,0,1,24,4,'#0004');ART[name](c,t,col,v);c.restore()};
    const hue='hsl('+(id*47%360)+',75%,52%)';
    const col=actor==='car'||actor==='runner'||actor==='fish'||actor==='balloon'||actor==='pot'?hue:undefined;
    const gv=mode==='open'?shown:mode==='shoot'?0:won?1:shown;
    if(goal==='monster'){c.save();c.globalAlpha=won?Math.max(0,1-fa*0):1;put('monster',gx,won?base+30*k:gy,k*(1.05-shown*.3));c.restore()}
    else put(goal,gx,gy,k*.8,undefined,gv);
    /* লাফ (মাধ্যাকর্ষণ) ও ভুলে পিছিয়ে যাওয়া (স্প্রিং) */
    vy+=620*dt;jy=Math.min(0,jy+vy*dt);if(jy===0&&vy>0)vy=vy>90?-vy*.35:0;
    kv+=(-kx*90-kv*9)*dt;kx+=kv*dt;
    if(run&&run.combo>=5){for(let i=0;i<7;i++){const f=(t*2+i/7)%1;oval(c,ax+Math.sin(i*2.1+t*8)*13*k,ay-f*52*k,(1-f)*7*k,(1-f)*10*k,'rgba(255,'+(90+f*150|0)+',20,'+(1-f)*.75+')')}}
    put(actor,ax+kx*k,ay+jy*k,k*.95,col,shown);
    if(run&&run.frozen>0){c.fillStyle='#bae6fd55';c.fillRect(0,0,W,H);for(let i=0;i<26;i++){c.fillStyle='#fff';c.fillRect(hash(i)*W,(hash(i+4)*H+t*12)%H,3,3)}}
    if(shot<1){shot=Math.min(1,shot+dt*3);const x=ax+20*k+(gx-ax-20*k)*shot,y=base-30*k-Math.sin(shot*Math.PI)*22*k;line(c,[[x-14*k,y+2],[x,y]],'#fff3b0',3*k);ball(c,x,y,4*k,'#fff','#ff9800');if(shot===1)burst(gx,base-30*k,16)}
    if(won&&Math.random()<.5)parts.push({x:Math.random()*W,y:-4,vx:(Math.random()-.5)*30,vy:40+Math.random()*50,l:2,col:'hsl('+(Math.random()*360|0)+' 90% 60%)',q:1});
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.l-=dt;if(q.l<=0){parts.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.q)q.vy+=160*dt;c.globalAlpha=Math.min(1,q.l*1.6);c.fillStyle=q.col;if(q.q)c.fillRect(q.x,q.y,5,3);else{c.beginPath();c.arc(q.x,q.y,2.6,0,TAU);c.fill()}}
    c.globalAlpha=1;
    /* লেভেল অনুযায়ী আবহাওয়া: ৬–১০ গোধূলি, ১১–১৫ রাত, ১৬–২০ ঝড় */
    if(lv>15){c.fillStyle='#0f172a66';c.fillRect(0,0,W,H);for(let i=0;i<45;i++){const y=(hash(i)*H+t*260)%H,x=(hash(i+7)*W+t*70)%W;line(c,[[x,y],[x-3,y+9]],'#dbeafe88',1.2)}if((t%4.7)<.09){c.fillStyle='#fff8';c.fillRect(0,0,W,H)}}
    else if(lv>10){c.fillStyle='#0b103a66';c.fillRect(0,0,W,H);for(let i=0;i<6;i++){const a=.5+.5*Math.sin(t*3+i);ball(c,hash(i+20)*W+Math.sin(t+i)*9,H*.45+hash(i+31)*H*.4,2,'rgba(255,255,160,'+a+')','rgba(255,220,0,0)')}}
    else if(lv>5){c.fillStyle='#ff7a1a22';c.fillRect(0,0,W,H)}
    if(lv%5===0){const hp=Math.max(0,1-shown),bx=W*.5;if(goal!=='monster')put('monster',bx+Math.sin(t*2)*14,H*.55+Math.sin(t*3)*3,k*.5,lv===20?'#b91c1c':'#5b21b6');box(c,bx-44,5,88,8,4,'#0008');box(c,bx-42,7,84*hp,4,2,'#f43f5e')}
    c.font='800 12px system-ui,sans-serif';c.textAlign='left';box(c,6,5,62,18,9,'#0008');c.fillStyle='#fff';c.fillText('লেভেল '+bn(lv),13,18);
    if(fa>0){fa=Math.max(0,fa-dt*2.5);c.fillStyle=flash;c.globalAlpha=fa*.35;c.fillRect(0,0,W,H);c.globalAlpha=1}
    c.restore();
    canvas.ax=ax;canvas.ay=base-30*k;canvas.mode=mode;
  }
  function burst(x,y,n){for(let i=0;i<n&&parts.length<160;i++){const a=Math.random()*TAU,s=30+Math.random()*90;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:.5+Math.random()*.5,col:'hsl('+(35+Math.random()*50|0)+' 100% 62%)'})}}
  const loopDraw=now=>{draw(now);raf=requestAnimationFrame(loopDraw)};
  return{
    level(v){lv=v},
    set(i){id=i;jy=vy=kx=kv=vs=0;parts=[];shown=0;won=false;fa=0;shake=0;shot=1;canvas.dataset.p=0;canvas.setAttribute('aria-label','গেমের দৃশ্য');if(!raf)raf=requestAnimationFrame(loopDraw)},
    stop(){cancelAnimationFrame(raf);raf=0},
    good(){vy=-170;if(canvas.mode==='shoot')shot=0;else burst(canvas.ax||40,canvas.ay||40,12)},
    bad(){kv=-150;shake=1;flash='#ef4444';fa=1},
    win(ok){won=ok;if(ok){flash='#fde047';fa=1}}
  };
}

/* ---------- সাউন্ড ইফেক্ট ও ব্যাকগ্রাউন্ড মিউজিক (ব্রাউজারেই তৈরি, কোনো ফাইল লাগে না) ---------- */
const AU=(()=>{
  let cx=null,sfxBus,musBus,noiseBuf,timer=0,step=0,next=0,style=null;
  const init=()=>{
    if(!cx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{cx=new A()}catch(e){return null}
      const comp=cx.createDynamicsCompressor();comp.connect(cx.destination);
      sfxBus=cx.createGain();sfxBus.gain.value=.9;sfxBus.connect(comp);musBus=cx.createGain();musBus.gain.value=.34;musBus.connect(comp);
      noiseBuf=cx.createBuffer(1,cx.sampleRate,cx.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
    if(cx.state==='suspended')cx.resume();return cx};
  const osc=(bus,f,t,dur,type,vol,slide)=>{const o=cx.createOscillator(),g=cx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.02)};
  const noise=(bus,t,dur,vol,f,type,to)=>{const s=cx.createBufferSource(),b=cx.createBiquadFilter(),g=cx.createGain();s.buffer=noiseBuf;b.type=type||'lowpass';b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b);b.connect(g);g.connect(bus);s.start(t,Math.random()*.5,dur)};
  const FX={
    key:t=>noise(sfxBus,t,.03,.12,2600+Math.random()*900,'bandpass'),
    good:(t,c)=>{const b=523*Math.pow(2,Math.min(c||0,12)/12);[0,4,7].forEach((n,i)=>osc(sfxBus,b*Math.pow(2,n/12),t+i*.055,.16,'triangle',.22))},
    bad:t=>{osc(sfxBus,170,t,.25,'sawtooth',.18,70);noise(sfxBus,t,.15,.2,500)},
    pop:t=>{osc(sfxBus,700,t,.09,'sine',.3,180);noise(sfxBus,t,.08,.28,3200,'highpass')},
    boom:t=>{noise(sfxBus,t,.6,.5,900,'lowpass',60);osc(sfxBus,110,t,.5,'sine',.35,35)},
    shoot:t=>noise(sfxBus,t,.22,.3,500,'bandpass',3500),
    splash:t=>noise(sfxBus,t,.3,.25,2400,'lowpass',300),
    power:t=>[0,3,7,12,15].forEach((n,i)=>osc(sfxBus,440*Math.pow(2,n/12),t+i*.06,.2,'square',.1)),
    start:t=>[392,523,659].forEach((f,i)=>osc(sfxBus,f,t+i*.09,.18,'triangle',.22)),
    win:t=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>{osc(sfxBus,f,t+i*.12,.28,'triangle',.25);osc(sfxBus,f/2,t+i*.12,.28,'sine',.18)}),
    lose:t=>[392,370,349,262].forEach((f,i)=>osc(sfxBus,f,t+i*.2,.35,'triangle',.22))
  };
  /* থিম: গতি, মূল স্বর, স্কেল, কর্ড, বাদ্যের ধরন */
  const STYLES={
    happy:{bpm:112,root:60,scale:[0,2,4,7,9],prog:[0,7,9,5],lead:'triangle',drum:1},
    space:{bpm:76,root:57,scale:[0,3,5,7,10],prog:[0,-4,3,-2],lead:'sine',drum:0},
    adventure:{bpm:104,root:55,scale:[0,2,3,7,9],prog:[0,5,-2,7],lead:'square',drum:1},
    mystery:{bpm:84,root:52,scale:[0,2,3,5,8],prog:[0,1,-4,-5],lead:'triangle',drum:0},
    water:{bpm:80,root:62,scale:[0,2,4,7,11],prog:[0,5,2,7],lead:'sine',drum:0},
    battle:{bpm:132,root:50,scale:[0,3,5,6,7,10],prog:[0,-2,-4,-5],lead:'sawtooth',drum:2},
    arcade:{bpm:126,root:57,scale:[0,3,5,7,10],prog:[0,5,3,7],lead:'square',drum:2},
    study:{bpm:90,root:60,scale:[0,2,4,7,9],prog:[0,9,5,7],lead:'sine',drum:0}
  };
  const BY_ENV={road:'arcade',sky:'happy',space:'space',forest:'adventure',ocean:'water',deep:'water',mountain:'adventure',desert:'adventure',island:'water',castle:'battle',city:'arcade',stadium:'arcade',library:'study',class:'study',lab:'study',dungeon:'mystery',garden:'happy',farm:'happy',terminal:'arcade',neon:'arcade',rain:'mystery',volcano:'battle',night:'mystery'};
  const midi=n=>440*Math.pow(2,(n-69)/12);
  function play16(t,i){
    const s=style,bar=(i/16|0)%4,beat=i%16,chord=s.root+s.prog[bar];
    if(beat===0){[0,s.scale[2],7].forEach(n=>osc(musBus,midi(chord+n),t,60/s.bpm*3.8,'sine',.09))}
    if(beat%4===0)osc(musBus,midi(chord-12+(beat===8?7:0)),t,.3,'triangle',.26);
    const variation=(i/64|0)%3;
    if(beat%2===0&&hash(i*7+s.bpm+variation*91)>(s.drum?.38:.55)){const deg=Math.floor(hash(i*3+bar+variation*13+s.root)*s.scale.length);osc(musBus,midi(s.root+12+s.scale[deg]+(hash(i+variation)>.8?12:0)),t,.22,s.lead,s.lead==='sine'?.16:.065)}
    if(s.drum){if(beat%8===0)osc(musBus,120,t,.16,'sine',.5,40);if(beat%8===4)noise(musBus,t,.12,.22,1800,'highpass');if(beat%(s.drum===2?2:4)===2)noise(musBus,t,.04,.1,7000,'highpass')}
  }
  function schedule(){if(!cx||!style)return;while(next<cx.currentTime+.25){play16(next,step);next+=60/style.bpm/4;step++}}
  return{
    unlock:init,
    sfx(name,arg){if(!DB.sfx||!init())return;try{FX[name](cx.currentTime+.01,arg)}catch(e){}},
    music(env){this.stop();if(!DB.music||!init())return;style=STYLES[BY_ENV[env]||'happy'];step=0;next=cx.currentTime+.1;musBus.gain.cancelScheduledValues(cx.currentTime);musBus.gain.value=.34;timer=setInterval(schedule,60);schedule()},
    stop(){clearInterval(timer);timer=0;style=null;if(cx){musBus.gain.cancelScheduledValues(cx.currentTime);musBus.gain.value=0}},
    note(f,at,dur,type){if(!DB.sfx||!init())return;osc(sfxBus,f,cx.currentTime+(at||0),dur||.2,type||'sine',.2)},
    get playing(){return!!timer},
    get state(){return cx?cx.state:'none'}
  };
})();

/* ---------- ছোট ফিজিক্স ইঞ্জিন: মাধ্যাকর্ষণ, বায়ু-বাধা, ধাক্কা, লাফানো, ঘূর্ণন ---------- */
function makePhysics(canvas){
  const c=canvas.getContext('2d'),G=900;let bodies=[],raf=0,prev=0;
  function step(now){
    const dt=Math.min(.033,(now-prev)/1000||.016);prev=now;
    const W=canvas.clientWidth,H=canvas.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
    if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)}
    c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
    if(!(run&&run.paused)){
      for(const b of bodies){b.life-=dt;b.vy+=G*b.g*dt;b.vx*=1-b.drag*dt;b.vy*=1-b.drag*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;
        if(b.bounce){if(b.y>H-b.r&&b.vy>0){b.y=H-b.r;b.vy*=-b.bounce;b.vx*=.82;b.va*=.7}if((b.x<b.r&&b.vx<0)||(b.x>W-b.r&&b.vx>0))b.vx*=-b.bounce}}
      /* বস্তুর পারস্পরিক সংঘর্ষ */
      const solid=bodies.filter(b=>b.bounce);
      for(let i=0;i<solid.length;i++)for(let j=i+1;j<solid.length;j++){const p=solid[i],q=solid[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),m=p.r+q.r;
        if(d>0&&d<m){const nx=dx/d,ny=dy/d,o=(m-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){p.vx+=v*nx*.8;p.vy+=v*ny*.8;q.vx-=v*nx*.8;q.vy-=v*ny*.8}}}
    }
    bodies=bodies.filter(b=>b.life>0);
    for(const b of bodies){c.save();c.globalAlpha=Math.max(0,Math.min(1,b.life*2));c.translate(b.x,b.y);c.rotate(b.a);
      if(b.text){c.font='800 '+b.size+'px system-ui,"Noto Sans Bengali",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=3.5;c.strokeStyle='#0008';c.strokeText(b.text,0,0);c.fillStyle=b.col;c.fillText(b.text,0,0)}
      else{c.fillStyle=b.col;c.fillRect(-b.r,-b.r*.6,b.r*2,b.r*1.2)}
      c.restore()}
    raf=bodies.length?requestAnimationFrame(step):0;
  }
  const add=o=>{if(bodies.length>140)bodies.shift();bodies.push(Object.assign({vx:0,vy:0,g:1,drag:.5,a:0,va:0,r:5,life:1.4,bounce:0},o));if(!raf){prev=performance.now();raf=requestAnimationFrame(step)}};
  const R=(a,b)=>a+Math.random()*(b-a);
  return{
    /* শব্দের অক্ষরগুলো ছিটকে পড়ে ও লাফায় */
    letters(word,x,y){const cs=clusters(word).slice(0,6);cs.forEach((ch,i)=>add({text:ch,size:17,r:8,x:x+(i<cs.length/2?-60:60)+(i-cs.length/2)*8,y,vx:(i<cs.length/2?-1:1)*R(150,320),vy:R(-220,-40),va:R(-7,7),bounce:.55,life:R(.6,.9),col:'hsl('+((i*40+Math.random()*60)%360|0)+' 95% 65%)'}))},
    shards(x,y,n,hue){for(let i=0;i<n;i++)add({x,y,r:R(2,5),vx:R(-240,240),vy:R(-340,60),va:R(-12,12),bounce:.4,life:R(.6,1.3),col:'hsl('+((hue===undefined?Math.random()*360:hue+R(-18,18))|0)+' 90% 60%)'})},
    score(text,x,y,col){add({text,size:21,x,y,vy:-90,g:0,drag:1.2,life:1,col:col||'#fde047'})},
    confetti(){const W=canvas.clientWidth;for(let i=0;i<90;i++)add({x:R(0,W),y:R(-160,0),r:R(3,6),vx:R(-60,60),vy:R(40,160),g:.22,drag:1.1,va:R(-9,9),life:R(2,3.5),col:'hsl('+(Math.random()*360|0)+' 90% 60%)'})},
    clear(){bodies=[];cancelAnimationFrame(raf);raf=0;c.clearRect(0,0,canvas.width,canvas.height)},
    get count(){return bodies.length}
  };
}

const $=id=>document.getElementById(id);
const BN='০১২৩৪৫৬৭৮৯';
const bn=n=>String(n).replace(/\d/g,d=>BN[d]);
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Unicode-সচেতন তুলনা: NFC, অদৃশ্য জোড়ক বাদ, বাংলা ও ইংরেজি অঙ্ক সমান */
const norm=s=>String(s).normalize('NFC').replace(/[\u200B-\u200D\u2060\uFEFF]/g,'').replace(/[০-৯]/g,d=>BN.indexOf(d)).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/^ /,'');
const cps=s=>Array.from(s);
/* দৃশ্যমান অক্ষর (যুক্তাক্ষর ও কার একসাথে) */
const clusters=s=>{const out=[];for(const c of cps(String(s).normalize('NFC'))){const p=out[out.length-1];if(p&&(/\p{M}|[\u200C\u200D]/u.test(c)||/[\u09CD\u200D]$/.test(p)))out[out.length-1]+=c;else out.push(c)}return out};
const matches=(typed,target)=>{const t=cps(typed),r=cps(target);return t.filter((c,i)=>c===r[i]).length};
const KEY='mjArena95';
const blank=()=>({lv:{},stars:{},seen:[],sfx:true,music:true,played:0,total:0,bestWpm:0,accSum:0,accN:0,g:{},fav:[],recent:[],ach:[],days:{},week:{},theme:'light',lang:'bn'});
let DB=blank();try{DB=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}};
const CATS=['বেসিক টাইপিং','অ্যাডভেঞ্চার ও মিশন','স্পিড ও রিফ্লেক্স','পাজল ও ব্রেইন','মজা ও বিনোদন','শিক্ষামূলক','ভিজ্যুয়াল ও ক্রিয়েটিভ','প্রতিযোগিতা ও স্পেশাল'];
const CATEND=[15,25,35,45,55,65,75,95];
const GAMES=[];
/* o: time=[সহজ,মাঝারি,কঠিন] সেকেন্ড (0 = সময়সীমা নেই), lang='en'|'bn' */
function G(icon,name,desc,how,o,run){const id=GAMES.length+1;GAMES.push({id,icon,name,desc,how,run,time:o.time||0,lang:o.lang||'',cat:CATEND.findIndex(e=>id<=e),h:(id*47)%360})}

let run=null,last=0,loop=null,opener=null,level=1,scene=null,fx=null;
/* লেভেল ১–২০: ১–৬ সহজ, ৭–১৪ মাঝারি, ১৫–২০ কঠিন; সংখ্যাগুলো ধাপে ধাপে বদলায় */
const MAXLV=20,tier=lv=>lv<=6?0:lv<=14?1:2;
const scale=(lv,a,b,c)=>{if(typeof a!=='number')return[a,b,c][tier(lv)];const f=(lv-1)/(MAXLV-1),v=f<=.5?a+(b-a)*f*2:b+(c-b)*(f-.5)*2;return Number.isInteger(a)&&Number.isInteger(b)&&Number.isInteger(c)?Math.round(v):v};
const needAcc=lv=>70+lv,needWords=(lv,sec)=>Math.max(1,Math.round(sec/60*(3+lv*.45)));
const hid=v=>{const s=typeof v==='string'?v:JSON.stringify(v);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
let seen=null,saveT=0;
function deck(list){let prev;return()=>{
  if(!seen)seen=new Set(DB.seen);
  let free=list.filter(x=>!seen.has(hid(x)));
  if(!free.length){list.forEach(x=>seen.delete(hid(x)));free=list.length>1?list.filter(x=>x!==prev):list.slice()}
  prev=pick(free);seen.add(hid(prev));
  if(!saveT)saveT=setTimeout(()=>{saveT=0;DB.seen=[...seen].slice(-6000);seen=new Set(DB.seen);save()},800);
  return prev}}
class Run{
  constructor(def){
    Object.assign(this,{def,lang:def.lang||DB.lang,lv:level,d:tier(level),t:0,typeMs:0,score:0,correct:0,wrong:0,total:0,good:0,combo:0,best:0,paused:false,over:false,cur:null,timers:[],frames:[],prog:null});
    this.limit=def.time?scale(level,...def.time):0;this.st=$('maStage');this.inp=$('maInput');
    this.wordDeck=deck(levelPool(this.lang,this.lv));
    this.baseLimit=this.limit;this.frozen=0;this.dbl=0;this.shield=0;this.powers=[];
  }
  get en(){return this.lang==='en'}
  L(b,e){return this.en?e:b}
  num(n){return this.en?String(n):bn(n)}
  word(){return this.wordDeck()}
  sent(){return this._s||(this._s=deck(SENT[this.lang]))}
  by(easy,mid,hard){return scale(this.lv,easy,mid,hard)}
  html(h){this.st.innerHTML=h}
  q(s){return this.st.querySelector(s)}
  say(text,kind){const m=$('maMsg');m.textContent=text||'';m.className='ma-msg '+(kind||'')}
  add(n){if(n>0&&this.t<this.dbl)n*=2;if(n>0&&this.lv%5===0)n*=1.5;const was=this.score;if(fx&&n>0&&Math.round(n))popScore(Math.round(n));this.score=Math.max(0,this.score+Math.round(n))}
  progress(v){this.prog=Math.max(0,Math.min(1,v))}
  after(sec,fn){const t={at:this.t+sec*1000,fn};this.timers.push(t);return t}
  cancel(t){this.timers=this.timers.filter(x=>x!==t)}
  frame(fn){this.frames.push(fn)}
  /* প্রশ্ন সেট করা */
  ask(o){
    const a=[].concat(o.a).flatMap(x=>String(x).split(o.raw?'\u0000':'|'));
    this.cur=Object.assign({},o,{a});this.inp.value='';this.paint();
  }
  /* বড় করে লক্ষ্য দেখানো, টাইপের সঙ্গে রং বদলায় */
  show(word,sub,cls){
    this.html((sub?'<div class="ma-sub">'+sub+'</div>':'')+'<div class="'+(cls||'ma-word')+'" data-t="'+esc(word)+'">'+esc(word)+'</div>');
  }
  prompt(word,o,sub,cls){this.show(word,sub,cls);this.ask(Object.assign({a:word,raw:1},o))}
  paint(){
    const typed=cps(norm(this.inp.value));
    this.st.querySelectorAll('[data-t]').forEach(el=>{
      let i=0,h='';
      for(const c of clusters(el.dataset.t)){
        const n=cps(norm(c)||' ').length,got=typed.slice(i,i+n),want=cps(norm(c)||' ');
        const full=got.length===n,bad=got.some((x,k)=>x!==want[k]);
        h+=full&&!bad?'<span class="ma-ok">'+esc(c)+'</span>':full&&bad?'<span class="ma-no">'+esc(c)+'</span>':esc(c);i+=n;
      }
      el.innerHTML=h;
    });
  }
  same(t,a){const x=norm(a).trim();return this.cur.ci?t.toLowerCase()===x.toLowerCase():t===x}
  nearest(t){return this.cur.a.reduce((b,a)=>matches(t,norm(a))>matches(t,norm(b))?a:b,this.cur.a[0]||'')}
  record(t,target){this.total+=cps(t).length;this.good+=matches(this.cur&&this.cur.ci?t.toLowerCase():t,this.cur&&this.cur.ci?norm(target).toLowerCase():norm(target))}
  input(){
    const c=this.cur;if(!c||this.paused||this.over)return;
    const v=norm(this.inp.value),t=v.trim();this.paint();
    if(c.key)c.key(t);
    if(this.cur!==c||!t)return;
    const spaced=c.a.some(a=>a.includes(' '))||c.spaces;
    if(!c.free&&!c.enter&&c.a.some(a=>this.same(t,a)))return this.submit();
    if(v.endsWith(' ')&&!spaced)return this.submit();
    /* কড়া মোড: ইংরেজিতে প্রথম ভুল অক্ষরেই; বাংলায় ফোনেটিক কিবোর্ডের জন্য শব্দ শেষে */
    if(c.strict&&this.en&&!c.a.some(a=>norm(a).startsWith(v)))return this.submit();
  }
  submit(){
    const c=this.cur;if(!c||this.paused||this.over)return;
    const t=norm(this.inp.value).trim();if(!t)return;
    const hit=c.free?(c.free(t)?t:undefined):c.a.find(a=>this.same(t,a));
    this.inp.value='';
    if(hit!==undefined){
      this.record(t,hit);this.correct++;this.combo++;this.best=Math.max(this.best,this.combo);
      if(scene)scene.good();celebrate(this,hit);
      if(this.combo%5===0&&this.powers.length<3){this.powers.push(pick(Object.keys(POWER)));AU.sfx('power');showPowers(this)}
      this.say(pick(this.L(['দারুণ!','সঠিক!','চমৎকার!'],['Great!','Correct!','Nice!'])),'good');
      if(c.ok)c.ok(hit,t);else this.add(10);
    }else{
      if(this.shield){this.shield=0;this.inp.value='';this.say('🛡️ ঢাল আপনাকে বাঁচাল!','good');showPowers(this);this.paint();return}
      this.record(t,c.free?'':this.nearest(t));AU.sfx('bad');if(fx)fx.shards(stageW()/2,60,9,0);this.wrong++;this.combo=0;
      this.say(this.L('মিলল না','Not a match'),'bad');if(scene)scene.bad();
      if(c.bad)c.bad(t);
    }
    this.paint();this.hud();
  }
  get acc(){return this.total?Math.round(this.good/this.total*100):100}
  get wpm(){return this.good?Math.round(this.good/5/(Math.max(2000,this.typeMs)/60000)):0}
  advance(dt){
    if(this.paused||this.over)return;
    if(this.frozen>0){this.frozen-=dt;if(this.cur)this.typeMs+=dt;this.hud();return}
    this.t+=dt;if(this.cur)this.typeMs+=dt;
    for(const tm of this.timers.slice()){if(this.over)return;if(this.t>=tm.at&&this.timers.includes(tm)){this.cancel(tm);tm.fn()}}
    for(const f of this.frames){if(this.over)return;f(dt/1000)}
    if(this.limit&&this.t>=this.limit*1000&&!this.over){this.timeUp?this.timeUp():this.end(true,'সময় শেষ!')}
    this.hud();
  }
  hud(){
    const sec=this.limit?Math.max(0,Math.ceil(this.limit-this.t/1000)):Math.floor(this.t/1000);
    const v=[bn(sec),bn(this.score),bn(this.correct),bn(this.wrong),bn(this.total?this.acc:100)+'%',bn(this.wpm)];
    document.querySelectorAll('#maHud b').forEach((b,i)=>{if(b.textContent!==v[i])b.textContent=v[i]});
    const p=this.prog!==null?this.prog:this.limit?this.t/1000/this.limit:0;
    $('maProg').style.width=Math.min(100,p*100)+'%';
  }
  end(win,msg){
    if(this.over)return;
    const t=norm(this.inp.value).trim();
    if(this.cur&&t&&!this.cur.free){this.total+=cps(t).length;this.good+=matches(t,norm(this.nearest(t)))}
    this.over=true;this.cur=null;this.hud();finish(this,win,msg);
  }
}
/* ---------- সাধারণ রাউন্ড ছাঁচ ---------- */
const meter=(id,color)=>'<div class="ma-meter"><i id="'+id+'" style="width:100%;background:'+color+'"></i></div>';
const setW=(g,id,p)=>{const e=g.q('#'+id);if(e)e.style.width=Math.max(0,Math.min(100,p*100))+'%'};
const hearts=n=>'❤️'.repeat(Math.max(0,n))||'💔';
/* ভেতরের নির্দিষ্ট অংশে লক্ষ্য বসানো */
function target(g,word,o,sel){const el=g.q(sel||'#maT');el.dataset.t=word;el.textContent=word;g.ask(Object.assign({a:word,raw:1},o))}
/* উড়ন্ত/পড়ন্ত বস্তুর খেলা */
function field(g,o){
  let items=[],since=99,clock=0;g.html((o.top||'')+'<div class="ma-field" id="maF"></div>');
  const f=g.q('#maF');
  const api={items,
    remove(it,popped){if(popped&&fx){const a=it.el.getBoundingClientRect(),b=$('maFx').getBoundingClientRect();fx.shards(a.left-b.left+a.width/2,a.top-b.top+a.height/2,14);fx.letters(it.w,a.left-b.left+a.width/2,a.top-b.top+a.height/2)}it.el.remove();items.splice(items.indexOf(it),1)},
    clear(){while(items.length)api.remove(items[0])},
    spawn(){let w,n=0;do w=g.word();while(items.some(i=>i.w===w)&&n++<9);
      const it={w,x:12+rnd(76),y:0,age:0,el:document.createElement('div')};it.el.className='ma-fly ma-pop';it.el.textContent=w;
      it.el.style.setProperty('--b',rnd(360));o.born(it,api);items.push(it);f.appendChild(it.el);api.place(it);sync()},
    place(it){it.el.style.left=it.x+'%';it.el.style.top=it.y+'%'}};
  const sync=()=>g.ask({a:items.filter(i=>!i.trap).map(i=>i.w),raw:1,
    ok:w=>{const it=items.find(i=>norm(i.w).trim()===norm(w).trim());if(it){o.hit(it,api);if(items.includes(it))api.remove(it,true)}resync()},
    bad:t=>{if(o.bad)o.bad(t,api);resync()}});
  const resync=()=>{const typed=g.inp.value;sync();g.inp.value=typed};
  api.resync=resync;
  g.frame(dt=>{
    since+=dt;if(since>=o.every()||!items.length){since=0;api.spawn()}
    let changed=false;clock+=dt;const wind=Math.sin(clock*.6)*1.6+Math.sin(clock*1.7)*.7;
    /* শব্দ যেন একটার ওপর আরেকটা না পড়ে */
    const axis=g.def.id===23?'y':'x';
    for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(Math.abs(a.x-b.x)<22&&Math.abs(a.y-b.y)<11){const push=(a[axis]<b[axis]?-1:1)*dt*9;for(const[it,d]of[[a,push],[b,-push]]){if(axis==='y')it.y=Math.max(8,Math.min(90,it.y+d));else{it.x=Math.max(10,Math.min(86,it.x+d));if(it.base!==undefined)it.base=Math.max(10,Math.min(86,it.base+d))}}}}
    for(const it of items.slice()){it.age+=dt;o.move(it,dt,api,wind);api.place(it);if(o.gone(it)){api.remove(it);changed=true;if(o.lost)o.lost(it,api);if(g.over)return}}
    if(changed){const keep=g.inp.value;sync();g.inp.value=keep}
  });
  sync();return api;
}
/* প্রশ্নোত্তর: card() প্রশ্ন আঁকে */
function quiz(g,list,o){
  const qs=deck(list);let n=0;const total=o.total||Math.min(list.length,g.by(6,8,10));g.timeUp=()=>g.end(false,'সময় শেষ!');let right=0;
  const next=()=>{
    if(n>=total){const need=Math.ceil(total*g.by(.5,.65,.8));return g.end(right>=need,right>=need?o.done:'পাস করতে '+bn(need)+'টি সঠিক উত্তর লাগবে')}
    const item=qs(),q=g.en?item[2]:item[0],a=g.en?item[3]:item[1];n++;g.progress((n-1)/total);
    o.card(q,a,n,total);
    g.ask({a,ci:true,enter:o.enter,spaces:true,
      ok:hit=>{right++;o.ok(hit,a,n);next()},
      bad:()=>{if(o.bad)o.bad(a,n);else g.say(g.L('সঠিক উত্তর: ','Answer: ')+a.split('|')[0],'bad');next()}});
  };next();
}

/* ---------- বড় শব্দভান্ডার ---------- */
const MORE={
bn:S('অগ্রগতি অঙ্ক অঙ্কন অতিথি অধিকার অধ্যায় অনুভব অনুমতি অনুরোধ অনুষ্ঠান অন্তর অপেক্ষা অভিনয় অভিযান অভ্যাস অরণ্য অর্জন অলংকার অসীম আইন আখ আগুন আঙুল আঙিনা আচার আতা আদর আদা আনারস আপন আবহাওয়া আবিষ্কার আমড়া আয়োজন আরাম আলমারি আলপনা আশা আশ্রয় আসন আসর আহার ইচ্ছা ইট ইতিহাস ইলিশ ঈগল উঁচু উট উত্তর উৎসব উদার উদ্যান উপকার উপহার উপায় উপন্যাস ঋতু একতা ঐক্য ওজন ওষুধ কচু কচুরিপানা কঠিন কড়াই কথা কদম কপাল কবি কবিতা কমল কম্বল করলা কর্ম কলস কলেজ কল্পনা কষ্ট কাঁচি কাঁঠাল কাঁথা কাঠ কাঠুরে কামার কামরাঙা কারখানা কাশফুল কাহিনী কিনারা কিরণ কিশোর কুঁড়ি কুঁড়েঘর কুমার কুমড়া কুয়াশা কুল কুয়া কূল কৃষি কেন্দ্র কেল্লা কোকিল কোদাল কোমল কৌতূহল ক্ষমা ক্ষেত খই খবর খরা খাঁচা খাতা খাদ্য খাবার খামার খাল খুশি খেজুর খেয়া খেলনা খোকা খোঁজ গগন গঙ্গা গণিত গতি গন্ধ গম গর্ব গল্প গহনা গাঁদা গাজর গাড়ি গামছা গায়ক গিরি গুড় গুণ গুহা গৃহ গোলা গোলাপ গোয়াল গৌরব গ্রন্থ গ্রীষ্ম ঘটনা ঘণ্টা ঘনিষ্ঠ ঘরণী ঘাট ঘাম ঘি ঘুড়ি ঘুঘু ঘুম ঘূর্ণি চকচকে চটপটি চড়ুই চন্দন চপল চমক চরকা চরিত্র চর্চা চশমা চাকা চাকরি চাবি চামচ চারা চাল চাষি চিঠি চিড়া চিত্র চিন্তা চিনি চিরুনি চুড়ি চুলা চেতনা চেষ্টা চৈত্র চৌকাঠ ছড়া ছন্দ ছবি ছাগলছানা ছাত্র ছাত্রী ছায়া ছুটি ছুতার ছেলেবেলা ছোলা জগৎ জনতা জন্ম জবা জমি জয় জলপাই জাতি জাদুঘর জাল জাহাজ জিজ্ঞাসা জিরা জীবন জেলে জোনাকি জোয়ার জ্যোৎস্না ঝরনা ঝাউ ঝাড়ু ঝিঙে ঝিনুক ঝিল ঝুড়ি টগর টমেটো টিনের টিয়া টুপি টেবিল ঠিকানা ডাক ডাব ডালপালা ডালিম ডিঙি ডুমুর ঢাক ঢেউ ঢোল তবলা তরকারি তরঙ্গ তরণী তরুণ তর্ক তাঁত তাঁতি তারুণ্য তালপাতা তিতাস তিল তীর তুলসী তুলা তৃণ তেঁতুল তেল তৈরি তোতা ত্যাগ থালা থলে দই দক্ষিণ দড়ি দপ্তর দয়া দরবার দর্পণ দর্শক দল দাদা দাদি দান দালান দিগন্ত দিঘি দিনরাত দীপ দুপুর দুয়ার দূর দৃশ্য দৃষ্টি দেয়াল দেশ দোকান দোয়াত দোলনা ধন ধনিয়া ধনুক ধরণী ধর্ম ধান ধারা ধৈর্য ধোঁয়া ধ্বনি নকশা নগর নতুন ননী নবান্ন নরম নাগরদোলা নাটক নাতি নানা নানি নারিকেল নালা নিঝুম নিয়ম নির্মল নিশান নীড় নীতি নূপুর নেতা নোঙর ন্যায় পতাকা পথিক পদক পদ্ম পনির পরিচয় পরিশ্রম পরীক্ষা পলাশ পল্লি পশম পশ্চিম পাখা পাখি পাটি পাঠ পাঠশালা পাতিল পাথর পান্তা পাপড়ি পায়রা পালক পালকি পিঁপড়া পিয়ারা পিঠা পিতল পুকুর পুঁথি পুতুল পুরস্কার পূর্ণিমা পূর্ব পৃথিবী পেঁপে পেয়ারা পেশা পোশাক প্রকৃতি প্রজা প্রতিজ্ঞা প্রতিভা প্রদীপ প্রবাদ প্রভাত প্রান্তর প্রার্থনা প্রিয় প্রেরণা ফড়িং ফলন ফসল ফাগুন ফানুস ফিতা ফিঙে ফুটবল ফুলদানি ফেরি বক বকুল বটগাছ বড়শি বন্দর বন্যা বরই বরফ বরষা বর্ণ বর্ণমালা বলদ বসন্ত বস্তু বাঁধ বাঁশ বাঁশি বাক্য বাগধারা বাঙালি বাছুর বাটি বাণিজ্য বাতি বাদল বাদাম বাবুই বালতি বালুচর বাস্তব বাহন বিচার বিছানা বিজয় বিদ্যা বিধান বিনয় বিমান বিলাস বিশ্ব বিশ্রাম বিষয় বিস্ময় বীজ বীর বুলবুলি বৃক্ষ বৃদ্ধ বৃষ্টি বেগুন বেত বেতার বেদনা বেলি বেলুন বৈশাখ বৈঠা বোতল বোতাম ব্যবসা ব্যবহার ব্যাগ ভক্তি ভদ্র ভবন ভবঘুরে ভরসা ভাই ভাটিয়ালি ভান্ডার ভাবনা ভালোবাসা ভিত্তি ভুট্টা ভূমি ভোজ ভোর ভ্রমণ ভ্রমর মই মগজ মঙ্গল মঞ্চ মটর মণি মদিনা মধু মন মনন ময়দান ময়না মরিচ মরুভূমি মর্যাদা মশলা মশারি মহল মহান মহিমা মাঘ মাঝি মাটি মাতা মাদুর মাধুরী মানচিত্র মানবতা মামা মালা মালী মাস মিছিল মিতালি মিনার মিষ্টি মুকুট মুকুল মুক্তা মুগ্ধ মুড়ি মুদি মুলা মূল্য মৃদু মেলা মেহেদি মৈত্রী মোম মোমবাতি মোহনা মৌচাক মৌমাছি মৌসুম যত্ন যন্ত্র যব যাত্রা যুক্তি যুগ যুবক রং রংধনু রক্ত রচনা রজনীগন্ধা রথ রবি রশি রসগোল্লা রসায়ন রাখাল রাজহাঁস রানি রাশি রিকশা রুচি রুমাল রূপকথা রৌদ্র লজ্জা লতা লবঙ্গ লবণ লাউ লাঙল লাটিম লাঠি লালন লিচু লিপি লুঙ্গি লেখক লেখা লেবু লোকগীতি লোহা শক্তি শঙ্খ শরৎ শরবত শরীর শস্য শাক শাখা শান্তি শাপলা শালিক শাসন শিউলি শিকড় শিখর শিমুল শিল্প শিল্পী শিশির শিশু শীতল শুভ্র শৈশব শোভা শ্রম শ্রাবণ সংকল্প সংগ্রাম সংবাদ সংসার সকল সজনে সঞ্চয় সততা সত্য সন্ধান সন্ধ্যা সফল সবুজ সভা সময় সমাজ সমান সমুদ্র সম্পদ সম্মান সরল সরিষা সরোবর সহজ সাঁকো সাঁতার সাইকেল সাধনা সাফল্য সাম্য সারস সার্থক সাহায্য সাহিত্য সিঁড়ি সিন্দুক সীমানা সুখ সুতা সুন্দর সুপারি সুবাস সুর সুরমা সূচনা সূর্যমুখী সেবা সৈকত সৈনিক সোনা সোনালি সৌরভ স্তম্ভ স্থান স্নেহ স্মরণ স্মৃতি স্রোত স্বচ্ছ স্বদেশ স্বভাব স্বর্ণ স্বাদ হলুদ হাওর হাঁড়ি হাট হাতপাখা হাতুড়ি হাসনাহেনা হাসি হিজল হিম হিসাব হৃদয় হেমন্ত অঙ্গীকার অনুপ্রেরণা অনুসন্ধান অভিনন্দন অর্থনৈতিক আত্মনির্ভর আত্মত্যাগ আন্তরিকতা উত্তরাধিকার উদ্ভাবন উপলব্ধি কর্তব্যপরায়ণ কারিগরি কৃতিত্ব গণতন্ত্র গ্রন্থাগার চিত্রকলা জলবায়ু জাতীয়তা জীববৈচিত্র্য তথ্যপ্রযুক্তি তত্ত্বাবধান দূরদর্শিতা দৃষ্টিভঙ্গি ধারাবাহিক নিরপেক্ষতা ন্যায়পরায়ণ পরিচ্ছন্নতা পরিবহন পর্যটন পারস্পরিক পুনর্গঠন প্রজ্ঞাপন প্রতিনিধিত্ব প্রত্যাশা প্রাকৃতিক বাস্তবায়ন বিকেন্দ্রীকরণ বিশ্লেষণ বৈজ্ঞানিক ভ্রাতৃত্ববোধ মহাকাশযান মাতৃভাষা মূল্যবোধ রক্ষণাবেক্ষণ শিল্পায়ন সংবিধান সচেতনতা সমন্বয় সহমর্মিতা সার্বভৌমত্ব স্থাপত্য স্বাবলম্বী স্বেচ্ছাসেবক'),
en:S('ant ape arc ash ask bag bay bee bow bud bun cab cap cot cow cub cue dam dew dim dot dry ear eel elf elm era fan fig fin fir fix fog fur gap gas gem gig gum gut hay hen hip hop hub hue hug hut icy ink inn ivy jar jaw jet job jog joy jug kit lab lad lap law lid lip log lot low mad mat mix mob mop mud mug nap net nod nut oak oar odd oil orb ore owe pad pal pan paw pea peg pet pie pin pit pod pot pub pun rag ram rap raw ray rib rid rim rip rod rot row rub rug rum rut sad sap saw sea set sew shy sip sir ski sob sod son sow soy spy sum tab tag tan tap tar tax tin tip toe ton top tow tub tug urn use vat vet vow wag war wax way wed wet wig win wit woe wok yak yam yap yaw yes yet yew zig zip able acid aged also area army away baby back bake ball band bank barn base bath bead beam bean bear beat bell belt bend best bike bill bird bite blue boat body boil bold bolt bone born boss both bowl bulk bull burn bush busy cafe cage cake calm camp card care cart case cash cave cell chat chef chin chip city clap clay clip club coal coat code coin cold comb cook cool cope copy cord core cork corn cost crab crew crop crow cube curl cute dark data dawn deal dear deck deep deer desk dial dice diet dish dive dock doll dome done dose dove down draw drew drip drop drum duck dull dune dusk dust duty each earn ease east easy echo edge else even ever evil exam exit face fact fade fail fair fall fame farm fast fate fear feed feel feet fell felt file fill film find fine fire firm five flag flat flew flip flow foam fold folk food foot ford fork form fort four free frog fuel full fund gain game gate gave gear gift girl give glad glow glue goal goat gold golf gone good gown grab gray grew grey grid grim grin grip grow gulf hail hair half hall halt hang hard harm harp hate have hawk head heal heap hear heat heel held helm help herb herd here hero hide high hike hill hint hire hold hole home hood hook hope horn hose host hour huge hull hunt hurt idea idle inch iron item jade jail jazz join joke jump june jury just keen keep kept kick kind king kiss knee knew knit knob knot know lace lack lady lake lamb land lane lark last late lava lawn lead leaf lean leap left lend lens less life lift like lily limb lime line link lion list live load loaf loan lock loft long look loom loop lord lose loss lost loud love luck lump lung made maid mail main make male mall malt many maple mare mark mask mass mast mate math meal mean meat meet melt memo mend menu mere mesh mild mile mill mind mine mint miss mist moat mode mold mole mood more moss most moth move much mule must myth nail name navy near neat neck need news next nice nine node noon norm nose note noun oath obey oval oven over pace pack page paid pail pain pair pale palm pant park part pass past path pave peak pear peel peer pick pier pile pill pine pink pint pipe plan play plea plot plow plug plum plus poem poet pole poll pond pony pool poor pope pork port pose post pour pray prey prop pull pulp pump pure push quit quiz race rack raft rage raid rail rake ramp rank rare rash rate read real reap rear reed reef reel rein rely rent rest rice rich ride ring riot ripe rise risk road roam roar robe rock rode role roll roof room root rope rose rosy rude ruin rule rush rust sack safe saga sage said sail sake sale salt same sand sane sang save scan scar seal seam seat seed seek seem seen self sell send sent shed shin shoe shop shot show shut sick side sift sigh sign silk sing sink site size skin skip slab slam slap sled slid slim slip slot slow slug snap snow soak soap soar sock soda sofa soft soil sold sole solo some song soon sore sort soul soup sour spin spot spur stab stag stay stem step stew stir stop stub stud suit sung sunk sure surf swan swap sway swim tail take tale talk tall tame tank tape task taxi team tear tell tend tent term test text than that thaw them then thin this thus tick tide tidy tied tier tile till tilt time tiny tire toad toil told toll tomb tone took tool tops torn toss tour town trap tray trek trim trio trip true tube tuck tuna tune turf turn twig twin type ugly undo unit upon urge used user vain vale vase vast veil vein verb very vest veto view vine void volt vote wade wage wail wait wake walk wall wand want ward warm warn warp wart wash wasp wave wavy weak wear weed week weep well went were west what when whim whip whom wick wide wife wild will wilt wind wine wing wink wipe wire wise wish with wolf wood wool word wore work worm worn wrap wren yard yarn yawn year yell yoga yoke your zeal zero zinc zone zoom abroad accept access across action active actual advice affect afford afraid agency agenda almost alpine always amount animal annual answer anyway appeal appear around arrive artist aspect assist assume attack attend author autumn avenue backup bamboo banner barely barrel basket beacon beauty became become before behind belief belong beside better beyond bishop bitter blanket blossom border borrow bottle bottom bounce branch breath breeze brick brief bright broken bronze bubble bucket budget buffalo bundle burden bureau button cabin cactus camera campus cancel candid canvas carbon career carpet carrot casual cattle caught cause cement center cereal chance change chapel charge cheese cherry choice choose chrome circle circus citizen client climate closet clover coffee collar colony column combine comfort common copper coral corner costume cotton county couple courage course cousin cradle crayon create credit crisis critic cruise crystal custom cycle damage dancer danger debate decade decent decide defend define degree delight deliver demand depend deploy deputy desert design desire detail detect device devote dialog differ digest dinner direct divide domain donate double dragon drawer driven during eagle early earth easily editor effort either eleven emerge empire employ enable endure energy engine enjoy enough ensure entire entry equal escape estate evolve exceed except excite excuse expand expect expert export expose extend fabric factor fairly falcon fallen family famous farmer fasten father faucet feather fellow female fender fierce figure filter finger finish fiscal fisher flavor flight floral flower fluent flying follow forest forget formal format fossil foster fourth freeze friend frozen fruit future gadget galaxy gallop garage garlic gather gaze gentle genuine ginger giraffe glacier glance global gloves golden gospel govern grain gravel ground growth guard guess guide guilty guitar habit hammer handle happen harbor hardly harvest hazard health heaven height helmet hidden holder hollow honest honey horizon hostel humble hunger hunter hurdle island jacket jaguar jersey jewel jigsaw jockey journal journey jungle junior kennel kernel kettle kidney kindle kitten knight ladder lagoon lantern laptop lately launch laundry lawyer leader league leather legacy legend lemon length lesson letter level liberty library license lighten likely limit linear liquid listen little lively lizard locate locket lonely lumber luxury machine magnet maiden mainly manage mango mantle manual marble margin marine market master matter meadow medium melody member memory mental mentor mercy merely merit method middle mighty mingle minute mirror mitten mobile modern modest moment monkey month mosaic mother motion motive mountain muffin murmur muscle museum mutual myself mystery napkin narrow nation native nature nearby nearly neatly needle nephew nickel nimble noble noodle normal notice notion novel number nurture object obtain occupy ocean office offset olive onion online oppose option orange orchard orchid origin orphan outfit output oxygen oyster paddle palace pantry papaya parade parcel pardon parent parrot partly pastry patent patrol patron pattern pause pebble pencil penguin people pepper period permit person phrase picnic pigeon pillow pilot pirate pistol planet plaster plastic plate player please pledge plenty pliers pocket poetry police policy polish polite pollen ponder poster potato pottery powder praise prayer prefer pretty prince prison profit prompt proper proud proven public puddle pulley pumpkin puppet purple pursue puzzle quaint quartz quench quest quiet quilt quiver rabbit raccoon racket radar radish raffle random ranger rapid rather rattle reason recall recent recipe record reduce reform refuse region regret reject relate relief remain remark remedy remind remote remove render renew repair repeat replay report rescue resist resort result retain retire return reveal review revise reward rhythm ribbon riddle ripple ritual river roast rocket rotate rubber rudder rugged ruler runway rustic saddle safari safety salad salmon sample sandal satisfy saucer savage scarce school science scissors scooter screen script sculpt search season second secret sector secure seldom select senior sensor sentry series sermon server settle shadow shelter shield shiver shovel shower shrimp shrink signal silent silver simple simply sincere singer sister sketch sleeve slender slogan smooth sneeze soccer social socket soften solemn solid solve sonnet sorrow source spare spark speech sphere spider spirit splash sponge spread spring sprout square squash stable stadium stamp staple starch stare statue status steady stereo sticky stitch stomach strain strand stream street stress strike string stripe stroke strong studio study sturdy submit subtle suburb sudden suffer sugar suggest summer summit sunset supply support surface survey suspect sustain swallow swamp switch symbol system tackle tailor talent tangle target tariff tassel tattoo teapot temple tenant tender tennis terrace thank theater theory thirst thorn thread threat thrill throat throne thrust thunder ticket timber timid tinker tissue toast toddler toilet tomato tongue tonight topple torch tortoise toward towel tower trace track trade traffic tragic trail train trait travel treat trend tribe trick trophy trouble trumpet trust tunnel turkey turtle twelve twenty twinkle twist typical umpire unable uncle under unfold unique unite unless unlock untie until update uphold upper upset urban urgent useful usher utmost vacant vacuum valley value vanish vapor variety various vault velvet vendor venture verbal verify verse vessel victim video village vintage violet violin virtue visible vision visit visual vital vivid vocal voice volume voyage waffle wagon waist walnut walrus wander wardrobe warmth warrior wealth weapon weather weave wedding weekend weight welcome welfare whale wheat wheel whether whisker whisper whistle wicker widely widow width willow window winner winter wisdom within witness wizard wonder wooden woolen worker worship worthy wreath wrench wrestle wrinkle writer yearly yellow yogurt yonder youth zealous zenith zipper zodiac achievement acknowledge acquaintance admiration agriculture ambassador appreciate architecture arrangement atmosphere astronomy attendance background basketball beginning beneficial biography birthplace brilliant broadcast butterfly calculator capability celebration certificate champion character chemistry chocolate cinnamon classroom collection commitment committee community companion comparison competition completely composition concentrate conclusion confidence connection conservation considerate consistent construction contribute convenient conversation cooperation courageous creativity curiosity curriculum dedication definition delicious democracy demonstrate department dependable description destination determination development dictionary difference difficulty direction disappear discipline discovery discussion distribution earthquake ecosystem education efficiency electricity elementary encouragement encyclopedia endurance engineering entertainment enthusiasm environment equipment especially establish everything examination excellence excitement experience experiment explanation expression extraordinary fascinating festival fingerprint firefly flexibility foundation friendship furniture generosity geography government gratitude greenhouse handwriting harmonious helicopter hemisphere heritage history honorable horizontal hospitality humanity hurricane identity illustration imagination immediately importance impression improvement independence individual information innovation inspiration instruction instrument intelligence interesting international introduction invention investigate invitation journalism kindergarten laboratory lighthouse literature magnificent maintenance management manufacture mathematics measurement mechanical meditation membership meteorology microscope millennium miscellaneous motivation motorcycle multiplication mushroom navigation necessary neighborhood newsletter notebook observation occupation opposition orchestra ordinary organization originality outstanding parliament participate particular partnership passenger patience peacefully performance permission perseverance personality perspective phenomenon philosophy photograph pineapple playground population possibility precaution preparation presentation preservation prevention principle production profession programming promotion pronunciation protection publication punctuality qualification questionnaire rainforest reasonable recognition recommendation recreation reflection refreshment refrigerator relationship remarkable renewable reputation requirement resolution resourceful responsibility restaurant revolution satellite satisfaction scholarship scientific sculpture selection significant similarity simplicity sincerity situation skyscraper solidarity spectacular stationery statistics strawberry structure submarine subsequent successful suggestion sunflower supervision sustainable sympathetic technician technology telescope television temperature thermometer thoughtful thunderstorm tournament tradition transformation translation transparent transportation treasure tremendous triangle tropical typewriter ultimately understanding unforgettable university vaccination valuable vegetation ventilation versatile vocabulary volunteer waterfall watermelon wilderness wonderful workmanship yesterday')};
for(const l of['bn','en'])for(const w of new Set(MORE[l])){if(BANK[l].some(t=>t.includes(w)))continue;const n=l==='bn'?clusters(w).length:w.length;BANK[l][l==='bn'?(n<=2?0:n===3?1:2):(n<=4?0:n<=7?1:2)].push(w)}
/* কঠিনতা অনুযায়ী সাজানো পুরো ভান্ডার: লেভেল যত বাড়ে, পরিসর তত লম্বা শব্দের দিকে সরে */
const SORTED={};
for(const l of['bn','en']){const len=w=>l==='bn'?clusters(w).length:w.length;SORTED[l]=[...new Set(BANK[l].flat())].map(w=>[len(w)+Math.random()*.9,w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
const levelPool=(l,lv)=>{const a=SORTED[l],n=Math.round(a.length*.4),s=Math.round((a.length-n)*(lv-1)/19);return a.slice(s,s+n)};

/* ---------- নতুন নতুন বাক্য: কর্তা × সময় × স্থান × কাজ ---------- */
const FRAG={bn:[['রিমা','করিম','মিতু','রাফি','আমার বোন','ছোট ছেলেটি','পাশের বাড়ির মেয়েটি','সুমন','তানিয়া','নাবিল','ক্লাসের বন্ধুটি','আমাদের অতিথি'],['সকালে','দুপুরে','বিকেলে','সন্ধ্যায়','ছুটির দিনে','প্রতিদিন','বর্ষার দিনে','শীতের ভোরে'],['বাগানে বসে','নদীর ধারে','বারান্দায়','গ্রন্থাগারে','স্কুলের মাঠে','গাছের নিচে','নিজের ঘরে','ছাদে দাঁড়িয়ে','উঠানের কোণে'],['বই পড়ে','ছবি আঁকে','গান গায়','গল্প শোনে','চিঠি লেখে','ঘুড়ি ওড়ায়','ফুল তোলে','পাখি দেখে','কবিতা আবৃত্তি করে','অঙ্ক কষে','বাঁশি বাজায়','টাইপিং অনুশীলন করে']],
en:[['Rima','Karim','My sister','The little boy','Our guest','A young painter','The new student','My neighbour','The old farmer','Her cousin'],['reads a story','draws a map','sings a song','writes a letter','flies a kite','waters the plants','counts the stars','practises typing','feeds the birds','solves a puzzle','plays the flute','packs a small bag'],['in the garden','beside the river','on the balcony','in the library','under a mango tree','near the school','in a quiet room','on the rooftop','across the yard'],['every morning','at noon','before sunset','on holidays','after lunch','on rainy days','in winter','with great care']]};
for(const l of['bn','en']){const f=FRAG[l],set=new Set(SENT[l]),size=set.size+400;while(set.size<size){const p=f.map(pick);set.add(p.join(' ')+(l==='bn'?'।':'.'))}SENT[l]=[...set]}
/* অতিরিক্ত প্রশ্ন ও ধাঁধা */
QZ.bd.push(['বাংলাদেশের জাতীয় পশু কী?','রয়েল বেঙ্গল টাইগার|বাঘ','National animal of Bangladesh?','Royal Bengal Tiger|tiger'],['জাতীয় বৃক্ষ কোনটি?','আমগাছ|আম','National tree of Bangladesh?','mango|mango tree'],['বিজয় দিবস কোন মাসে?','ডিসেম্বর','Victory Day is in which month?','December'],['স্বাধীনতা দিবস কোন মাসে?','মার্চ','Independence Day is in which month?','March'],['জাতীয় স্মৃতিসৌধ কোথায়?','সাভার','Where is the National Memorial?','Savar'],['বাংলাদেশের প্রধান সমুদ্রবন্দর?','চট্টগ্রাম','Main sea port of Bangladesh?','Chattogram|Chittagong'],['রেশমের জন্য বিখ্যাত শহর?','রাজশাহী','City famous for silk?','Rajshahi'],['জাতীয় খেলা কোনটি?','কাবাডি|হাডুডু','National game of Bangladesh?','kabaddi'],['পতাকার বৃত্তের রং কী?','লাল','Colour of the circle in the flag?','red'],['আন্তর্জাতিক মাতৃভাষা দিবস কোন মাসে?','ফেব্রুয়ারি','Month of International Mother Language Day?','February']);
QZ.world.push(['চীনের রাজধানী? 🇨🇳','বেইজিং','Capital of China? 🇨🇳','Beijing'],['ভারতের রাজধানী? 🇮🇳','নয়াদিল্লি|দিল্লি','Capital of India? 🇮🇳','New Delhi|Delhi'],['রাশিয়ার রাজধানী? 🇷🇺','মস্কো','Capital of Russia? 🇷🇺','Moscow'],['যুক্তরাজ্যের রাজধানী? 🇬🇧','লন্ডন','Capital of the United Kingdom? 🇬🇧','London'],['তুরস্কের রাজধানী? 🇹🇷','আঙ্কারা','Capital of Turkey? 🇹🇷','Ankara'],['কানাডার রাজধানী? 🇨🇦','অটোয়া','Capital of Canada? 🇨🇦','Ottawa'],['অস্ট্রেলিয়ার রাজধানী? 🇦🇺','ক্যানবেরা','Capital of Australia? 🇦🇺','Canberra'],['মালয়েশিয়ার রাজধানী? 🇲🇾','কুয়ালালামপুর','Capital of Malaysia? 🇲🇾','Kuala Lumpur'],['কেনিয়ার রাজধানী? 🇰🇪','নাইরোবি','Capital of Kenya? 🇰🇪','Nairobi'],['স্পেনের রাজধানী? 🇪🇸','মাদ্রিদ','Capital of Spain? 🇪🇸','Madrid']);
QZ.sci.push(['সূর্যের আলোয় ত্বকে কোন ভিটামিন তৈরি হয়?','ডি','Vitamin made by sunlight on skin?','D'],['বরফ কোন অবস্থার পানি?','কঠিন','Ice is water in which state?','solid'],['আলো না শব্দ, কোনটি দ্রুত?','আলো','Which is faster, light or sound?','light'],['মানুষের দেহে ফুসফুস কয়টি?','২|দুই','How many lungs does a human have?','2|two'],['লোহার রাসায়নিক প্রতীক?','Fe','Chemical symbol of iron?','Fe'],['সোনার রাসায়নিক প্রতীক?','Au','Chemical symbol of gold?','Au'],['পৃথিবীর উপগ্রহ কোনটি?','চাঁদ','Natural satellite of Earth?','Moon'],['সূর্যের সবচেয়ে কাছের গ্রহ?','বুধ','Closest planet to the Sun?','Mercury'],['উদ্ভিদের খাদ্য তৈরি হয় কোথায়?','পাতা|পাতায়','Where do plants make food?','leaf|leaves'],['তাপ মাপার যন্ত্রের নাম?','থার্মোমিটার','Instrument that measures temperature?','thermometer']);
RID.bn=RID.bn.concat(P('চার পায়ে দাঁড়িয়ে থাকি, পিঠে বসাই লোক:চেয়ার;দাঁত আছে কিন্তু খায় না:চিরুনি|করাত;যতই টানো ততই ছোট:সিগারেট|মোমবাতি;জলে জন্ম জলে বাস, জল ছুঁলেই সর্বনাশ:লবণ;গলা আছে মাথা নেই:বোতল|কলসি;আকাশ থেকে পড়ে কিন্তু ব্যথা পায় না:বৃষ্টি;মুখ নেই তবু ডাকে, পা নেই তবু ঘোরে:বাতাস;সাত রঙের ধনুক, তীর নেই যার:রংধনু;আলো দিতে দিতে নিজে ক্ষয়ে যায়:মোমবাতি;রাতে আসে, দিনে পালায়, গায়ে কালো চাদর:অন্ধকার'));
RID.en=RID.en.concat(P('I have teeth but never bite:comb|saw;I go up but never come down:age;I have one eye but cannot see:needle;The faster you run the harder to catch me:breath;I have legs but cannot walk:table|chair;I am full of holes but hold water:sponge;I speak without a mouth and answer when you call:echo;I am tall when young and short when old:candle;I have a face and two hands but no arms:clock;I follow you all day but vanish at night:shadow'));
EMOJI.bn=EMOJI.bn.concat(P('🦁:সিংহ;🐄:গরু;🐐:ছাগল;🐒:বানর;🦚:ময়ূর;🍇:আঙুর;🥭:আম;🍉:তরমুজ;☀️:সূর্য;⭐:তারা;🔑:চাবি;✏️:পেন্সিল;🚌:বাস;🚢:জাহাজ;🔥:আগুন;👁️:চোখ;🌈:রংধনু;🐝:মৌমাছি;🦋:প্রজাপতি;👑:মুকুট'));
EMOJI.en=EMOJI.en.concat(P('🦁:lion;🐄:cow;🐐:goat;🐒:monkey;🦚:peacock;🍇:grapes|grape;🥭:mango;🍉:watermelon;☀️:sun;⭐:star;🔑:key;✏️:pencil;🚌:bus;🚢:ship;🔥:fire;👁️:eye;🌈:rainbow;🐝:bee;🦋:butterfly;👑:crown'));
ANT.bn=ANT.bn.concat(P('আগে:পরে|পিছে;অল্প:বেশি;কাছে:দূরে;ধনী:গরিব|দরিদ্র;বন্ধু:শত্রু;প্রশ্ন:উত্তর;জীবন:মৃত্যু;ভেতর:বাইরে;হাসি:কান্না;লাভ:ক্ষতি;উঁচু:নিচু;নরম:শক্ত;স্বাধীন:পরাধীন;সকাল:বিকাল|সন্ধ্যা'));
ANT.en=ANT.en.concat(P('fast:slow;near:far;high:low;full:empty;wet:dry;old:new|young;first:last;push:pull;come:go;give:take;love:hate;soft:hard;clean:dirty;black:white'));

/* ===== ১–১৫ বেসিক ===== */
G('⚡','Typing Speed Challenge','নির্দিষ্ট সময়ে যত বেশি শব্দ','সারিতে আসা শব্দগুলো একে একে টাইপ করুন। লম্বা শব্দে বেশি পয়েন্ট।',{time:[90,60,45]},g=>{
  const q=[0,1,2,3,4].map(()=>g.word());
  const next=()=>{g.html('<div class="ma-word" id="maT"></div><div class="ma-sub">পরের শব্দ: '+q.slice(1).map(esc).join(' · ')+'</div>');
    target(g,q[0],{ok:w=>{g.add(cps(w).length*2);q.shift();q.push(g.word());next()},bad:()=>{q.shift();q.push(g.word());next()}})};next()});
G('🌧️','Falling Words','পড়ন্ত শব্দ টাইপ করে সরান','শব্দ নিচে পৌঁছানোর আগেই টাইপ করুন। ৩টি শব্দ পড়ে গেলে খেলা শেষ।',{time:[90,90,90]},g=>{
  let lives=3;const top=()=>g.q('#maL')&&(g.q('#maL').textContent=hearts(lives));
  field(g,{top:'<div id="maL">❤️❤️❤️</div>',every:()=>g.by(3.2,2.5,1.9),born:it=>{it.y=4;it.v=g.by(6,8,11);it.base=it.x},move:(it,dt,a,wind)=>{it.v+=dt*g.by(.5,.8,1.1);it.y+=dt*it.v;it.x=it.base+wind*2+Math.sin(it.age*2)*2;it.el.style.transform='translate(-50%,-50%) rotate('+Math.sin(it.age*2)*6+'deg)'},gone:it=>it.y>95,
    hit:it=>g.add(10+cps(it.w).length),lost:()=>{lives--;top();if(!lives)g.end(false,'শব্দগুলো মাটিতে পড়ে গেছে!')}})});
G('🏎️','Typing Race','দুই প্রতিদ্বন্দ্বীর আগে ফিনিশ লাইনে যান','প্রতিটি সঠিক অক্ষরে আপনার গাড়ি এগোয়, ভুল শব্দে থমকে যায়। বট গাড়ি থামে না।',{},g=>{
  const goal=g.by(80,120,160),bots=[g.by(.8,1.4,2.2),g.by(1.1,1.9,2.8)],pos=[0,0,0];let stall=0;
  g.html('<div class="ma-word" id="maT"></div>'+['🏎️ আপনি','🚙 রাফি','🚕 মিতু'].map((n,i)=>'<div class="ma-lane" style="height:46px"><small>'+n.split(' ')[1]+' 🏁</small><span id="c'+i+'" style="bottom:0">'+sprite('car',['#e53935','#1e88e5','#fdd835'][i],46)+'</span></div>').join(''));
  const draw=()=>pos.forEach((p,i)=>g.q('#c'+i).style.left=Math.min(1,p/goal)*88+'%');
  const next=()=>target(g,g.word(),{ok:w=>{if(g.t>=stall)pos[0]+=cps(w).length+1;g.add(10);draw();if(pos[0]>=goal)return g.end(true,'🏆 আপনি প্রথম হয়েছেন!');next()},bad:()=>{stall=g.t+1500;next()}});
  g.frame(dt=>{bots.forEach((v,i)=>pos[i+1]+=v*dt);draw();g.progress(pos[0]/goal);if(pos[1]>=goal||pos[2]>=goal)g.end(false,'বট আগে পৌঁছে গেছে।')});next()});
G('🔎','Word Hunter','সূত্র মিলিয়ে ভিড় থেকে শব্দ খুঁজুন','সূত্রে শব্দের প্রথম অক্ষর ও দৈর্ঘ্য বলা থাকবে। বোর্ডের ঠিক সেই শব্দটি টাইপ করুন।',{time:[90,75,60]},g=>{
  const next=()=>{const words=[];let n=0;const want=g.by(8,12,16),key=w=>clusters(w)[0]+clusters(w).length;
    while(words.length<want&&n++<400){const w=g.word();if(!words.some(x=>key(x)===key(w)))words.push(w)}
    const t=pick(words),c=clusters(t);
    g.html('<div class="ma-sub">🎯 খুঁজুন: শুরু <b>“'+esc(c[0])+'”</b> দিয়ে, মোট <b>'+bn(c.length)+'</b> অক্ষর</div><div class="ma-row">'+words.map(w=>'<span class="ma-tile">'+esc(w)+'</span>').join('')+'</div>');
    g.ask({a:t,raw:1,ok:()=>{g.add(15);next()},bad:()=>g.add(-5)})};next()});
G('💣','Word Bomb','ফিউজ পোড়ার আগেই শব্দ লিখুন','প্রতিটি বোমার ফিউজ আগেরটির চেয়ে ছোট। বিস্ফোরণে একটি জীবন যায়।',{},g=>{
  let lives=3,n=0,left=0,full=1;
  g.html('<div id="maL">❤️❤️❤️</div><div style="font-size:64px">💣</div>'+meter('fu','#f97316')+'<div class="ma-word" id="maT"></div>');
  const next=()=>{const w=g.word();full=left=Math.max(2.2,cps(w).length*g.by(.95,.7,.55)+g.by(3,2.3,1.7)-n*.08);target(g,w,{ok:()=>{n++;g.add(10+left*3);g.progress(n/25);if(n>=25)return g.end(true,'২৫টি বোমা নিষ্ক্রিয়!');next()}})};
  g.frame(dt=>{left-=dt;setW(g,'fu',left/full);if(left<=0){lives--;g.q('#maL').textContent=hearts(lives);g.say('💥 বিস্ফোরণ!','bad');g.combo=0;if(!lives)return g.end(false,'সব জীবন শেষ!');next()}});next()});
G('🎈','Balloon Pop','উড়ন্ত বেলুন ফাটান','বেলুনের শব্দ টাইপ করলে ফেটে যাবে। 🌟 সোনালি বেলুনে তিনগুণ পয়েন্ট, তবে সেটি দ্রুত ওড়ে।',{time:[75,60,50]},g=>{
  field(g,{every:()=>g.by(2.6,2,1.5),born:it=>{it.y=100;it.gold=Math.random()<.15;it.base=it.x;it.el.textContent=(it.gold?'🌟 ':'🎈 ')+it.w;it.el.style.borderRadius='50% 50% 45% 45%';it.el.style.padding='14px 14px'},
    move:(it,dt,a,wind)=>{const lift=g.by(9,12,16)*(it.gold?1.6:1);it.v=(it.v||2)+(lift-(it.v||2))*dt*1.6;it.y-=dt*it.v;it.base=Math.max(10,Math.min(86,it.base+wind*dt*1.5));it.x=it.base+Math.sin(it.age*1.6)*4;it.el.style.transform='translate(-50%,-50%) rotate('+(wind*3+Math.sin(it.age*1.6)*5)+'deg)'},gone:it=>it.y<4,hit:it=>g.add(it.gold?30:10)})});
G('🥷','Typing Ninja','ফল কাটুন, বোমা ছোঁবেন না','লাফিয়ে ওঠা ফলের শব্দ টাইপ করুন। 💣 চিহ্নিত শব্দ টাইপ করলে একটি জীবন যাবে। লক্ষ্য পূরণ করুন।',{},g=>{
  let lives=3,cut=0;const goal=g.by(12,18,24);
  const head=()=>{const e=g.q('#maL');if(e)e.textContent=hearts(lives)+'  🎯 '+bn(cut)+'/'+bn(goal);g.progress(cut/goal)};
  field(g,{top:'<div id="maL"></div>',every:()=>g.by(2.5,1.9,1.5),
    born:it=>{it.trap=Math.random()<g.by(.12,.2,.28);it.el.textContent=(it.trap?'💣 ':pick(['🍉 ','🍍 ','🥭 ','🍎 ']))+it.w;if(it.trap)it.el.style.borderColor='#e5383b';it.dir=it.x<50?1:-1},
    move:(it,dt)=>{const d=g.by(8,6.5,5.2),grav=8*82/(d*d),v0=grav*d/2;it.y=100-(v0*it.age-grav*it.age*it.age/2);it.x+=it.dir*dt*2.2;it.el.style.transform='translate(-50%,-50%) rotate('+it.dir*Math.sin(it.age*1.8)*14+'deg)'},gone:it=>it.age>g.by(8,6.5,5.2),
    hit:()=>{cut++;g.add(12);head();if(cut>=goal)g.end(true,'লক্ষ্য সম্পন্ন, নিনজা!')},
    bad:(t,api)=>{const b=api.items.find(i=>i.trap&&norm(i.w)===t);if(b){api.remove(b);lives--;head();g.say('💥 বোমা!','bad');if(!lives)g.end(false,'বোমায় আহত নিনজা!')}}});head()});
G('🧠','Memory Typing','দেখুন, মনে রাখুন, লিখুন','কয়েক সেকেন্ড শব্দ দেখা যাবে, তারপর লুকাবে। যেকোনো ক্রমে সব লিখুন। প্রতি রাউন্ডে শব্দ বাড়বে।',{},g=>{
  let round=0,size=g.by(2,3,4),lives=3;
  const next=()=>{round++;if(round>6)return g.end(true,'অসাধারণ স্মৃতিশক্তি!');g.cur=null;g.inp.value='';
    const set=[];while(set.length<size){const w=g.word();if(!set.includes(w))set.push(w)}const left=set.slice();
    g.html('<div class="ma-sub">রাউন্ড '+bn(round)+' — মনে রাখুন</div><div class="ma-row">'+set.map(w=>'<span class="ma-tile">'+esc(w)+'</span>').join('')+'</div>');g.progress((round-1)/6);
    g.after(size*g.by(1.6,1.2,.9)+1,()=>{const draw=()=>g.html('<div class="ma-sub">এবার লিখুন · '+hearts(lives)+'</div><div class="ma-row">'+set.map(w=>'<span class="ma-tile '+(left.includes(w)?'':'done')+'">'+(left.includes(w)?'❓':esc(w))+'</span>').join('')+'</div>');draw();
      const ask=()=>g.ask({a:left.slice(),raw:1,ok:w=>{left.splice(left.indexOf(w),1);g.add(10*round);draw();if(left.length)ask();else{size++;next()}},bad:()=>{lives--;draw();if(!lives)g.end(false,'স্মৃতি পরীক্ষা শেষ।')}});ask()})};next()});
G('📝','Sentence Challenge','সম্পূর্ণ বাক্য নির্ভুলভাবে','পুরো বাক্য টাইপ করে Enter দিন। নিখুঁত হলে বোনাস, ভুল থাকলে কেবল সঠিক শব্দের পয়েন্ট।',{},g=>{
  let n=0;const total=g.by(4,5,6),s=g.sent();
  const next=()=>{if(n>=total)return g.end(true,'সব বাক্য শেষ!');const t=s();n++;g.progress((n-1)/total);
    g.prompt(t,{enter:true,spaces:true,ok:()=>{g.add(t.split(' ').length*5+20);next()},bad:x=>{const w=t.split(' ');g.add(x.split(' ').filter((v,i)=>v===norm(w[i]||'')).length*5);next()}},'বাক্য '+bn(n)+'/'+bn(total),'ma-text')};next()});
G('🧩','Missing Letters','বাদ পড়া অক্ষরসহ পুরো শব্দ','ফাঁকা ঘরসহ শব্দটি দেখে সম্পূর্ণ শব্দটি লিখুন। কঠিন স্তরে বেশি অক্ষর লুকানো থাকে।',{time:[90,75,60]},g=>{
  const next=()=>{let w;do w=g.word();while(clusters(w).length<g.by(2,3,4));const c=clusters(w),hide=shuffle(c.map((_,i)=>i)).slice(0,Math.min(c.length-1,g.by(1,2,3)));
    const pat=c.map((x,i)=>hide.includes(i)?'＿':x);
    /* একই ছাঁচে মেলে এমন সব শব্দ গ্রহণযোগ্য */
    const ok=BANK[g.lang].flat().filter(v=>{const d=clusters(v);return d.length===c.length&&d.every((x,i)=>hide.includes(i)||x===c[i])});
    g.html('<div class="ma-row">'+pat.map(x=>'<span class="ma-tile">'+esc(x)+'</span>').join('')+'</div>');
    g.ask({a:ok,raw:1,ok:()=>{g.add(10*hide.length);next()},bad:()=>{g.say('উত্তর: '+w,'bad');next()}})};next()});
G('⌨️','Keyboard Master','কিবোর্ডের নির্দিষ্ট অক্ষর চিনুন','জ্বলে ওঠা কী-টি টাইপ করুন। সহজে হোম রো, মাঝারিতে দুই সারি, কঠিনে পুরো বোর্ড।',{time:[60,60,45]},g=>{
  const rows=g.en?['qwertyuiop','asdfghjkl','zxcvbnm']:['কখগঘচছজঝ','টঠডঢণতথদ','ধনপফবভমযরল'];
  const pool=cps(g.en?g.by(rows[1],rows[1]+rows[0],rows.join('')):g.by(rows[0],rows[0]+rows[1],rows.join(''))),next=deck(pool);
  const go=()=>{const k=next();g.html('<div class="ma-word">'+k+'</div>'+rows.map(r=>'<div class="ma-row" style="gap:3px;margin:3px">'+cps(r).map(c=>'<span class="ma-tile '+(c===k?'on':'')+'" style="min-width:28px;min-height:36px;padding:2px 5px">'+c+'</span>').join('')+'</div>').join(''));
    g.ask({a:k,raw:1,ok:()=>{g.add(5+Math.min(10,g.combo));go()},bad:()=>go()})};go()});
G('✍️','Spelling Challenge','সঠিক বানান বেছে লিখুন','তিনটি বানানের মধ্যে একটি সঠিক। শুধু সঠিকটি টাইপ করুন।',{},g=>{
  const d=deck(SPELL[g.lang]);let n=0;
  const next=()=>{if(n>=10)return g.end(true,'বানান পরীক্ষা শেষ!');const s=d();n++;g.progress((n-1)/10);
    g.html('<div class="ma-sub">কোন বানানটি সঠিক?</div><div class="ma-row">'+shuffle(s).map(x=>'<span class="ma-tile">'+x+'</span>').join('')+'</div>');
    g.ask({a:s[0],raw:1,ok:()=>{g.add(g.by(10,15,20));next()},bad:()=>{g.say('সঠিক বানান: '+s[0],'bad');next()}})};next()});
G('➗','Math Typing','অঙ্ক কষে উত্তর টাইপ করুন','বাংলা বা ইংরেজি অঙ্কে উত্তর দিন। টানা সঠিক উত্তরে বোনাস।',{time:[90,75,60]},g=>{
  const next=()=>{const m=g.by(10,30,90);let a=1+rnd(m),b=1+rnd(m),op=pick(g.by(['+','−'],['+','−','×'],['+','−','×','÷']));
    if(op==='×'){a=2+rnd(g.by(5,9,19));b=2+rnd(9)}if(op==='÷'){b=2+rnd(9);a=b*(2+rnd(12))}if(op==='−'&&b>a)[a,b]=[b,a];
    const r=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;g.html('<div class="ma-word">'+g.num(a)+' '+op+' '+g.num(b)+' = ?</div>');
    g.ask({a:String(r),enter:false,ok:()=>{g.add(10+Math.min(20,g.combo*2));next()},bad:()=>{g.say('উত্তর: '+g.num(r),'bad');next()},
      key:t=>{if(t.length>=String(r).length&&t!==String(r))g.submit()}})};next()});
G('🗺️','Typing Treasure Hunt','মানচিত্র ধরে গুপ্তধনের দিকে','প্রতিটি সঠিক শব্দে এক ঘর এগোবেন, ভুল করলে এক ঘর পিছাবেন। শেষ ঘরে গুপ্তধন।',{time:[120,100,85]},g=>{
  let p=0;const n=g.by(10,14,18);g.timeUp=()=>g.end(false,'সূর্য ডুবে গেল, গুপ্তধন অধরা রইল।');
  const next=()=>{g.html('<div class="ma-row">'+Array.from({length:n+1},(_,i)=>'<span class="ma-tile '+(i<p?'done':i===p?'on':'')+'" style="min-width:38px;min-height:38px">'+(i===p?'🧭':i===n?'💰':i%3?'🌴':'🪨')+'</span>').join('')+'</div><div class="ma-word" id="maT"></div>');g.progress(p/n);
    target(g,g.word(),{ok:()=>{p++;g.add(10);if(p>=n){g.add(100);return g.end(true,'💰 গুপ্তধন খুঁজে পেয়েছেন!')}next()},bad:()=>{p=Math.max(0,p-1);next()}})};next()});
G('🎯','Accuracy Master','নির্ভুলতা ধরে রাখুন','শব্দগুচ্ছ লিখে Enter দিন। নির্ভুলতা সীমার নিচে নামলেই খেলা শেষ। গতির কোনো পয়েন্ট নেই।',{},g=>{
  let n=0;const need=g.by(85,92,96),total=8;
  const next=()=>{if(n>=total){g.add(g.acc*5);return g.end(true,'নির্ভুলতার পরীক্ষায় উত্তীর্ণ!')}
    const t=[g.word(),g.word(),g.word()].join(' ');g.progress(n/total);n++;
    const chk=()=>{if(g.acc<need)return g.end(false,'নির্ভুলতা '+bn(need)+'%-এর নিচে নেমে গেছে।');next()};
    g.prompt(t,{enter:true,spaces:true,ok:()=>{g.add(cps(t).length);chk()},bad:chk},'ন্যূনতম নির্ভুলতা '+bn(need)+'% · '+bn(n)+'/'+bn(total),'ma-text')};next()});

/* ===== ১৬–২৫ অ্যাডভেঞ্চার ===== */
G('🧗','Typing Adventure','বাধা পেরিয়ে পথ চলুন','পথে নদী, দেয়াল ও ড্রাগন আসবে। নদীতে ৩টি পাথর-শব্দ, দেয়ালে একটি লম্বা শব্দ, ড্রাগনে একটি বাক্য।',{},g=>{
  const stages=['নদী','দেয়াল','ড্রাগন','নদী','দেয়াল','ড্রাগন'];let s=0,k=0,hp=g.by(5,4,3);
  const next=()=>{if(s>=stages.length)return g.end(true,'🏰 রাজ্যে পৌঁছে গেছেন!');const type=stages[s],need=type==='নদী'?3:1;g.progress(s/stages.length);
    const t=type==='ড্রাগন'?g.sent()():type==='দেয়াল'?[g.word(),g.word()].join(' '):g.word();
    g.html('<div style="font-size:46px">🧗 '+{নদী:'🌊'.repeat(3-k)+'🪨'.repeat(k),দেয়াল:'🧱',ড্রাগন:'🐉'}[type]+'</div><div class="ma-sub">পর্যায় '+bn(s+1)+': '+type+' · '+hearts(hp)+'</div><div class="ma-text" id="maT"></div>');
    target(g,t,{spaces:t.includes(' '),enter:t.includes(' '),ok:()=>{g.add(type==='ড্রাগন'?40:15);if(++k>=need){k=0;s++}next()},bad:()=>{if(!--hp)return g.end(false,'অভিযান থেমে গেল।');next()}})};next()});
G('📜','Typing Quest','মিশন বোর্ড থেকে কাজ বেছে নিন','তিন ধরনের মিশন: শব্দ সংগ্রহ, দ্রুত দৌড়, নিখুঁত বাণী। যেটি আগে চান সেটিতে চাপ দিন। তিনটিই শেষ করুন।',{},g=>{
  const done=[0,0,0],Q=[['🎒','শব্দ সংগ্রহ',g.by(5,7,9)+'টি শব্দ'],['🏃','দ্রুত দৌড়','২০ সেকেন্ডে '+g.by(4,6,8)+'টি'],['🕊️','নিখুঁত বাণী','১টি বাক্য, ভুল ছাড়া']];
  const board=()=>{g.cur=null;if(done.every(x=>x))return g.end(true,'সব মিশন সফল!');g.progress(done.filter(x=>x).length/3);
    g.html('<div class="ma-sub">মিশন বেছে নিন</div><div class="ma-row">'+Q.map((q,i)=>'<button type="button" class="ma-tile '+(done[i]?'done':'')+'" data-pick="'+i+'" '+(done[i]?'disabled':'')+'>'+q[0]+'<br>'+q[1]+'<br><small>'+q[2]+'</small></button>').join('')+'</div>');
    g.st.querySelectorAll('[data-pick]:not(:disabled)').forEach(b=>b.onclick=()=>go(+b.dataset.pick))};
  const go=i=>{let n=0;const need=i===0?g.by(5,7,9):i===1?g.by(4,6,8):1;let timer=i===1?g.after(20,()=>{g.say('সময় শেষ, আবার চেষ্টা করুন','bad');board()}):null;
    const step=()=>{g.html('<div class="ma-sub">'+Q[i][1]+' · '+bn(n)+'/'+bn(need)+'</div><div class="ma-text" id="maT"></div>');const t=i===2?g.sent()():g.word();
      target(g,t,{spaces:i===2,enter:i===2,ok:()=>{g.add(i===2?40:10);if(++n>=need){done[i]=1;g.add(30);if(timer)g.cancel(timer);return board()}step()},bad:()=>step()})};step()};board()});
G('🚪','Escape Room Typing','ঘরের ধাঁধা ভেঙে বের হোন','জিনিসে চাপ দিয়ে তার ধাঁধা মেটান। প্রতিটি থেকে একটি গোপন সংখ্যা পাবেন। সবশেষে ক্রমানুসারে কোডটি লিখে দরজা খুলুন।',{time:[180,150,120]},g=>{
  const objs=['🖼️','🗄️','🕰️','🪴'].slice(0,g.by(3,4,4)),code=objs.map(()=>rnd(10)),got=objs.map(()=>false),r=deck(RID[g.lang]);g.timeUp=()=>g.end(false,'ঘরেই আটকে রইলেন!');
  const room=()=>{g.cur=null;const all=got.every(Boolean);g.progress(got.filter(Boolean).length/(objs.length+1));
    g.html('<div class="ma-row">'+objs.map((o,i)=>'<button type="button" class="ma-tile '+(got[i]?'done':'')+'" data-pick="'+i+'" style="font-size:30px" '+(got[i]?'disabled':'')+'>'+o+'<small style="font-size:14px">'+(got[i]?g.num(code[i]):'?')+'</small></button>').join('')+'</div><div style="font-size:60px">🚪</div><div class="ma-sub">'+(all?'বাম থেকে ডানে সংখ্যাগুলো লিখে দরজা খুলুন':'একটি জিনিসে চাপ দিন')+'</div>');
    if(all)g.ask({a:code.join(''),ok:()=>{g.add(100+Math.max(0,g.limit-g.t/1000));g.end(true,'🔓 দরজা খুলে গেছে!')},bad:()=>g.say('কোড ভুল','bad')});
    g.st.querySelectorAll('[data-pick]:not(:disabled)').forEach(b=>b.onclick=()=>{const i=+b.dataset.pick,[q,a]=r();g.show('🔎',q);g.ask({a,spaces:true,ok:()=>{got[i]=true;g.add(25);room()},bad:()=>g.say('আবার ভাবুন','bad')})})};room()});
G('🔐','Treasure Unlock','বাক্যের চাবিতে সিন্দুক খুলুন','প্রতিটি সিন্দুকে তিনটি তালা। একটি বাক্য নিখুঁত লিখলে একটি তালা খোলে; ভুল হলে ওই সিন্দুকের সব তালা আবার বন্ধ।',{time:[240,200,170]},g=>{
  let lock=0,chest=0,tries=0;const goal=g.by(1,2,3),s=g.sent();g.timeUp=()=>g.end(false,'সিন্দুক বন্ধই রইল।');
  const next=()=>{g.progress((chest*3+lock)/(goal*3));g.html('<div style="font-size:52px">'+'💎'.repeat(chest)+'🧰</div><div class="ma-row">'+[0,1,2].map(i=>'<span class="ma-tile">'+(i<lock?'🔓':'🔒')+'</span>').join('')+'</div><div class="ma-text" id="maT"></div>');
    target(g,s(),{spaces:true,enter:true,ok:()=>{lock++;g.add(30);if(lock===3){lock=0;chest++;g.add(100);if(chest>=goal)return g.end(true,'সব গুপ্তধন আপনার!')}next()},bad:()=>{lock=0;if(++tries>=6)return g.end(false,'তালা জ্যাম হয়ে গেছে।');next()}})};next()});
G('🏝️','Island Explorer','কুয়াশা সরিয়ে দ্বীপ আবিষ্কার','উন্মুক্ত অংশের পাশের ☁️ ঘরে চাপ দিন, শব্দ লিখে খুলুন। লুকানো ৩টি রত্ন খুঁজুন। পাথরের শব্দ লম্বা।',{time:[180,150,120]},g=>{
  const N=5,open=new Set([12]),far=shuffle([...Array(25).keys()].filter(i=>Math.abs(i%5-2)+Math.abs((i/5|0)-2)>1)),gems=new Set(far.slice(0,3));let found=0;g.timeUp=()=>g.end(false,'জোয়ার এসে গেল!');
  const near=i=>[...open].some(j=>Math.abs(i%N-j%N)+Math.abs((i/N|0)-(j/N|0))===1);
  const draw=()=>{g.cur=null;g.html('<div class="ma-sub">💎 '+bn(found)+'/৩</div><div class="ma-board" style="grid-template-columns:repeat(5,minmax(0,56px))">'+[...Array(25).keys()].map(i=>open.has(i)?'<span class="ma-tile done">'+(gems.has(i)?'💎':'🌴')+'</span>':'<button type="button" class="ma-tile '+(near(i)?'on':'')+'" '+(near(i)?'data-pick="'+i+'"':'disabled')+'>☁️</button>').join('')+'</div>');
    g.st.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pick;g.html('<div class="ma-sub">ঘরটি খুলতে লিখুন</div><div class="ma-word" id="maT"></div>');target(g,g.word(),{ok:()=>{open.add(i);g.add(10);if(gems.has(i)){found++;g.add(50);g.progress(found/3);if(found===3)return g.end(true,'তিনটি রত্নই পেয়েছেন!')}draw()},bad:()=>draw()})})};draw()});
G('🚀','Space Explorer','জ্বালানি জুগিয়ে রকেট চালান','জ্বালানি ক্রমাগত কমছে। প্রতিটি শব্দে জ্বালানি ভরে ও রকেট গতি পায়। জ্বালানি ফুরানোর আগে গন্তব্যে পৌঁছান।',{},g=>{
  let fuel=1,speed=2,dist=0;const goal=g.by(250,400,600);
  g.html('<div class="ma-lane" style="height:60px"><span id="rk">'+sprite('rocket','',54)+'</span><span style="right:0">'+sprite('planet','',54)+'</span></div><div class="ma-sub">⛽ জ্বালানি</div>'+meter('fl','#16a34a')+'<div class="ma-sub" id="sp"></div><div class="ma-word" id="maT"></div>');
  const next=()=>target(g,g.word(),{ok:w=>{fuel=Math.min(1,fuel+cps(w).length*.035);speed=Math.min(14,speed+1.5);g.add(8);next()},bad:()=>{fuel-=.08;next()}});
  g.frame(dt=>{fuel-=dt*g.by(.03,.045,.06);speed=Math.max(2,speed-dt*.6);dist+=speed*dt;setW(g,'fl',fuel);g.q('#rk').style.left=Math.min(1,dist/goal)*85+'%';g.q('#sp').textContent='গতি '+bn(speed.toFixed(1))+' · দূরত্ব '+bn(Math.floor(dist))+'/'+bn(goal);g.progress(dist/goal);
    if(dist>=goal){g.add(100);g.end(true,'গ্রহে অবতরণ সফল!')}else if(fuel<=0)g.end(false,'জ্বালানি শেষ, রকেট ভেসে গেল।')});next()});
G('🦜','Jungle Mission','প্রতিটি প্রাণীর আলাদা নিয়ম','🐒 বানর: শব্দটি দুইবার (মাঝে ফাঁকা)। 🐯 বাঘ: খুব অল্প সময়। 🐊 কুমির: শেষ থেকে সাজানো তিন শব্দ উল্টো ক্রমে।',{},g=>{
  let n=0,hp=3,tm=null;const total=10;
  const fail=m=>{g.say(m,'bad');if(!--hp)return g.end(false,'জঙ্গলে পথ হারালেন।');next()};
  const next=()=>{if(tm)g.cancel(tm);tm=null;if(n>=total)return g.end(true,'জঙ্গল পার হয়েছেন!');g.progress(n/total);
    const kind=pick(['🐒','🐯','🐊']),w=g.word();let show=w,ans=w,rule='';
    if(kind==='🐒'){ans=w+' '+w;rule='শব্দটি দুইবার লিখুন'}else if(kind==='🐯'){rule='দ্রুত! বাঘ আসছে';tm=g.after(g.by(7,5,4),()=>fail('বাঘ ধরে ফেলল!'))}else{const a=[w,g.word(),g.word()];show=a.join(' → ');ans=a.reverse().join(' ');rule='উল্টো ক্রমে লিখুন'}
    g.html('<div style="font-size:64px">'+kind+'</div><div class="ma-sub">'+rule+' · '+hearts(hp)+'</div><div class="ma-word">'+esc(show)+'</div>');
    g.ask({a:ans,raw:1,spaces:kind!=='🐯',ok:()=>{n++;g.add(kind==='🐊'?25:15);next()},bad:()=>fail('ভুল হয়েছে')})};next()});
G('🏰','Castle Defender','শত্রু পৌঁছানোর আগে তীর ছুড়ুন','বাম দিক থেকে শত্রু আসছে দুর্গের দিকে। শব্দ লিখে তীর ছুড়ুন। প্রতিটি ঢেউ আগের চেয়ে দ্রুত।',{},g=>{
  let hp=5,kill=0,wave=1;
  const head=()=>{const e=g.q('#maL');if(e)e.textContent='🏰 '+hearts(hp)+' · ঢেউ '+bn(wave)+'/৪';g.progress(kill/32)};
  field(g,{top:'<div id="maL"></div>',every:()=>Math.max(1.3,g.by(3.4,2.7,2.1)-wave*.25),born:it=>{it.x=4;it.y=12+rnd(76);it.el.textContent='🧟 '+it.w},
    move:(it,dt)=>it.x+=dt*(g.by(4,5.5,7)+wave),gone:it=>it.x>90,hit:()=>{kill++;g.add(10*wave);wave=1+(kill/8|0);head();if(kill>=32)g.end(true,'দুর্গ রক্ষা পেয়েছে!')},
    lost:()=>{hp--;head();if(!hp)g.end(false,'দুর্গের পতন হলো।')}});head()});
G('🕵️','Mystery Solver','সূত্র জোড়া দিয়ে রহস্য ভেদ','প্রতিটি ধাঁধার সঠিক উত্তরে একজন সন্দেহভাজন বাদ যায়। শেষে যিনি বাকি থাকেন, তাঁর নাম লিখুন।',{time:[240,180,120]},g=>{
  const names=g.L(['রতন','শিউলি','বাদল','মালা','সুমন'],['Ratan','Shiuli','Badal','Mala','Sumon']),sus=shuffle(names),out=[],r=deck(RID[g.lang]);let miss=0;const chances=g.by(6,4,2);g.timeUp=()=>g.end(false,'সময় শেষ, রহস্য অমীমাংসিত।');
  const list=()=>'<div class="ma-row">'+names.map(n=>'<span class="ma-tile" style="'+(out.includes(n)?'opacity:.35;text-decoration:line-through':'')+'">🧑 '+n+'</span>').join('')+'</div>';
  const next=()=>{g.progress(out.length/5);
    if(out.length===4){const c=names.find(n=>!out.includes(n));g.html(list()+'<div class="ma-sub">কে নিয়েছে হারানো ঘড়ি? নাম লিখুন</div>');g.ask({a:c,ok:()=>{g.add(100-miss*10);g.end(true,'রহস্য সমাধান! দোষী: '+c)},bad:()=>g.end(false,'ভুল অভিযোগ! দোষী ছিল '+c)});return}
    const[q,a]=r();g.html(list()+'<div class="ma-text">🔍 সূত্র: '+q+'</div>');g.ask({a,spaces:true,ok:()=>{const x=sus[out.length];out.push(x);g.add(20);next();g.say('✅ '+x+' নির্দোষ','good')},bad:()=>{if(++miss>=chances)return g.end(false,'সূত্র হারিয়ে গেল।');next()}})};next()});
G('🆙','Level Up Journey','প্রতি লেভেলে নতুন কাজ','লেভেল ১ শব্দ, ২ সংখ্যা, ৩ উল্টো শব্দ, ৪ জোড়া শব্দ, ৫ প্রতীক, ৬ বাক্য। প্রতি লেভেলে ৩টি করে।',{},g=>{
  let lv=1,n=0,hp=4;
  const next=()=>{if(lv>6)return g.end(true,'সর্বোচ্চ লেভেলে পৌঁছেছেন!');let t=g.word(),a=t,rule='শব্দ';
    if(lv===2){t=a=String(1000+rnd(g.by(9000,90000,900000)));rule='সংখ্যা'}if(lv===3){a=clusters(t).reverse().join('');rule='অক্ষরগুলো উল্টো করে'}if(lv===4){t=a=t+' '+g.word();rule='জোড়া শব্দ'}
    if(lv===5){t=a=Array.from({length:g.by(3,4,6)},()=>pick(cps('@#$%&*+-=!?/()'))).join('');rule='প্রতীক'}if(lv===6){t=a=g.sent()();rule='বাক্য'}
    g.html('<div class="ma-sub">⭐ লেভেল '+bn(lv)+' · '+rule+' · '+bn(n+1)+'/৩ · '+hearts(hp)+'</div><div class="ma-text" id="maT" style="text-align:center">'+esc(t)+'</div>');if(lv!==3)g.q('#maT').dataset.t=t;g.progress(((lv-1)*3+n)/18);
    g.ask({a,raw:1,spaces:/ /.test(a),enter:lv===6,ok:()=>{g.add(10*lv);if(++n>=3){n=0;lv++}next()},bad:()=>{if(!--hp)return g.end(false,'লেভেল '+bn(lv)+'-এ যাত্রা শেষ।');next()}})};next()});

/* ===== ২৬–৩৫ স্পিড ===== */
G('⏱️','60 Second Rush','গুণক বাড়িয়ে স্কোর','ঠিক ৬০ সেকেন্ড। প্রতি ৫টি টানা সঠিক শব্দে গুণক বাড়ে (সর্বোচ্চ ×৫), ভুলে ×১।',{time:[60,60,60]},g=>{
  const next=()=>{const m=Math.min(5,1+(g.combo/5|0));g.html('<div class="ma-sub" style="font-size:26px">×'+bn(m)+' '+'🔥'.repeat(m-1)+'</div><div class="ma-word" id="maT"></div>');
    target(g,g.word(),{ok:w=>{g.add(cps(w).length*Math.min(5,1+(g.combo/5|0)));next()},bad:next})};next()});
G('🔟','10 Second Challenge','১০ সেকেন্ডের তিন দফা','১০ সেকেন্ডে যত পারেন লিখুন। তিন দফার মধ্যে সেরাটিই আপনার স্কোর।',{},g=>{
  const res=[];let n=0;
  const round=()=>{n=0;g.cur=null;g.html('<div class="ma-sub">দফা '+bn(res.length+1)+'/৩ · আগের ফল: '+(res.map(x=>bn(x)).join(', ')||'—')+'</div><button type="button" class="ma-btn main" data-pick="go">▶ দফা শুরু</button>');
    g.q('[data-pick]').onclick=()=>{g.inp.focus();g.html(meter('tm','#2563eb')+'<div class="ma-word" id="maT"></div>');const end=g.t+10000,f=()=>target(g,g.word(),{ok:()=>{n++;f()},bad:f});f();
      g.tick10=()=>setW(g,'tm',(end-g.t)/10000);g.after(10,()=>{g.tick10=null;res.push(n);g.score=Math.max(...res)*10;g.progress(res.length/3);if(res.length===3)return g.end(Math.max(...res)>=g.by(2,4,6),'সেরা দফা: '+bn(Math.max(...res))+'টি শব্দ');round()})}};
  g.frame(()=>g.tick10&&g.tick10());round()});
G('🌩️','Lightning Typing','বিদ্যুতের মতো ঝলক','শব্দ অল্পক্ষণ দেখা যায়, তারপর মিলিয়ে যায়। মনে করে লিখুন।',{},g=>{
  let n=0,hp=4;const next=()=>{if(n>=20)return g.end(true,'বিদ্যুৎগতির আঙুল!');const w=g.word();n++;g.progress((n-1)/20);g.show(w,'⚡ '+bn(n)+'/২০ · '+hearts(hp));
    const t=g.after(g.by(1.4,.9,.55),()=>{const e=g.q('[data-t]');if(e){delete e.dataset.t;e.textContent='⚡⚡⚡'}});
    g.ask({a:w,raw:1,ok:()=>{g.cancel(t);g.add(20);next()},bad:()=>{g.cancel(t);if(!--hp)return g.end(false,'ঝলক ধরা গেল না।');g.say('শব্দটি ছিল: '+w,'bad');next()}})};next()});
G('🔫','Rapid Fire Words','কনভেয়ার থামে না','শব্দ নিজের গতিতে বদলে যায়, আপনি লিখুন বা না লিখুন। ৩০টির মধ্যে কয়টি ধরতে পারেন?',{},g=>{
  let n=0,hit=0,tm;const gap=g.by(3.8,2.9,2.2),q=[g.word(),g.word(),g.word()];
  const next=()=>{g.cancel(tm);if(n>=30)return g.end(hit>=18,bn(hit)+'/৩০টি শব্দ ধরেছেন');const w=q.shift();q.push(g.word());n++;g.progress((n-1)/30);
    g.html('<div class="ma-row"><span class="ma-tile on ma-word">'+esc(w)+'</span>'+q.map((x,i)=>'<span class="ma-tile" style="opacity:'+(.7-i*.2)+'">'+esc(x)+'</span>').join('')+'</div><div class="ma-sub">ধরেছেন '+bn(hit)+' · মিস '+bn(n-1-hit)+'</div>');
    g.ask({a:w,raw:1,ok:()=>{hit++;g.add(10);next()},bad:()=>g.say('আবার!','bad')});tm=g.after(gap,next)};next()});
G('🔁','One Key Challenge','এক কী, বদলে যায় হঠাৎ','দেখানো অক্ষরটি যতবার পারেন চাপুন। রং ও অক্ষর বদলালে সঙ্গে সঙ্গে নতুনটি ধরুন। শুধু সঠিক চাপ গোনা হয়।',{time:[30,30,30]},g=>{
  const keys=deck(g.en?cps('fjdkslarueiwo'):cps('কতনরমলসবপদ'));let k=keys(),n=0,streak=0;
  const draw=()=>g.html('<div class="ma-word" style="font-size:96px;color:hsl('+rnd(360)+' 70% 50%)">'+k+'</div><div class="ma-sub">সঠিক চাপ: '+bn(n)+'</div>');
  const change=()=>{k=keys();draw();ask();g.after(g.by(7,5,3),change)};
  const ask=()=>g.ask({a:k,raw:1,ok:()=>{n++;g.add(1+(++streak/10|0));g.q('.ma-sub').textContent='সঠিক চাপ: '+bn(n);ask()},bad:()=>{streak=0;g.add(-3)}});
  draw();ask();g.after(g.by(7,5,3),change)});
G('🚦','Reaction Test','সংকেত এলেই টাইপ করুন','লাল বাতি জ্বললে অপেক্ষা করুন। সবুজে শব্দ আসবে, প্রতিক্রিয়ার সময় মাপা হবে। আগে টাইপ করলে জরিমানা।',{},g=>{
  const times=[];let n=0,from=0,early=false;
  const next=()=>{if(n>=8){const avg=times.length?times.reduce((a,b)=>a+b)/times.length:0;return g.end(times.length>=5,'গড় প্রতিক্রিয়া: '+bn(avg.toFixed(2))+' সেকেন্ড')}
    n++;early=false;g.progress((n-1)/8);g.cur=null;g.html('<div style="font-size:70px">🔴</div><div class="ma-sub">অপেক্ষা করুন… '+bn(n)+'/৮</div>');
    g.after(1+Math.random()*g.by(1.5,2.5,3.5),()=>{if(g.inp.value){early=true;g.add(-10);g.wrong++}const w=g.word();g.html('<div style="font-size:50px">🟢</div><div class="ma-word" id="maT"></div>');from=g.t;
      target(g,w,{ok:()=>{const s=(g.t-from)/1000;times.push(s);g.add(Math.max(5,100-s*20));next();g.say((early?'আগেভাগে টাইপের জরিমানা। ':'')+bn(s.toFixed(2))+' সেকেন্ড','good')},bad:next})})};next()});
G('🪜','Speed Ladder','ধাপে ধাপে গতি বাড়ে','প্রতিটি ধাপে ৩টি শব্দ, আর প্রয়োজনীয় WPM আগের ধাপের চেয়ে ৫ বেশি। সময়ে না পারলে পড়ে যাবেন।',{},g=>{
  let rung=0,n=0,left=0,full=1,slip=0;const base=g.by(8,15,25);
  g.html('<div class="ma-sub" id="rg"></div>'+meter('rt','#8b5cf6')+'<div class="ma-word" id="maT"></div>');
  const next=()=>{const need=base+rung*5,w=g.word();full=left=(cps(w).length+1)/5/need*60+2;g.q('#rg').textContent='🪜 ধাপ '+bn(rung+1)+' · লক্ষ্য '+bn(need)+' WPM · পিছলে যাওয়া '+bn(slip)+'/৩';
    target(g,w,{ok:()=>{g.add(10+rung*3);if(++n>=3){n=0;rung++;g.progress(rung/10);if(rung>=10)return g.end(true,'মইয়ের চূড়ায়!')}next()},bad:()=>fail()})};
  const fail=()=>{if(++slip>=3)return g.end(false,bn(rung)+'টি ধাপ উঠেছেন।');n=0;next()};
  g.frame(dt=>{left-=dt;setW(g,'rt',left/full);if(left<=0)fail()});next()});
G('🔥','Combo Typing','কম্বো ধরে রাখুন','টানা সঠিক শব্দে কম্বো ও পয়েন্ট বাড়ে। বেশি দেরি করলে বা ভুল করলে কম্বো শূন্য।',{time:[75,60,50]},g=>{
  let c=0,left=0;const win=g.by(6,4.5,3.5);
  g.html('<div class="ma-word" id="cb">COMBO ০</div>'+meter('ct','#ef4444')+'<div class="ma-word" id="maT"></div>');
  const set=v=>{c=v;const e=g.q('#cb');e.textContent='COMBO '+bn(c);e.style.fontSize=Math.min(64,28+c*2)+'px'};
  const next=()=>target(g,g.word(),{ok:()=>{set(c+1);left=win;g.add(5*c);next()},bad:()=>{set(0);left=0;next()}});
  g.frame(dt=>{if(c){left-=dt;setW(g,'ct',left/win);if(left<=0)set(0)}});next()});
G('💎','Perfect Streak','নিখুঁত ধারাবাহিকতা','একটি ভুলেই ধারা ভেঙে শূন্য। লক্ষ্যমাত্রার টানা ধারা গড়লে জয়। স্কোর = সবচেয়ে লম্বা ধারা।',{time:[150,120,100]},g=>{
  const goal=g.by(10,15,20);let s=0,max=0;g.timeUp=()=>g.end(false,'সেরা ধারা: '+bn(max));
  const next=()=>{g.html('<div class="ma-row">'+Array.from({length:goal},(_,i)=>'<span style="font-size:22px">'+(i<s?'💎':'▫️')+'</span>').join('')+'</div><div class="ma-word" id="maT"></div>');g.progress(s/goal);
    target(g,g.word(),{strict:true,ok:()=>{s++;max=Math.max(max,s);g.score=max*20;if(s>=goal)return g.end(true,'নিখুঁত ধারা সম্পন্ন!');next()},bad:()=>{s=0;next()}})};next()});
G('☠️','Sudden Death','একটি ভুলেই শেষ','প্রতিটি শব্দের জন্য সময় বাঁধা। একটি ভুল বা সময় ফুরালেই রাউন্ড শেষ।',{},g=>{
  let n=0,left=0,full=1;g.html('<div class="ma-sub" id="sd"></div>'+meter('dt','#111827')+'<div class="ma-word" id="maT"></div>');
  const next=()=>{const w=g.word();full=left=Math.max(2.5,cps(w).length*g.by(.9,.65,.5)+2.5-n*.05);g.q('#sd').textContent='☠️ টিকে আছেন: '+bn(n);
    target(g,w,{strict:true,ok:()=>{n++;g.add(10+n);g.progress(n/50);if(n>=50)return g.end(true,'৫০টি শব্দ নিখুঁতভাবে টিকে গেছেন!');next()},bad:()=>g.end(false,'ভুল! '+bn(n)+'টি শব্দ টিকেছিলেন।')})};
  g.frame(dt=>{left-=dt;setW(g,'dt',left/full);if(left<=0)g.end(false,'সময় শেষ! '+bn(n)+'টি শব্দ টিকেছিলেন।')});next()});

/* ===== ৩৬–৪৫ পাজল ===== */
G('🔀','Word Scramble','এলোমেলো অক্ষর সাজান','অক্ষরগুলো সাজিয়ে শব্দটি লিখুন। 💡 ইঙ্গিত নিলে প্রথম অক্ষর দেখাবে, তবে পয়েন্ট কমবে।',{time:[120,100,80]},g=>{
  const next=()=>{let w;do w=g.word();while(clusters(w).length<g.by(2,3,4)||new Set(clusters(w)).size<2);const c=clusters(w);let s;do s=shuffle(c);while(s.join('')===w);let hint=false;
    g.html('<div class="ma-row">'+s.map(x=>'<span class="ma-tile ma-pop">'+esc(x)+'</span>').join('')+'</div><button type="button" class="ma-btn" data-pick="h">💡 ইঙ্গিত (−৫)</button><div class="ma-sub" id="hn"></div>');
    g.q('[data-pick]').onclick=()=>{hint=true;g.q('#hn').textContent='শুরু: '+c[0];g.inp.focus()};
    const ok=BANK[g.lang].flat().filter(v=>clusters(v).sort().join('|')===[...c].sort().join('|'));
    g.ask({a:ok,raw:1,ok:()=>{g.add(c.length*5-(hint?5:0));next()},bad:()=>g.say('হয়নি, আবার চেষ্টা করুন','bad')})};next()});
G('✏️','Crossword Typing','ছক ভরাট করুন','নম্বর দেওয়া সূত্রগুলোর উত্তর যেকোনো ক্রমে লিখুন। সঠিক হলে ছকে বসে যাবে।',{},g=>{
  const src=g.en?P('river:flows to the sea;rose:a flower with thorns;sun:gives daylight;tiger:striped big cat;tree:has leaves;rain:falls from clouds;moon:seen at night;egg:laid by a hen;school:place to learn;lamp:gives light;nest:home of a bird;orange:citrus fruit'):P('আকাশ:মাথার ওপরের নীল;কাক:কালো পাখি;শহর:গ্রাম নয়;কলম:লেখার জিনিস;মানুষ:দুই পায়ে চলা বুদ্ধিমান প্রাণী;নদী:সাগরে মেশে;বাগান:ফুলের জায়গা;দরজা:ঘরে ঢোকার পথ;পাহাড়:উঁচু ভূমি;সকাল:দিনের শুরু;আনারস:কাঁটাওয়ালা ফল;বাতাস:দেখা যায় না, গায়ে লাগে');
  let grid,placed;const k=(x,y)=>x+','+y,want=g.by(4,5,6);
  for(let tries=0;tries<80;tries++){grid=new Map();placed=[];
    for(const[w,clue]of shuffle(src)){const c=clusters(w);if(placed.length>=want)break;
      const put=(x,y,dx,dy)=>{if(grid.has(k(x-dx,y-dy))||grid.has(k(x+dx*c.length,y+dy*c.length)))return false;let cross=0;
        for(let i=0;i<c.length;i++){const px=x+dx*i,py=y+dy*i,old=grid.get(k(px,py));if(old){if(old!==c[i])return false;cross++}else if(grid.has(k(px+dy,py+dx))||grid.has(k(px-dy,py-dx)))return false}
        const xs=[...grid.keys()].map(s=>+s.split(',')[0]).concat(x,x+dx*(c.length-1));if(Math.max(...xs)-Math.min(...xs)>8||(placed.length&&!cross))return false;
        c.forEach((ch,i)=>grid.set(k(x+dx*i,y+dy*i),ch));placed.push({w,clue,x,y,dx,dy,done:false});return true};
      if(!placed.length){put(0,0,1,0);continue}
      search:for(const p of shuffle(placed)){const pc=clusters(p.w);for(let i=0;i<pc.length;i++)for(let j=0;j<c.length;j++)if(pc[i]===c[j]){const dx=p.dy,dy=p.dx;if(put(p.x+p.dx*i-dx*j,p.y+p.dy*i-dy*j,dx,dy))break search}}}
    if(placed.length>=Math.min(want,4))break}
  const pts=[...grid.keys()].map(s=>s.split(',').map(Number)),x0=Math.min(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),W=Math.max(...pts.map(p=>p[0]))-x0+1,H=Math.max(...pts.map(p=>p[1]))-y0+1;
  const draw=()=>{const fill=new Map();placed.filter(p=>p.done).forEach(p=>clusters(p.w).forEach((c,i)=>fill.set(k(p.x+p.dx*i,p.y+p.dy*i),c)));
    const nums=new Map();placed.forEach((p,i)=>nums.set(k(p.x,p.y),(nums.get(k(p.x,p.y))||[]).concat(bn(i+1))));
    let h='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const key=k(x+x0,y+y0);h+=grid.has(key)?'<span class="ma-tile '+(fill.has(key)?'done':'')+'" style="min-width:0;min-height:32px;padding:0;position:relative">'+(fill.get(key)||'')+'<sup style="position:absolute;left:2px;top:6px;font-size:9px">'+(nums.get(key)||[]).join(',')+'</sup></span>':'<span></span>'}
    g.html('<div class="ma-board" style="grid-template-columns:repeat('+W+',minmax(0,36px))">'+h+'</div><div class="ma-text" style="font-size:14px">'+placed.map((p,i)=>'<div style="'+(p.done?'opacity:.4':'')+'">'+bn(i+1)+'. '+p.clue+' '+(p.dx?'→':'↓')+' ('+bn(clusters(p.w).length)+')</div>').join('')+'</div>')};
  const ask=()=>g.ask({a:placed.filter(p=>!p.done).map(p=>p.w),raw:1,ok:w=>{placed.find(p=>p.w===w).done=true;g.add(20);draw();const d=placed.filter(p=>p.done).length;g.progress(d/placed.length);if(d===placed.length)return g.end(true,'ছক সম্পূর্ণ!');ask()},bad:()=>g.add(-2)});draw();ask()});
G('❓','Word Riddle','ধাঁধার উত্তর','ধাঁধা পড়ে উত্তর লিখুন। ভুল হলে একটি করে অক্ষর প্রকাশ পায়; যত কম ইঙ্গিত, তত বেশি পয়েন্ট।',{},g=>{
  const r=deck(RID[g.lang]);let n=0;const total=g.by(5,7,9);
  const next=()=>{if(n>=total)return g.end(true,'সব ধাঁধা শেষ!');const[q,a]=r(),c=clusters(a.split('|')[0]);let open=0;n++;g.progress((n-1)/total);
    const draw=()=>g.html('<div class="ma-sub">ধাঁধা '+bn(n)+'</div><div class="ma-text">🤔 '+q+'</div><div class="ma-row">'+c.map((x,i)=>'<span class="ma-tile">'+(i<open?x:'•')+'</span>').join('')+'</div>');
    draw();g.ask({a,spaces:true,ok:()=>{g.add(30-open*7);next()},bad:()=>{if(++open>=Math.min(c.length,4)){g.say('উত্তর: '+c.join(''),'bad');return next()}draw()}})};next()});
G('🔤','Anagram Master','একই অক্ষরে অনেক শব্দ','দেওয়া অক্ষরগুলো দিয়ে যত বেশি অর্থপূর্ণ শব্দ পারেন বানান (Enter বা Space দিন)। লম্বা শব্দে বেশি পয়েন্ট।',{time:[120,100,80]},g=>{
  const set=pick(ANAG.filter(s=>g.en?s.en:s.bn)),letters=g.en?cps(set.en):set.bn,found=new Set();
  const draw=()=>g.html('<div class="ma-row">'+shuffle(letters).map(x=>'<span class="ma-tile">'+x+'</span>').join('')+'</div><div class="ma-sub">পাওয়া গেছে '+bn(found.size)+'/'+bn(set.w.length)+'</div><div class="ma-row">'+[...found].map(w=>'<span class="ma-chip">'+w+'</span>').join('')+'</div>');
  const ask=()=>g.ask({a:[],free:t=>set.w.some(w=>norm(w)===t)&&!found.has(t),ok:(h,t)=>{found.add(t);g.add(cps(t).length**2);draw();g.progress(found.size/set.w.length);if(found.size===set.w.length)return g.end(true,'সব শব্দ খুঁজে পেয়েছেন!');ask()},bad:t=>g.say(found.has(t)?'আগেই লিখেছেন':'তালিকায় নেই','bad')});draw();ask()});
G('🔗','Word Chain','কম্পিউটারের সঙ্গে শব্দশৃঙ্খল','আগের শব্দের শেষ অক্ষর (কার বাদে) দিয়ে নতুন শব্দ লিখে Space/Enter দিন। কম্পিউটার পাল্টা শব্দ দেবে।',{time:[150,120,100]},g=>{
  const extra=g.en?'egg goat tiger rat top pen net ant tea ear rose elephant table lion nose eye yard dog game end door road day yellow water river rain nest tree east toy year rabbit train nail lamp pot king gold duck kite sun not name move hand day':'কলম মাথা থালা লতা তারা রস সকাল লাউ উট টাকা কাক কান নদী দাম মাছ ছাতা তাল লাল নাক কলা লোক ফল লবণ নল লাঠি ঠোঁট টব বই ইট টগর রথ থানা নখ খাম মজা জল';
  const dict=[...new Set(BANK[g.lang].flat().concat(S(extra)))];
  const letters=w=>w.normalize('NFC').match(g.en?/[a-z]/gi:/[\u0985-\u09B9\u09CE\u09DC-\u09DF]\u09BC?/g)||[''];
  const first=w=>letters(w)[0],tail=w=>{const l=letters(w),x=l[l.length-1];return x==='\u09CE'?'\u09A4':x};
  const used=new Set(),chain=[];
  /* প্রথম অক্ষর ও বানান অনুযায়ী আগেই সূচি — বড় ভান্ডারেও দ্রুত */
  const byFirst=new Map(),byNorm=new Map();for(const w of dict){const f=first(w);(byFirst.get(f)||byFirst.set(f,[]).get(f)).push(w);byNorm.set(norm(w),w)}
  const can=ch=>(byFirst.get(ch)||[]).filter(w=>!used.has(w));
  const start=()=>{const free=shuffle(dict),w=free.find(w=>!used.has(w)&&(byFirst.get(tail(w))||[]).some(x=>x!==w&&!used.has(x)));if(!w)return null;used.add(w);chain.push('🤖 '+w);return w};
  /* শব্দ ফুরালে খেলা শেষ */
  const fresh=()=>{const w=start();if(w===null){g.end(true,'অভিধানের শব্দ ফুরিয়ে গেছে, আপনি জয়ী!');return false}need=tail(w);return true};
  let need;const draw=()=>g.html('<div class="ma-sub">এই অক্ষর দিয়ে শুরু করুন</div><div class="ma-word">'+need+'</div><div class="ma-row">'+chain.slice(-8).map(w=>'<span class="ma-chip">'+w+'</span>').join('')+'</div><button type="button" class="ma-btn" data-pick="s">⏭ আটকে গেছি (−১০)</button><div class="ma-sub">উদাহরণ অভিধানে '+bn(can(need).length)+'টি শব্দ বাকি</div>');
  const turn=()=>{draw();g.q('[data-pick]').onclick=()=>{g.add(-10);if(!fresh())return;turn();g.inp.focus()};
    g.ask({a:[],free:t=>first(t)===need&&!used.has(t)&&byNorm.has(t),ok:(h,t)=>{const w=byNorm.get(t);used.add(w);chain.push('🧑 '+w);g.add(10+cps(w).length);const opts=can(tail(w));
        if(opts.length){const r=pick(opts);used.add(r);chain.push('🤖 '+r);need=tail(r)}else if(!fresh())return;if(!can(need).length&&!fresh())return;g.progress(chain.length/30);turn()},
      bad:t=>g.say(first(t)!==need?'“'+need+'” দিয়ে শুরু হতে হবে':used.has(t)?'আগেই ব্যবহৃত':'গেমের অভিধানে নেই','bad')})};
  if(fresh())turn()});
G('🕳️','Missing Word','বাক্যের ফাঁকা পূরণ','বাক্যের ফাঁকা জায়গার শব্দটি লিখুন। সঠিক হলে পুরো বাক্য গড়ে ওঠে।',{time:[150,110,75]},g=>{
  const d=deck(BLANK[g.lang]);let n=0,hp=g.by(4,3,2);const total=g.by(5,7,9);g.timeUp=()=>g.end(false,'সময় শেষ!');
  const next=prev=>{if(n>=total)return g.end(true,'সব বাক্য পূর্ণ!');const[q,a]=d();n++;g.progress((n-1)/total);
    g.html((prev?'<div class="ma-sub ma-ok">✔ '+prev+'</div>':'')+'<div class="ma-text">'+q+'</div><div class="ma-sub">'+hearts(hp)+'</div>');
    g.ask({a,spaces:true,ci:true,ok:h=>{g.add(20);next(q.replace('___',h))},bad:()=>{if(!--hp)return g.end(false,'ফাঁকা রয়ে গেল।');g.say('আবার ভাবুন','bad');g.q('.ma-sub:last-child').textContent=hearts(hp)}})};next()});
G('🃏','Word Match','অর্থের সঙ্গে শব্দ মেলান','পাঁচটি শব্দ ও পাঁচটি অর্থ। হাইলাইট করা অর্থের শব্দটি লিখুন; মিলে গেলে জোড়া সরে যায়। দুই বোর্ড।',{time:[180,150,120]},g=>{
  const all=shuffle(MEAN[g.lang]);let board=0,left,words;
  const load=()=>{const set=all.slice(board*5,board*5+5);left=shuffle(set);words=shuffle(set.map(x=>x[1]));next()};
  const next=()=>{if(!left.length){if(++board>=2)return g.end(true,'সব জোড়া মিলেছে!');return load()}const[m,w]=left[0];
    g.html('<div class="ma-row">'+words.map(x=>'<span class="ma-tile '+(left.some(y=>y[1]===x)?'':'done')+'">'+x+'</span>').join('')+'</div>'+left.map((x,i)=>'<div class="ma-text" style="'+(i?'opacity:.45;font-size:14px;padding:6px':'border:2px solid #16986b')+'">'+x[0]+'</div>').join(''));g.progress((board*5+5-left.length)/10);
    g.ask({a:w,raw:1,ok:()=>{left.shift();g.add(20);next()},bad:()=>{g.add(-5);left.push(left.shift());next()}})};load()});
G('🦓','Odd Word Out','বেমানান শব্দটি চিনুন','চারটি শব্দের যেটি দলের সঙ্গে মেলে না, সেটি লিখুন। দ্রুত উত্তরে বেশি পয়েন্ট।',{},g=>{
  const d=deck(ODD[g.lang]);let n=0,from=0;
  const next=()=>{if(n>=8)return g.end(true,'পর্যবেক্ষণ শেষ!');const w=d().split(' '),odd=w[3];n++;from=g.t;g.progress((n-1)/8);
    g.html('<div class="ma-sub">কোনটি আলাদা?</div><div class="ma-row">'+shuffle(w).map(x=>'<span class="ma-tile">'+x+'</span>').join('')+'</div>');
    g.ask({a:odd,raw:1,ci:true,ok:()=>{g.add(Math.max(10,40-(g.t-from)/g.by(500,350,250)));next()},bad:()=>{g.say('উত্তর: '+odd,'bad');next()}})};next()});
G('🪞','Reverse Typing','শব্দ উল্টো করে লিখুন','দৃশ্যমান অক্ষরগুলো শেষ থেকে শুরুতে সাজিয়ে লিখুন (কার ও যুক্তাক্ষর একসঙ্গে থাকে)।',{time:[90,80,70]},g=>{
  const next=()=>{const w=g.d===2?g.word()+' '+g.word():g.word(),r=clusters(w).reverse().join('');
    g.html('<div class="ma-word" style="transform:scaleX(-1)">'+esc(w)+'</div><div class="ma-sub">আয়নায় দেখা শব্দটি — উল্টো ক্রমে লিখুন</div>');
    g.ask({a:r,raw:1,spaces:g.d===2,ok:()=>{g.add(cps(w).length*4);next()},bad:()=>{g.say('উত্তর: '+r,'bad');next()}})};next()});
G('🕵','Secret Code','সংকেত ভেঙে শব্দ বের করুন','প্রতিটি চিহ্ন একটি অক্ষর বোঝায়। তালিকা দেখে গোপন শব্দটি লিখুন।',{},g=>{
  let n=0;const total=g.by(6,8,10),syms=cps('★●▲■◆♣♥♠☀☂✿✦☘♫⚑☯✚⬟');
  const next=()=>{if(n>=total)return g.end(true,'সব সংকেত ভেঙেছেন!');let w;do w=g.word();while(clusters(w).length<g.by(2,3,4));const c=clusters(w),u=[...new Set(c)],m=shuffle(syms),decoy=[];
    while(decoy.length<g.by(0,2,5)){const x=pick(clusters(g.word()));if(!u.includes(x)&&!decoy.includes(x))decoy.push(x)}
    const legend=shuffle(u.concat(decoy));n++;g.progress((n-1)/total);
    g.html('<div class="ma-word">'+c.map(x=>m[legend.indexOf(x)]).join(' ')+'</div><div class="ma-row">'+legend.map((x,i)=>'<span class="ma-chip">'+m[i]+' = '+x+'</span>').join('')+'</div>');
    g.ask({a:w,raw:1,ok:()=>{g.add(c.length*6);next()},bad:()=>g.say('সংকেত আবার দেখুন','bad')})};next()});

/* ===== ৪৬–৫৫ মজা ===== */
G('😀','Emoji Typing','ছবি দেখে নাম লিখুন','ইমোজিটি কী, লিখুন। না পারলে ⏭ দিয়ে বাদ দিন।',{time:[90,70,55]},g=>{
  const d=deck(EMOJI[g.lang]);const next=()=>{const[e,a]=d();g.html('<div class="ma-pop" style="font-size:96px">'+e+'</div><button type="button" class="ma-btn" data-pick="s">⏭ বাদ দিন</button>');
    g.q('[data-pick]').onclick=()=>{g.wrong++;g.say('ছিল: '+a.split('|')[0],'bad');next();g.inp.focus()};g.ask({a,ci:true,ok:()=>{g.add(10);next()},bad:()=>g.say('আবার চেষ্টা করুন','bad')})};next()});
G('🤪','Funny Words','লাফানো মজার শব্দ','মজার শব্দটি অদ্ভুতভাবে কাত হয়ে থাকবে। প্রতি শব্দে রং ও ভঙ্গি বদলায়; ১৫টি শেষ করুন।',{},g=>{
  const d=deck(FUNNY[g.lang]);let n=0;const next=()=>{if(n>=15)return g.end(true,'হাসতে হাসতে শেষ!');const w=d();n++;g.progress((n-1)/15);
    g.html('<div style="font-size:40px">'+pick(['🤪','🥳','🐸','🤡','🦄'])+'</div><div style="transform:rotate('+(rnd(g.by(12,24,40))-g.by(6,12,20))+'deg);color:hsl('+rnd(360)+' 70% 48%)" class="ma-word ma-pop" data-t="'+w+'">'+w+'</div>');
    g.ask({a:w,raw:1,ok:()=>{g.add(cps(w).length*3);next()},bad:next})};next()});
G('🦁','Animal Typing','মনে করে প্রাণীর নাম','কোনো তালিকা দেখানো হবে না। যত প্রাণীর নাম মনে পড়ে লিখে Space/Enter দিন। একই নাম দুবার নয়।',{time:[90,75,60]},g=>{
  const found=[];const draw=()=>g.html('<div style="font-size:52px">🦁🐘🦌</div><div class="ma-sub">পাওয়া প্রাণী: '+bn(found.length)+'</div><div class="ma-row">'+found.map(w=>'<span class="ma-chip ma-pop">🐾 '+w+'</span>').join('')+'</div>');
  const ask=()=>g.ask({a:[],ci:true,free:t=>ANIMAL[g.lang].some(w=>norm(w)===t.toLowerCase())&&!found.includes(t.toLowerCase()),ok:(h,t)=>{found.push(t.toLowerCase());g.add(10);draw();ask()},bad:t=>g.say(found.includes(t.toLowerCase())?'আগেই বলেছেন':'এই নামটি তালিকায় নেই','bad')});draw();ask()});
G('🍛','Food Typing','রেস্তোরাঁর অর্ডার সামলান','প্রতিটি ক্রেতার অর্ডারের খাবারগুলো ক্রমানুসারে লিখে পরিবেশন করুন, তাঁর ধৈর্য ফুরানোর আগে।',{},g=>{
  const d=deck(FOOD[g.lang]);let served=0,lost=0,pat=1,order=[],i=0;const size=g.by(2,3,4),time=g.by(20,18,16);
  const draw=()=>g.html('<div style="font-size:50px">'+pick(['👨','👩','👴','👧'])+'💬</div><div class="ma-sub">পরিবেশন '+bn(served)+'/৬ · হারানো ক্রেতা '+bn(lost)+'/৩</div>'+meter('pt','#f59e0b')+'<div class="ma-row">'+order.map((f,k)=>'<span class="ma-tile '+(k<i?'done':k===i?'on':'')+'">'+f+'</span>').join('')+'</div>');
  const item=()=>g.ask({a:order[i],raw:1,ok:()=>{g.add(10);if(++i>=order.length){served++;g.add(pat*40);g.progress(served/6);if(served>=6)return g.end(true,'রেস্তোরাঁ জমজমাট!');return cust()}draw();item()},bad:()=>pat-=.1});
  const cust=()=>{order=[];while(order.length<size){const f=d();if(!order.includes(f))order.push(f)}i=0;pat=1;draw();item()};
  g.frame(dt=>{pat-=dt/time;setW(g,'pt',pat);if(pat<=0){if(++lost>=3)return g.end(false,'ক্রেতারা চলে গেলেন।');cust()}});cust()});
G('🎬','Movie Dialogue Typing','সিনেমার সংলাপ','দৃশ্যের সাবটাইটেল হিসেবে সংলাপ হুবহু লিখে Enter দিন। এগুলো এই গেমের জন্য লেখা মৌলিক সংলাপ।',{},g=>{
  let i=0;const lines=DIALOG[g.lang],total=g.by(4,5,7);
  const next=()=>{if(i>=total)return g.end(true,'🎬 কাট! দৃশ্য সফল।');const[who,line]=lines[i];g.progress(i/total);
    g.html('<div style="background:#000;color:#fff;border-radius:12px;padding:26px 12px"><div style="font-size:48px">'+(i%2?'🧑‍🤝‍🧑':'🎭')+'</div><div>দৃশ্য '+bn(i+1)+' · '+who+'</div></div><div class="ma-text" id="maT" style="text-align:center"></div>');
    target(g,line,{enter:true,spaces:true,ok:()=>{i++;g.add(cps(line).length);next()},bad:()=>{g.say('রিটেক! আবার বলুন','bad');next()}})};next()});
G('👅','Tongue Twister','জিভ-জড়ানো বাক্য, বারবার','একই বাক্য টানা কয়েকবার লিখতে হবে, প্রতিবার আগের চেয়ে দ্রুত হলে বোনাস।',{},g=>{
  const d=deck(TWIST[g.lang]);let s=0,rep=0,t,from,prev=0;const reps=g.by(2,3,4);
  const next=()=>{if(rep>=reps){rep=0;s++;prev=0}if(s>=3)return g.end(true,'জিভ নয়, আঙুল জিতেছে!');if(!rep)t=d();from=g.t;g.progress((s*reps+rep)/(3*reps));
    g.html('<div class="ma-sub">👅 '+bn(rep+1)+'/'+bn(reps)+' বার'+(prev?' · আগের সময় '+bn(prev.toFixed(1))+' সে.':'')+'</div><div class="ma-text" id="maT"></div>');
    target(g,t,{enter:true,spaces:true,ok:()=>{const x=(g.t-from)/1000;g.add(30+(prev&&x<prev?25:0));prev=x;rep++;next()},bad:()=>next()})};next()});
G('🐢','Funny Sentence Race','কচ্ছপকে হারান','প্রতিটি মজার বাক্যে একটি কচ্ছপ দৌড়ায়। কচ্ছপ পৌঁছানোর আগে বাক্যটি শেষ করুন।',{},g=>{
  const d=deck(FSENT[g.lang]);let n=0,win=0,pos=0,len=1,t;
  const next=()=>{if(n>=5)return g.end(win>=3,'আপনি '+bn(win)+' — কচ্ছপ '+bn(n-win));t=d();n++;pos=0;len=cps(t).length/g.by(1.1,1.8,2.8)+3;
    g.html('<div class="ma-sub">দৌড় '+bn(n)+'/৫ · জয় '+bn(win)+'</div><div class="ma-lane"><span id="tt" style="bottom:0">'+sprite('turtle','',46)+'</span><span style="right:0">🏁</span></div><div class="ma-text" id="maT"></div>');g.progress((n-1)/5);
    target(g,t,{enter:true,spaces:true,ok:()=>{win++;g.add(40);next()},bad:()=>g.say('ভুল আছে, আবার লিখুন','bad')})};
  g.frame(dt=>{pos+=dt/len;const e=g.q('#tt');if(e)e.style.left=Math.min(1,pos)*85+'%';if(pos>=1){g.say('কচ্ছপ জিতে গেল!','bad');next()}});next()});
G('🎨','Color Typing','রঙের ধাঁধা: লেখা নয়, রং বলুন','শব্দে যা-ই লেখা থাক, অক্ষরগুলো যে রঙে আঁকা সেই রঙের নাম লিখুন।',{time:[75,60,45]},g=>{
  const names=COLORS.slice(0,g.by(4,6,8)),ix=g.en?1:0;
  const next=()=>{const ink=pick(names);let w=pick(names);if(g.d&&w===ink)w=names[(names.indexOf(w)+1)%names.length];
    g.html('<div class="ma-word ma-pop" style="font-size:64px;color:'+ink[2]+';background:#fff;border-radius:14px">'+w[ix]+'</div><div class="ma-row">'+names.map(c=>'<span class="ma-chip">'+c[ix]+'</span>').join('')+'</div>');
    g.ask({a:ink[ix],raw:1,ok:()=>{g.add(10+Math.min(15,g.combo));next()},bad:()=>{g.add(-5);next()}})};next()});
G('🤖','Emoji Reaction Race','বটের আগে অনুভূতি লিখুন','ইমোজি দেখে অনুভূতি লিখুন। বটও ভাবছে; সে আগে পারলে পয়েন্ট তার। ৭ পয়েন্টে জয়।',{},g=>{
  const d=deck(FEEL[g.lang]);let me=0,bot=0,left=0,full=1,ans='';
  const next=()=>{if(me>=7||bot>=7)return g.end(me>bot,'আপনি '+bn(me)+' : বট '+bn(bot));const[e,a]=d();ans=a.split('|')[0];full=left=g.by(8,5.5,4)+Math.random()*2;
    g.html('<div class="ma-sub">🧑 '+bn(me)+' — '+bn(bot)+' 🤖</div><div class="ma-pop" style="font-size:80px">'+e+'</div><div class="ma-sub">বট ভাবছে…</div>'+meter('bt','#64748b'));g.progress(me/7);
    g.ask({a,ci:true,ok:()=>{me++;g.add(15+left*3);next()},bad:()=>g.say('আবার!','bad')})};
  g.frame(dt=>{left-=dt;setW(g,'bt',1-left/full);if(left<=0){bot++;g.say('বট বলল: '+ans,'bad');next()}});next()});
G('🎉','Random Word Party','প্রতি রাউন্ডে নতুন নিয়ম','নিয়ম মন দিয়ে পড়ুন: কখনো দুইবার, কখনো শুধু প্রথম অক্ষর, কখনো অক্ষর গোনা, কখনো দুই শব্দের বড়টি।',{time:[120,100,80]},g=>{
  const next=()=>{const w=g.word(),v=g.word(),c=clusters(w),rules=[['যেমন আছে লিখুন',w,w],['দুইবার লিখুন (মাঝে ফাঁকা)',w,w+' '+w],['শুধু প্রথম অক্ষরটি',w,c[0]],['কয়টি অক্ষর? সংখ্যায়',w,String(c.length)],['দুটির মধ্যে যেটি বড়',w+'  •  '+v,cps(v).length>cps(w).length?v:w],['শব্দ দুটি অদলবদল করে',w+' '+v,v+' '+w]];
    let r=pick(g.d?rules:rules.slice(0,4));if(r[0].startsWith('দুটির')&&cps(v).length===cps(w).length)r=rules[0];
    g.html('<div class="ma-chip ma-pop">🎉 '+r[0]+'</div><div class="ma-word">'+esc(r[1])+'</div>');g.ask({a:r[2],raw:1,spaces:r[2].includes(' '),ok:()=>{g.add(15);next()},bad:next})};next()});

/* ===== ৫৬–৬৫ শিক্ষামূলক ===== */
G('📖','Bangla Vocabulary','এক কথায় প্রকাশ শিখুন','অর্থ পড়ে এক কথার শব্দটি লিখুন। ভুল হলে শব্দটি দেখে দেখে লিখে শিখে নিন।',{lang:'bn'},g=>{
  const d=deck(MEAN.bn);let n=0;const learned=[];
  const next=()=>{if(n>=g.by(5,7,10))return g.end(true,bn(learned.length)+'টি শব্দ অনুশীলন করলেন');const[m,w]=d();n++;g.progress((n-1)/g.by(5,7,10));
    g.html('<div class="ma-text">📖 '+m+'</div><div class="ma-sub">'+(g.d?'':'প্রথম অক্ষর: '+clusters(w)[0])+'</div>');
    g.ask({a:w,raw:1,ok:()=>{learned.push(w);g.add(20);next()},bad:()=>{g.prompt(w,{ok:()=>{learned.push(w);g.add(5);next()}},'দেখে লিখে শিখুন: '+m)}})};next()});
G('🇬🇧','English Vocabulary','অর্থ থেকে ইংরেজি শব্দ','অর্থ পড়ে ইংরেজি শব্দ লিখুন। ঘরগুলো অক্ষরসংখ্যা দেখায়; টাইপের সঙ্গে সঙ্গে ঘর ভরে।',{lang:'en'},g=>{
  const d=deck(MEAN.en);let n=0;const total=g.by(5,7,10);
  const next=()=>{if(n>=total)return g.end(true,'Vocabulary complete!');const[m,w]=d();n++;g.progress((n-1)/total);
    const draw=t=>{const b=g.q('#bx');if(b)b.innerHTML=cps(w).map((c,i)=>'<span class="ma-tile" style="min-width:30px;min-height:40px;padding:2px">'+esc(t[i]||(i===0&&g.d<2?w[0]:'_'))+'</span>').join('')};
    g.html('<div class="ma-text">'+m+'</div><div class="ma-row" id="bx" style="gap:3px"></div>');draw('');
    g.ask({a:w,raw:1,key:draw,enter:false,ok:()=>{g.add(20);next()},bad:()=>{g.say('Answer: '+w,'bad');next()}})};next()});
G('🇧🇩','Bangladesh GK Typing','বাংলাদেশ জেনে পাসপোর্টে সিল','প্রতিটি সঠিক উত্তরে পাসপোর্টে একটি সিল পড়ে। যত সিল, তত বড় ভ্রমণকারী।',{time:[200,150,110]},g=>{
  let st=0;quiz(g,QZ.bd,{card:(q,a,n,t)=>g.html('<div class="ma-row">'+Array.from({length:t},(_,i)=>'<span class="ma-tile" style="min-width:34px;min-height:34px;border-radius:50%">'+(i<st?'🛂':'')+'</span>').join('')+'</div><div class="ma-text">'+q+'</div>'),ok:()=>{st++;g.add(20)},done:'ভ্রমণ শেষ!'})});
G('🌍','World GK Typing','বিশ্বভ্রমণের ফ্লাইট','সঠিক উত্তরে বিমান পরের গন্তব্যে ওড়ে, ভুল উত্তরে জ্বালানি কমে।',{time:[200,150,110]},g=>{
  let km=0,fuel=3;quiz(g,QZ.world,{card:(q,a,n,t)=>g.html('<div class="ma-lane"><span style="left:'+(km/t*85)+'%">✈️</span><span style="right:0">🌍</span></div><div class="ma-sub">⛽'.repeat(1)+' '+'🟢'.repeat(fuel)+'</div><div class="ma-text">'+q+'</div>'),ok:()=>{km++;g.add(25)},bad:a=>{g.say('উত্তর: '+a.split('|')[0],'bad');if(--fuel<=0)g.after(0,()=>g.end(false,'বিমান জরুরি অবতরণ করল।'))},done:'বিশ্বভ্রমণ শেষ!'})});
G('🔬','Science Typing','ল্যাবের ফ্লাস্ক ভরান','সঠিক উত্তরে ফ্লাস্ক ভরে। টানা সঠিক হলে তরল দ্বিগুণ হয়। ফ্লাস্ক পূর্ণ করুন।',{},g=>{
  let fill=0,pool=deck(QZ.sci),n=0;
  const next=()=>{if(fill>=100)return g.end(true,'পরীক্ষা সফল! 🧪');if(n>=14)return g.end(false,'ফ্লাস্ক '+bn(fill)+'% ভরেছে।');const x=pool(),q=g.en?x[2]:x[0],a=g.en?x[3]:x[1];n++;g.progress(fill/100);
    g.html('<div style="margin:auto;width:90px;height:110px;border:4px solid var(--a-ink);border-radius:8px 8px 40px 40px;display:flex;align-items:flex-end;overflow:hidden"><i style="display:block;width:100%;height:'+fill+'%;background:#22c55e"></i></div><div class="ma-text">🔬 '+q+'</div>');
    g.ask({a,ci:true,spaces:true,ok:()=>{fill=Math.min(100,fill+(g.combo>1?25:15));g.add(20);next()},bad:()=>{g.say('উত্তর: '+a.split('|')[0],'bad');fill=Math.max(0,fill-g.by(0,5,10));next()}})};next()});
G('🏺','History Typing','ইতিহাসের সময়রেখা','ঘটনাগুলো কালানুক্রমে আসবে। সাল লিখলে সময়রেখায় বসবে।',{},g=>{
  let i=0,hp=4;const line=[];const list=QZ.hist;
  const next=()=>{if(i>=list.length)return g.end(true,'সময়রেখা সম্পূর্ণ!');const x=list[i],q=g.en?x[2]:x[0],a=g.en?x[3]:x[1];g.progress(i/list.length);
    g.html('<div class="ma-text">🏺 '+q+'</div><div class="ma-sub">'+hearts(hp)+'</div><div class="ma-row">'+line.map(y=>'<span class="ma-chip">'+y+' ➜</span>').join('')+'</div>');
    g.ask({a,ok:()=>{line.push(a);i++;g.add(25);next()},bad:()=>{if(!--hp)return g.end(false,'ইতিহাস অসমাপ্ত রইল।');g.say(g.d?'আবার ভাবুন':'ইঙ্গিত: '+a.slice(0,3)+'…','bad')},
      key:t=>{if(cps(t).length>=4&&t!==norm(a))g.submit()}})};next()});
G('🧭','Geography Typing','অভিযাত্রীর পর্বতারোহণ','প্রতিটি প্রশ্নে উত্তরের অক্ষর কিনতে পারেন (−৫)। সঠিক উত্তরে পাহাড়ে উঠবেন।',{time:[200,150,110]},g=>{
  let h=0;quiz(g,QZ.geo,{card:(q,a,n,t)=>{const c=clusters(a.split('|')[0]);let k=0;
      g.html('<div style="height:90px;position:relative;text-align:left;font-size:26px"><span style="position:absolute;left:'+(h/t*80)+'%;bottom:'+(h/t*60)+'px">🧗</span><span style="position:absolute;right:4%;top:0">⛰️</span></div><div class="ma-text">'+q+'</div><button type="button" class="ma-btn" data-pick="b">🔤 একটি অক্ষর (−৫)</button><div class="ma-word" id="hn"></div>');
      g.q('[data-pick]').onclick=()=>{if(k<c.length){k++;g.add(-5);g.q('#hn').textContent=c.slice(0,k).join('')+'…'}g.inp.focus()}},ok:()=>{h++;g.add(25)},done:'অভিযান শেষ!'})});
G('📐','Grammar Challenge','ব্যাকরণের নিয়ম খাটান','সন্ধি, লিঙ্গ, বচন ও পদ পরিবর্তনের উত্তর লিখে Enter দিন। শেষে ভুলগুলো আবার আসবে।',{},g=>{
  const q=shuffle(QZ.gram).slice(0,g.by(5,7,9));let done=0,again=0;const total=q.length;
  const next=()=>{const x=q.shift();if(!x)return g.end(true,again?'ভুলগুলোও শিখে ফেলেছেন!':'এক চেষ্টায় সব সঠিক!');const s=g.en?x[2]:x[0],a=g.en?x[3]:x[1];g.progress(done/total);
    g.html('<div class="ma-sub">বাকি '+bn(q.length+1)+'</div><div class="ma-text">📐 '+s+'</div>');
    g.ask({a,enter:true,ci:true,spaces:true,ok:()=>{done++;g.add(20);next()},bad:()=>{again++;q.push(x);next();g.say('সঠিক: '+a+' (পরে আবার আসবে)','bad');if(again>6)g.end(false,'আরেকটু অনুশীলন দরকার।')}})};next()});
G('🪢','Synonym Challenge','যত পারেন সমার্থক শব্দ','একটি শব্দের একাধিক সমার্থক হতে পারে। প্রতিটির জন্য পয়েন্ট; দ্বিতীয়টি থেকে বোনাস। ⏭ দিয়ে পরের শব্দে যান।',{time:[120,100,80]},g=>{
  const d=deck(SYN[g.lang]);const next=()=>{const[w,a]=d(),all=a.split('|'),got=[];
    const draw=()=>{g.html('<div class="ma-sub">সমার্থক লিখুন</div><div class="ma-word">'+w+'</div><div class="ma-row">'+all.map(x=>'<span class="ma-chip">'+(got.includes(x)?x:'？')+'</span>').join('')+'</div><button type="button" class="ma-btn" data-pick="n">⏭ পরের শব্দ</button>');g.q('[data-pick]').onclick=()=>{next();g.inp.focus()}};
    const ask=()=>g.ask({a:all.filter(x=>!got.includes(x)),raw:1,ok:h=>{got.push(h);g.add(10*got.length);if(got.length===all.length)return next();draw();ask()},bad:()=>g.say('আবার ভাবুন','bad')});draw();ask()};next()});
G('🏓','Antonym Challenge','বিপরীত শব্দের পিংপং','বলটি আপনার দিকে আসার আগেই বিপরীত শব্দ লিখে ফেরত পাঠান।',{},g=>{
  const d=deck(ANT[g.lang]);let rally=0,miss=0,pos=0,dur=1,a='';
  g.html('<div class="ma-sub" id="rl"></div><div class="ma-field" style="height:150px;min-height:150px"><div class="ma-fly" id="ball"></div></div>');
  const next=()=>{const[w,x]=d();a=x;pos=0;dur=Math.max(3,g.by(9,7,5)-rally*.1);g.q('#rl').textContent='র‍্যালি '+bn(rally)+' · মিস '+bn(miss)+'/৩';g.q('#ball').textContent='🏓 '+w;
    g.ask({a:x,ok:()=>{rally++;g.add(10+rally);g.progress(rally/20);if(rally>=20)return g.end(true,'২০ শটের র‍্যালি!');next()},bad:()=>g.say('আবার!','bad')})};
  g.frame(dt=>{pos+=dt/dur;const b=g.q('#ball');b.style.left=(85-pos*70)+'%';b.style.top=(50+Math.sin(pos*9)*28)+'%';if(pos>=1){miss++;g.say('বিপরীত ছিল: '+a.split('|')[0],'bad');if(miss>=3)return g.end(false,'ম্যাচ হেরে গেলেন।');next()}});next()});

/* ===== ৬৬–৭৫ ভিজ্যুয়াল ===== */
G('🟪','Pixel Typing','অক্ষরে অক্ষরে পিক্সেল ছবি','প্রতিটি সঠিক অক্ষরে কয়েকটি পিক্সেল ফুটে ওঠে। লুকানো ছবিটি সম্পূর্ণ করুন।',{},g=>{
  const ART=[['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],['...y...','..yyy..','yyyyyyy','.yyyyy.','.yy.yy.','yy...yy'],['...g...','..ggg..','.ggggg.','ggggggg','...b...','...b...']],C={r:'#e5383b',w:'#fff',y:'#eab308',g:'#16a34a',b:'#92400e'};
  const art=pick(ART),cells=[];art.forEach((r,y)=>cps(r).forEach((c,x)=>{if(c!=='.')cells.push(y*7+x)}));const order=shuffle(cells),per=g.by(1,.6,.4);let n=0,chars=0;
  g.html('<div class="ma-board" style="grid-template-columns:repeat(7,minmax(0,30px))">'+[...Array(42).keys()].map(i=>'<span id="px'+i+'" style="height:28px;background:var(--a-card)"></span>').join('')+'</div><div class="ma-word" id="maT"></div>');
  const next=()=>target(g,g.word(),{ok:w=>{chars+=cps(w).length;g.add(10);while(n<Math.min(order.length,Math.floor(chars*per))){const i=order[n++],e=g.q('#px'+i);e.style.background=C[art[i/7|0][i%7]];e.className='ma-pop'}g.progress(n/order.length);if(n>=order.length)return g.end(true,'ছবি সম্পূর্ণ!');next()},bad:next});next()});
G('🖌️','Typing Painter','রঙের নাম লিখে ছবি রাঙান','ছবির হাইলাইট করা অংশে যে রং চাওয়া হচ্ছে তার নাম লিখুন। পুরো দৃশ্যটি রাঙিয়ে তুলুন।',{},g=>{
  const parts=[['আকাশ','<rect x="0" y="0" width="200" height="90"/>',1],['সূর্য','<circle cx="165" cy="28" r="17"/>',3],['মাঠ','<rect x="0" y="90" width="200" height="40"/>',2],['ঘরের দেয়াল','<rect x="55" y="62" width="70" height="48"/>',6],['ছাদ','<path d="M45 64 90 30 135 64Z"/>',0],['দরজা','<rect x="80" y="80" width="20" height="30"/>',7],['ফুল','<circle cx="160" cy="108" r="10"/>',5],['জানালা','<rect x="106" y="70" width="14" height="14"/>',4]].slice(0,g.by(5,6,8));
  const ix=g.en?1:0;let i=0;
  const next=()=>{if(i>=parts.length)return g.end(true,'ছবিটি রঙিন হয়ে উঠল!');const c=COLORS[parts[i][2]];g.progress(i/parts.length);
    g.html('<svg viewBox="0 0 200 130" style="width:100%;max-width:380px;background:#fff;border-radius:12px">'+parts.map((p,k)=>p[1].replace('/>',' fill="'+(k<i?COLORS[p[2]][2]:'#eee')+'" stroke="'+(k===i?'#000':'#aaa')+'" stroke-width="'+(k===i?3:1)+'"'+(k===i?' stroke-dasharray="5 3"':'')+'/>')).join('')+'</svg><div class="ma-sub">'+parts[i][0]+' রাঙান: <b style="display:inline-block;width:22px;height:22px;vertical-align:middle;border-radius:50%;background:'+c[2]+'"></b> রঙটির নাম লিখুন</div>');
    g.ask({a:c[ix],raw:1,ok:()=>{i++;g.add(20);next()},bad:()=>{g.add(-5);g.say('রংটি আবার দেখুন','bad')}})};next()});
/* শব্দ বাজানোর সহায়ক */
const tone=(f,at,d,type)=>AU.note(f,at,d,type);
G('🥁','Rhythm Typing','তালে তালে জমা দিন','শব্দটি লিখে রাখুন, তারপর বৃত্ত জ্বলার মুহূর্তে Space বা Enter চাপুন। তালে মিললে Perfect।',{},g=>{
  const beat=g.by(2,1.5,1.1);let n=0,last=-1;
  g.html('<div id="bt" style="width:74px;height:74px;border-radius:50%;margin:auto;background:var(--a-line)"></div><div class="ma-sub" id="jd">বৃত্ত জ্বললে Space/Enter</div><div class="ma-word" id="maT"></div>');
  const next=()=>target(g,g.word(),{enter:true,ok:()=>{const ph=(g.t/1000)%beat,off=Math.min(ph,beat-ph),r=off<.17?['PERFECT',40]:off<.35?['GOOD',20]:['তালের বাইরে',5];g.add(r[1]);g.q('#jd').textContent=r[0]+' (+'+bn(r[1])+')';if(++n>=16)return g.end(true,'তাল শেষ!');g.progress(n/16);next()},bad:next});
  g.frame(()=>{const k=Math.round(g.t/1000/beat),lit=Math.abs(g.t/1000-k*beat)<.17;g.q('#bt').style.background=lit?'#f59e0b':'var(--a-line)';if(lit&&k!==last){last=k;tone(150,0,.09,'triangle')}});next()});
G('🎹','Typing Music Maker','টাইপ করে সুর বানান','প্রতিটি অক্ষর একটি সুর। শব্দ সম্পূর্ণ করলে সুরটি আপনার গানে যোগ হয়। শেষে পুরো গান শুনুন।',{},g=>{
  const scale=[262,294,330,392,440,523,587,659],song=[];let prev=0;const f=c=>scale[c.codePointAt(0)%8];
  const next=()=>{g.html('<div class="ma-row">'+song.map(w=>'<span class="ma-chip">🎵 '+w+'</span>').join('')+'</div><div class="ma-word" id="maT"></div><button type="button" class="ma-btn" data-pick="p">▶ আমার গান</button>');
    g.q('[data-pick]').onclick=()=>{cps(song.join('')).forEach((c,i)=>tone(f(c),i*.16,.2));g.inp.focus()};
    prev=0;target(g,g.word(),{key:t=>{const c=cps(t);if(c.length>prev)tone(f(c[c.length-1]),0,.18);prev=c.length},ok:w=>{song.push(w);g.add(cps(w).length*3);g.progress(song.length/g.by(8,12,16));if(song.length>=g.by(8,12,16)){cps(song.join('')).forEach((c,i)=>tone(f(c),i*.14,.2));return g.end(true,'আপনার গান তৈরি!')}next()},bad:()=>{tone(90,0,.3,'sawtooth');next()}})};next()});
G('🔷','Shape Typing','ঘূর্ণমান আকৃতি চিনুন','আকৃতির নাম লিখুন। মাঝারি ও কঠিনে আকৃতি কাত হয়; কঠিনে ঘুরতেই থাকে।',{time:[90,75,60]},g=>{
  const d=deck(SHAPES);let cur,ang=0;
  const next=()=>{cur=d();ang=g.d?rnd(40)-20:0;g.html('<svg viewBox="-10 -10 120 120" style="width:170px;max-width:60%" fill="hsl('+rnd(360)+' 70% 55%)"><g id="sh">'+cur[2]+'</g></svg>'+(g.d<1?'<div class="ma-row">'+SHAPES.map(s=>'<span class="ma-chip">'+s[g.en?1:0]+'</span>').join('')+'</div>':''));rot();
    g.ask({a:cur[g.en?1:0],raw:1,ok:()=>{g.add(15);next()},bad:()=>{g.say('উত্তর: '+cur[g.en?1:0],'bad');next()}})};
  const rot=()=>{const e=g.q('#sh');if(e)e.setAttribute('transform','rotate('+ang+' 50 50)')};
  if(g.d===2)g.frame(dt=>{ang+=dt*25;rot()});next()});
G('🏳️‍🌈','Color Builder','নমুনা দেখে রঙের নকশা গড়ুন','উপরের নমুনার ডোরাগুলো বাম থেকে ডানে রঙের নাম লিখে তৈরি করুন। ভুল রং বসালে সেটি মুছতে হবে।',{},g=>{
  const ix=g.en?1:0,size=g.by(3,5,7);let made=0,goal,mine;
  const strip=(a)=>'<div class="ma-row" style="gap:0">'+a.map(c=>'<span style="width:34px;height:52px;border:1px solid #888;background:'+(c?c[2]:'transparent')+'"></span>').join('')+'</div>';
  const load=()=>{goal=Array.from({length:size},()=>pick(COLORS));mine=[];step()};
  const step=()=>{g.html('<div class="ma-sub">নমুনা</div>'+strip(goal)+'<div class="ma-sub">আপনার নকশা</div>'+strip(goal.map((_,i)=>mine[i]))+'<div class="ma-sub">'+COLORS.map(c=>c[ix]).join(' · ')+'</div>');
    const need=goal[mine.length];
    g.ask({a:need[ix],raw:1,ok:()=>{mine.push(need);g.add(8);if(mine.length===size){g.add(30);g.progress(++made/3);if(made>=3)return g.end(true,'তিনটি নকশা তৈরি!');return load()}step()},bad:t=>{g.say(COLORS.some(c=>norm(c[ix])===t)?'নমুনার রং মেলেনি':'এটি রঙের নাম নয়','bad');g.add(-3)}})};load()});
G('🎞️','Typing Animation','টাইপ করলেই গল্প চলে','সঠিক শব্দে দৃশ্য সামনে এগোয়: বীজ থেকে গাছ, ভোর থেকে রাত। থেমে গেলে গল্পও থেমে থাকে।',{},g=>{
  const total=g.by(10,15,20);let n=0;
  g.html('<div id="sc" style="height:150px;border-radius:14px;position:relative;overflow:hidden;font-size:34px"></div><div class="ma-word" id="maT"></div>');
  const draw=()=>{const p=n/total,e=g.q('#sc');e.style.background='hsl('+(200+p*40)+' 70% '+(80-p*55)+'%)';e.innerHTML='<span style="position:absolute;left:'+p*85+'%;top:'+(50-Math.sin(p*Math.PI)*45)+'px">'+(p<.75?'☀️':'🌙')+'</span><span class="ma-pop" style="position:absolute;left:45%;bottom:4px;font-size:'+(24+p*70)+'px">'+['🌰','🌱','🌿','🪴','🌳'][Math.min(4,p*5|0)]+'</span><span style="position:absolute;bottom:4px;left:'+((n*13)%80)+'%">'+(n%2?'🚶':'🏃')+'</span>';g.progress(p)};
  const next=()=>target(g,g.word(),{ok:()=>{n++;g.add(12);draw();if(n>=total)return g.end(true,'গল্প সম্পূর্ণ!');next()},bad:next});draw();next()});
G('🌷','Word Garden','শব্দ দিয়ে বাগান করুন','প্রতিটি টবে তিনবার পানি (শব্দ) দিলে ফুল ফোটে। দেরি হলে গাছ এক ধাপ শুকিয়ে যায়।',{time:[150,130,110]},g=>{
  const pots=Array(g.by(4,6,8)).fill(0);let i=0,dry=0;const wait=g.by(9,7,5);
  const draw=()=>{const e=g.q('#gd');e.innerHTML=pots.map((s,k)=>'<span class="ma-tile '+(k===i?'on':'')+'" style="font-size:30px">'+['🟤','🌱','🌿',['🌷','🌻','🌹','🌺'][k%4]][s]+'</span>').join('');g.progress(pots.filter(s=>s===3).length/pots.length)};
  g.html('<div class="ma-row" id="gd"></div>'+meter('wt','#0ea5e9')+'<div class="ma-word" id="maT"></div>');g.timeUp=()=>g.end(false,'বাগান অসম্পূর্ণ রইল।');
  const next=()=>{dry=wait;draw();target(g,g.word(),{ok:()=>{pots[i]++;g.add(10);if(pots[i]===3){g.add(20);i=pots.findIndex(s=>s<3);if(i<0){i=0;draw();return g.end(true,'পুরো বাগানে ফুল!')}}next()},bad:next})};
  g.frame(dt=>{dry-=dt;setW(g,'wt',dry/wait);if(dry<=0){pots[i]=Math.max(0,pots[i]-1);dry=wait;draw()}});next()});
G('🐠','Typing Aquarium','মাছ আনুন, খাওয়াতে ভুলবেন না','নতুন শব্দে নতুন মাছ আসে। মাঝে মাঝে কোনো মাছ ক্ষুধার্ত হয়ে নিজের শব্দ দেখায়—না খাওয়ালে চলে যায়।',{time:[90,90,90]},g=>{
  const fish=[];let fresh=g.word(),hungry=null,next=5;
  g.html('<div class="ma-sub">নতুন মাছ আনতে: <b id="nw"></b></div><div class="ma-field" id="aq" style="height:240px;background:linear-gradient(#38bdf855,#0369a188)"></div>');
  const ask=()=>{g.q('#nw').textContent=fresh;const keep=g.inp.value;g.ask({a:hungry?[fresh,hungry.w]:[fresh],raw:1,ok:w=>{if(hungry&&w===hungry.w){g.add(20);hungry.el.innerHTML=hungry.img;hungry=null}else{const icon=pick(['🐠','🐟','🐡','🦐','🐙']),el=document.createElement('div');el.style.cssText='position:absolute;font-size:28px';el.innerHTML=sprite('fish',pick(['#ff8a3d','#e91e63','#ffd54f','#4dd0e1','#9575cd']),44);g.q('#aq').appendChild(el);fish.push({el,img:el.innerHTML,x:rnd(80),y:rnd(75),v:(rnd(2)?1:-1)*(5+rnd(9))});g.add(10);fresh=g.word()}ask()}});g.inp.value=keep};
  g.timeUp=()=>g.end(true,'অ্যাকুয়ারিয়ামে '+bn(fish.length)+'টি মাছ!');
  g.frame(dt=>{for(const f of fish){f.x+=f.v*dt;if(f.x<0||f.x>88)f.v*=-1;f.el.style.left=f.x+'%';f.el.style.top=f.y+'%'}
    next-=dt;if(next<=0){next=g.by(10,8,6);if(hungry){const k=fish.indexOf(hungry);if(k>=0)fish.splice(k,1);hungry.el.remove();hungry=null;g.say('একটি মাছ চলে গেল','bad')}else if(fish.length){hungry=pick(fish);hungry.w=g.word();hungry.el.innerHTML=hungry.img+'<b style="font-size:15px;background:#fff;color:#123;border-radius:9px;padding:2px 6px">'+hungry.w+'</b>'}ask()}});ask()});
G('🏙️','Typing City Builder','কয়েন আয় করে শহর গড়ুন','শব্দ লিখে কয়েন আয় করুন, তারপর দালান বেছে জমিতে বসান। পার্কের পাশের ঘর থেকে বেশি জনসংখ্যা পাবেন। লক্ষ্য জনসংখ্যায় পৌঁছান।',{time:[180,160,140]},g=>{
  const B=[['🏠',20,10],['🌳',15,2],['🏫',45,25],['🏢',80,55]],map=Array(12).fill(null);let coin=0,sel=0,pop=0;const goal=g.by(80,140,200);
  g.timeUp=()=>g.end(false,'জনসংখ্যা '+bn(pop)+'/'+bn(goal));
  const count=()=>map.reduce((s,b,i)=>{if(b===null)return s;const park=[i-1,i+1,i-4,i+4].some(j=>map[j]===1&&Math.abs(j%4-i%4)<=1);return s+B[b][2]+(park&&b!==1?5:0)},0);
  const draw=()=>{g.q('#info').textContent='🪙 '+bn(coin)+' · 👥 '+bn(pop)+'/'+bn(goal);
    g.q('#shop').innerHTML=B.map((b,i)=>'<button type="button" class="ma-tile '+(i===sel?'on':'')+'" data-shop="'+i+'">'+b[0]+'<small>🪙'+bn(b[1])+'</small></button>').join('');
    g.q('#land').innerHTML=map.map((b,i)=>'<button type="button" class="ma-tile" data-pick="'+i+'" style="font-size:26px;min-width:0">'+(b===null?'＋':B[b][0])+'</button>').join('');
    g.st.querySelectorAll('[data-shop]').forEach(b=>b.onclick=()=>{sel=+b.dataset.shop;draw();g.inp.focus()});
    g.st.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pick;g.inp.focus();if(map[i]!==null)return;if(coin<B[sel][1])return g.say('কয়েন কম','bad');coin-=B[sel][1];map[i]=sel;pop=count();g.add(B[sel][2]);g.progress(pop/goal);draw();if(pop>=goal)g.end(true,'🌆 আপনার শহর তৈরি!')})};
  g.html('<div class="ma-sub" id="info"></div><div class="ma-word" id="maT"></div><div class="ma-row" id="shop"></div><div class="ma-board" id="land" style="grid-template-columns:repeat(4,minmax(0,64px))"></div>');
  const next=()=>target(g,g.word(),{ok:w=>{coin+=cps(w).length*2+3;draw();next()},bad:next});draw();next()});

/* ===== ৭৬–৯৫ প্রতিযোগিতা ===== */
/* তারিখভিত্তিক স্থির ক্রম */
function seeded(list,seed){let s=seed%2147483647||1;const r=()=>(s=s*48271%2147483647)/2147483647,a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const weekNo=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000+3*864e5)/6048e5)};/* সোমবার থেকে সপ্তাহ */
/* পুরো অনুচ্ছেদ: লাইভ রং, শেষে Enter অথবা হুবহু মিললেই শেষ */
function passage(g,text,done,sub){g.prompt(text,{spaces:true,ok:()=>done(true),bad:()=>done(false)},sub,'ma-text')}
G('👹','Boss Battle Typing','বসের আক্রমণ ঠেকান','শব্দ লিখে বসকে আঘাত করুন। বস নিয়মিত আক্রমণ করে; অর্ধেক শক্তিতে সে রেগে যায় এবং দুই শব্দ লাগে।',{},g=>{
  let boss=1,me=1,charge=0;const every=g.by(9,7,5.5);
  g.html('<div id="bs" style="font-size:64px">👹</div>'+meter('bh','#e5383b')+'<div class="ma-sub">বসের পরের আক্রমণ</div>'+meter('ch','#f59e0b')+'<div class="ma-word" id="maT"></div><div class="ma-sub">🛡️ আপনার শক্তি</div>'+meter('mh','#16a34a'));
  const next=()=>{const rage=boss<=.5;g.q('#bs').textContent=rage?'👿':'👹';target(g,rage?g.word()+' '+g.word():g.word(),{spaces:rage,ok:w=>{boss-=cps(w).length/g.by(70,110,160);charge=Math.max(0,charge-1.5);g.add(cps(w).length*5);setW(g,'bh',boss);g.progress(1-boss);if(boss<=0){g.add(200);return g.end(true,'🏆 বস পরাজিত!')}next()},bad:()=>{charge+=2;next()}})};
  g.frame(dt=>{charge+=dt;setW(g,'ch',charge/every);if(charge>=every){charge=0;me-=.2;setW(g,'mh',me);g.say('💢 বসের আঘাত!','bad');if(me<.05)g.end(false,'বস জিতে গেল।')}});next()});
G('🏆','Typing Tournament','তিন রাউন্ডের নকআউট','কোয়ার্টার, সেমি, ফাইনাল—প্রতি রাউন্ডে ৩০ সেকেন্ডে প্রতিপক্ষের চেয়ে বেশি অক্ষর লিখুন।',{},g=>{
  const R=[['কোয়ার্টার ফাইনাল','তানিয়া',g.by(8,15,25)],['সেমি ফাইনাল','সোহেল',g.by(12,22,34)],['ফাইনাল','নাবিল',g.by(16,28,44)]];let r=0;
  const lobby=()=>{g.cur=null;const[n,b,w]=R[r];g.html('<div style="font-size:48px">🏆</div><div class="ma-text" style="text-align:center">'+n+'<br>প্রতিপক্ষ: '+b+' (প্রায় '+bn(w)+' WPM)</div><button type="button" class="ma-btn main" data-pick="go">▶ রাউন্ড শুরু</button>');g.q('[data-pick]').onclick=()=>{g.inp.focus();play()}};
  const play=()=>{let mine=0;const[n,b,w]=R[r],from=g.t;g.html('<div class="ma-sub" id="sc"></div>'+meter('t3','#2563eb')+'<div class="ma-word" id="maT"></div>');
    const bot=()=>Math.round(w*5*(g.t-from)/60000);g.tickT=()=>{const e=g.q('#sc');if(e){e.textContent=n+' · আপনি '+bn(mine)+' — '+b+' '+bn(bot());setW(g,'t3',1-(g.t-from)/30000)}};
    const next=()=>target(g,g.word(),{ok:x=>{mine+=cps(x).length+1;g.add(cps(x).length*2);next()},bad:next});next();
    g.after(30,()=>{g.tickT=null;if(mine<=bot())return g.end(false,n+'-এ বিদায় ('+bn(mine)+' বনাম '+bn(bot())+')');g.add(100*(r+1));g.progress(++r/3);if(r>=3)return g.end(true,'🥇 আপনি চ্যাম্পিয়ন!');lobby()})};
  g.frame(()=>g.tickT&&g.tickT());lobby()});
G('📅','Daily Challenge','আজকের বিশেষ চ্যালেঞ্জ','আজ সারাদিন সবার জন্য একই ২০টি শব্দ; কাল নতুন সেট। প্রতিদিন খেলে ধারাবাহিকতা (streak) গড়ুন।',{},g=>{
  const d=new Date(),seed=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(),words=seeded(BANK[g.lang][g.d],seed).slice(0,20);let i=0;
  const streak=()=>{let n=0;const x=new Date();if(!DB.days[today()])x.setDate(x.getDate()-1);while(DB.days[x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()]){n++;x.setDate(x.getDate()-1)}return n};
  const next=()=>{if(i>=20){const ok=g.acc>=90;if(ok){DB.days[today()]=1;save()}return g.end(ok,ok?'আজকের চ্যালেঞ্জ সম্পন্ন! 🔥 টানা '+bn(streak())+' দিন':'৯০% নির্ভুলতা লাগবে, আবার চেষ্টা করুন।')}
    g.html('<div class="ma-sub">📅 '+d.toLocaleDateString('bn-BD')+' · '+bn(i+1)+'/২০ · 🔥 '+bn(streak())+' দিন</div><div class="ma-word" id="maT"></div>');g.progress(i/20);
    target(g,words[i],{ok:()=>{i++;g.add(15);next()},bad:()=>{i++;next()}})};next()});
G('🗓️','Weekly Championship','সপ্তাহের সেরা তিন ইনিংস','৬০ সেকেন্ডের ইনিংস। এই সপ্তাহের সেরা তিনটি ইনিংসের যোগফলই আপনার অবস্থান (এই ডিভাইসে)।',{time:[60,60,60]},g=>{
  const wk=weekNo();if(DB.week.n!==wk)DB.week={n:wk,s:[]};const list=seeded(BANK[g.lang][g.d],wk*97+5);let i=0;
  const board=()=>'মোট '+bn(DB.week.s.reduce((a,b)=>a+b,0))+' · ইনিংস: '+(DB.week.s.map(bn).join(', ')||'—');
  g.timeUp=()=>{DB.week.s=DB.week.s.concat(g.score).sort((a,b)=>b-a).slice(0,3);save();g.end(true,'সাপ্তাহিক '+board())};
  const next=()=>{g.html('<div class="ma-sub">🗓️ '+board()+'</div><div class="ma-word" id="maT"></div>');const w=list[i++%list.length];target(g,w,{ok:()=>{g.add(cps(w).length*2);next()},bad:next})};next()});
G('🏃','Typing Marathon','দীর্ঘ দৌড়, চেকপয়েন্টসহ','একটির পর একটি অনুচ্ছেদ। প্রতিটি শেষ করলে ১ কিমি। ভুল থাকলেও Enter দিয়ে এগোতে পারবেন।',{time:[300,420,600]},g=>{
  const d=deck(PARA[g.lang]);let km=0;const goal=g.by(2,3,5);g.timeUp=()=>g.end(false,bn(km)+' কিমি দৌড়েছেন।');
  const next=()=>{const t=d();passage(g,t,ok=>{km++;g.add(ok?150:80);g.progress(km/goal);if(km>=goal)return g.end(true,'🏅 ম্যারাথন সম্পন্ন!');next()},'🏃 '+'▰'.repeat(km)+'▱'.repeat(goal-km)+' '+bn(km)+'/'+bn(goal)+' কিমি')};next()});
G('🛟','Survival Typing','শক্তি ধরে রেখে টিকে থাকুন','শক্তি ধীরে ধীরে কমে, সময়ের সাথে দ্রুত। সঠিক শব্দে শক্তি ফেরে, ভুলে বড় ক্ষতি। কতক্ষণ টিকবেন?',{},g=>{
  let e=1;g.html('<div class="ma-sub" id="sv"></div>'+meter('en','#16a34a')+'<div class="ma-word" id="maT"></div>');
  const next=()=>target(g,g.word(),{ok:w=>{e=Math.min(1,e+cps(w).length*.025);g.add(10);next()},bad:()=>{e-=.25;next()}});
  g.frame(dt=>{const s=g.t/1000;e-=dt*(g.by(.025,.04,.055)+s*.0006);setW(g,'en',e);g.q('#sv').textContent='🛟 টিকে আছেন '+bn(Math.floor(s))+' সেকেন্ড';g.progress(s/120);if(e<=0)g.end(s>=60,bn(Math.floor(s))+' সেকেন্ড টিকেছিলেন।')});next()});
G('🎰','Score Attack','ঝুঁকি বেছে স্কোর বাড়ান','তিনটি কার্ডের যেকোনো একটি লিখুন: ছোট শব্দ ১০, মাঝারি ২৫, বড় ৬০। ভুল করলে ওই কার্ডের সমান পয়েন্ট কাটা যায়।',{time:[75,60,45]},g=>{
  const d=[0,1,2].map(i=>deck(BANK[g.lang][i])),pts=[10,25,60];
  const next=()=>{const w=d.map(f=>f());g.html('<div class="ma-row">'+w.map((x,i)=>'<span class="ma-tile ma-pop">'+x+'<small>'+['🥉','🥈','🥇'][i]+' '+bn(pts[i])+'</small></span>').join('')+'</div>');
    g.ask({a:w,raw:1,ok:x=>{g.add(pts[w.indexOf(x)]);next()},bad:t=>{const best=w.reduce((b,x)=>matches(t,norm(x))>matches(t,norm(b))?x:b);g.add(-pts[w.indexOf(best)]);next()}})};next()});
G('🚀','Target WPM','লক্ষ্যগতির পেসারকে ছাড়ান','পেসার 🐇 লক্ষ্য WPM-এ দৌড়ায়। অনুচ্ছেদে আপনার অবস্থান তার আগে রাখুন এবং লক্ষ্যগতিতে শেষ করুন।',{},g=>{
  const goal=g.by(15,25,40),t=PARA[g.lang].reduce((a,b)=>Math.random()<.5?a:b),len=cps(t).length;let pos=0,from=null;
  g.prompt(t,{spaces:true,key:v=>{pos=matches(v,norm(t));if(from===null)from=g.t},ok:()=>fin(),bad:()=>fin()},'<span id="pc"></span>','ma-text');
  g.q('.ma-text').insertAdjacentHTML('beforebegin','<div class="ma-lane"><span id="me">🧑</span></div><div class="ma-lane"><span id="rb">🐇</span></div>');
  const fin=()=>{const w=g.wpm;g.add(w*5);g.end(w>=goal,'আপনার '+bn(w)+' WPM · লক্ষ্য '+bn(goal))};
  g.frame(()=>{const p=from===null?0:(g.t-from)/1000*goal*5/60;g.q('#me').style.left=Math.min(1,pos/len)*90+'%';g.q('#rb').style.left=Math.min(1,p/len)*90+'%';g.q('#pc').textContent='লক্ষ্য '+bn(goal)+' WPM · '+(pos>=p?'✅ এগিয়ে':'⚠️ পিছিয়ে');g.progress(pos/len)})});
G('📏','Accuracy Tournament','শুধু নির্ভুলতার লড়াই','পাঁচটি বাক্য। প্রতিটির নির্ভুলতা আলাদা করে মাপা হয়; সময় ধরা হয় না। বটদের গড়ের ওপরে যান।',{},g=>{
  const s=g.sent(),res=[],bots=[['ফাহিম',g.by(85,92,96)],['লিজা',g.by(88,95,98)]];
  const next=()=>{if(res.length>=5){const av=Math.round(res.reduce((a,b)=>a+b)/5),rank=1+bots.filter(b=>b[1]>av).length;g.score=av*10;return g.end(rank===1,'গড় নির্ভুলতা '+bn(av)+'% · স্থান '+bn(rank))}
    const t=s(),r=cps(norm(t));const rec=x=>{const n=Math.max(r.length,cps(x).length);res.push(Math.round(matches(x,norm(t))/n*100));g.progress(res.length/5);next()};
    g.html('<div class="ma-row">'+bots.map(b=>'<span class="ma-chip">🤖 '+b[0]+' '+bn(b[1])+'%</span>').join('')+res.map(v=>'<span class="ma-chip">'+bn(v)+'%</span>').join('')+'</div><div class="ma-text" id="maT"></div><div class="ma-sub">লিখে Enter দিন</div>');
    target(g,t,{enter:true,spaces:true,ok:(h,x)=>rec(x),bad:rec})};next()});
G('⌛','Time Attack','লক্ষ্য শেষ করুন যত দ্রুত সম্ভব','নির্দিষ্টসংখ্যক শব্দ শেষ করুন। সময় ওপরের দিকে গোনা হয়; প্রতিটি ভুলে ৩ সেকেন্ড জরিমানা।',{},g=>{
  const goal=g.by(10,15,20),words=Array.from({length:goal},()=>g.word());let i=0,pen=0;
  g.html('<div class="ma-word" id="ck">০.০</div><div class="ma-row" id="ls"></div><div class="ma-word" id="maT"></div>');
  const next=()=>{g.q('#ls').innerHTML=words.map((w,k)=>'<span style="font-size:16px">'+(k<i?'🟩':'⬜')+'</span>').join('');g.progress(i/goal);
    target(g,words[i],{ok:()=>{i++;if(i>=goal){const s=g.t/1000+pen;g.score=Math.max(10,Math.round(goal*600/s));return g.end(true,'সময়: '+bn(s.toFixed(1))+' সেকেন্ড (জরিমানা '+bn(pen)+')')}next()},bad:()=>pen+=3})};
  g.frame(()=>g.q('#ck').textContent='⌛ '+bn((g.t/1000+pen).toFixed(1)));next()});
G('🔢','Number Ninja','সংখ্যা কেটে ফেলুন','সংখ্যার দৈর্ঘ্য ক্রমে বাড়ে: অঙ্ক, দশমিক, কমাসহ অঙ্ক ও তারিখ। হুবহু লিখুন।',{time:[90,75,60]},g=>{
  let lv=0;const digits=n=>String(1+rnd(9))+Array.from({length:n-1},()=>rnd(10)).join('');
  const next=()=>{const len=Math.min(9,g.by(2,3,4)+(lv/4|0));let s=digits(len);const k=lv%4;if(g.d&&k===1)s=digits(2)+'.'+digits(2);if(g.d&&k===2)s=Number(digits(len+1)).toLocaleString('en-IN');if(g.d===2&&k===3)s=(1+rnd(28))+'/'+(1+rnd(12))+'/'+(1971+rnd(56));
    const show=g.num(s);g.html('<div style="font-size:30px">🥷⚔️</div>');g.st.insertAdjacentHTML('beforeend','<div class="ma-word ma-pop" data-t="'+show+'">'+show+'</div>');
    g.ask({a:s,ok:()=>{lv++;g.add(cps(s).length*4);next()},bad:()=>{g.add(-5);next()}})};next()});
G('🔣','Symbol Master','প্রতীকের তালা খুলুন','প্রতীকের দল হুবহু লিখলে একটি তালা খোলে। ভুল করলে তালা আবার বন্ধ হয়।',{time:[120,100,85]},g=>{
  const sets=[cps('.,;:?!'),cps('.,;:?!@#$%&*()'),cps('@#$%^&*()_+-=[]{}<>/\\|~')][g.d],goal=15;let n=0;g.timeUp=()=>g.end(false,bn(n)+'টি তালা খুলেছেন।');
  const next=()=>{const s=Array.from({length:g.by(2,3,4)},()=>pick(sets)).join('');g.html('<div class="ma-row">'+Array.from({length:goal},(_,i)=>'<span>'+(i<n?'🔓':'🔒')+'</span>').join('')+'</div><div class="ma-word" data-t="'+esc(s)+'">'+esc(s)+'</div>');g.progress(n/goal);
    g.ask({a:s,raw:1,ok:()=>{n++;g.add(20);if(n>=goal)return g.end(true,'সব তালা খোলা!');next()},bad:()=>{n=Math.max(0,n-1);next()}})};next()});
G('🔠','Capital Letter Challenge','বড় হাতের অক্ষর ঠিক রাখুন','Shift ব্যবহার করে বাক্য হুবহু লিখুন। প্রতিটি সঠিক বড় অক্ষরে বোনাস, ছোট লিখলে ভুল।',{lang:'en'},g=>{
  const d=deck(CAPS);let n=0;const total=g.by(4,6,8);
  const next=()=>{if(n>=total)return g.end(true,'Capital master!');const t=d(),caps=(t.match(/[A-Z]/g)||[]).length;n++;g.progress((n-1)/total);
    g.html('<div class="ma-sub">⇧ এই বাক্যে '+bn(caps)+'টি বড় অক্ষর</div><div class="ma-text" id="maT"></div>');
    target(g,t,{enter:true,spaces:true,ok:()=>{g.add(20+caps*10);next()},bad:x=>{g.add(cps(t).filter((c,i)=>/[A-Z]/.test(c)&&x[i]===c).length*5);next()}})};next()});
G('❗','Punctuation Master','বিরামচিহ্নসহ নিখুঁত বাক্য','বিরামচিহ্নগুলো হাইলাইট করা থাকে। পুরো বাক্য লিখুন; স্কোর মূলত সঠিক চিহ্ন থেকে।',{},g=>{
  const d=deck(PUNCT[g.lang]);let n=0;const total=Math.min(PUNCT[g.lang].length,g.by(4,5,6)),marks=/[.,;:?!'"()।]/g;
  const next=()=>{if(n>=total)return g.end(true,'বিরামচিহ্নে দক্ষ!');const t=d(),m=t.match(marks)||[];n++;g.progress((n-1)/total);
    g.html('<div class="ma-text">'+esc(t).replace(/&quot;/g,'"').replace(/([.,;:?!'"()।])/g,'<mark>$1</mark>')+'</div><div class="ma-sub">'+bn(m.length)+'টি বিরামচিহ্ন · লিখে Enter দিন</div>');
    const pts=x=>{const got=(x.match(marks)||[]);return m.filter((c,i)=>got[i]===c).length*15};
    g.ask({a:t,raw:1,enter:true,spaces:true,ok:(h,x)=>{g.add(pts(x)+20);next()},bad:x=>{g.add(pts(x));next()}})};next()});
G('💻','Code Typing','টার্মিনালে কোড চালান','লাইনটি হুবহু লিখে Enter দিন (ফাঁকাসহ)। সঠিক হলে টার্মিনালে চলবে; ভুল হলে কোথায় ভুল দেখাবে।',{lang:'en'},g=>{
  const d=deck(CODE),log=[];let n=0;const total=g.by(5,7,10);
  const next=()=>{if(n>=total)return g.end(true,'Build successful!');const line=d();
    const draw=()=>{g.html('<div class="ma-text" style="background:#0b1220;color:#d1fae5;font-family:ui-monospace,monospace;font-size:15px">'+log.slice(-4).map(esc).join('<br>')+'<br>$ <span data-t="'+esc(line)+'">'+esc(line)+'</span></div>')};draw();g.progress(n/total);
    g.ask({a:line,raw:1,enter:true,spaces:true,ok:()=>{n++;log.push('✔ '+line);g.add(cps(line).length*2);next()},bad:t=>{let i=0;while(i<t.length&&t[i]===line[i])i++;log.push('✖ error at column '+(i+1));draw();g.ask(g.cur)}})};next()});
G('📄','Paragraph Challenge','সম্পূর্ণ অনুচ্ছেদ','একটি পূর্ণ অনুচ্ছেদ দেখে লিখুন। রং দিয়ে ঠিক-ভুল দেখা যাবে; Backspace দিয়ে শুধরে নিন। শেষে Enter দিন।',{time:[240,180,150]},g=>{
  const t=pick(PARA[g.lang]);g.timeUp=()=>g.end(false,'সময় শেষ, অনুচ্ছেদ অসম্পূর্ণ।');
  passage(g,t,ok=>{g.add(ok?300:g.acc*2);g.end(true,ok?'নিখুঁত অনুচ্ছেদ!':'অনুচ্ছেদ জমা হয়েছে।')},'📄 পুরোটা লিখুন');
  g.cur.key=v=>g.progress(cps(v).length/cps(t).length)});
G('🙈','Blind Typing','না দেখে টাইপ','আপনার লেখা আড়াল থাকবে। শব্দ লিখে Space/Enter দিন, তখনই ফল দেখা যাবে।',{},g=>{
  let n=0;const total=15,done=[];g.inp.classList.add('blind');
  const next=()=>{if(n>=total){const need=g.by(8,11,14);return g.end(g.correct>=need,g.correct>=need?'অন্ধ টাইপিং শেষ!':'পাস করতে '+bn(need)+'টি সঠিক শব্দ লাগবে')}const w=g.word();n++;g.progress((n-1)/total);
    g.html('<div class="ma-sub">🙈 '+bn(n)+'/'+bn(total)+'</div><div class="ma-word">'+w+'</div><div class="ma-row">'+done.slice(-6).map(x=>'<span class="ma-chip">'+x+'</span>').join('')+'</div>');
    g.ask({a:w,raw:1,enter:true,ok:()=>{done.push('✅ '+w);g.add(20);next()},bad:t=>{done.push('❌ '+esc(t)+' → '+w);next()}})};next()});
G('🌀','Keyboard Maze','অক্ষর টাইপ করে গোলকধাঁধা পার','আপনার চারপাশের খোলা ঘরে অক্ষর আছে। যে দিকে যেতে চান সেই অক্ষরটি টাইপ করুন। 🚩-এ পৌঁছান।',{},g=>{
  const N=g.by(2,3,4)*2+1,wall=Array(N*N).fill(true),stack=[0];wall[0]=false;
  while(stack.length){const c=stack[stack.length-1],x=c%N,y=c/N|0,opt=shuffle([[2,0],[-2,0],[0,2],[0,-2]]).find(([dx,dy])=>x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&wall[(y+dy)*N+x+dx]);if(!opt){stack.pop();continue}const[dx,dy]=opt;wall[(y+dy/2)*N+x+dx/2]=false;wall[(y+dy)*N+x+dx]=false;stack.push((y+dy)*N+x+dx)}
  let at=0,steps=0;const letters=g.en?cps('abcdefghijklmnopqrstuvwxyz'):cps('কখগঘচজটডতদনপবমরলসহ'),goal=N*N-1;
  const move=()=>{const x=at%N,y=at/N|0,nb=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&!wall[at+dx+dy*N]).map(([dx,dy])=>at+dx+dy*N),ls=shuffle(letters).slice(0,nb.length);
    g.html('<div class="ma-sub">পদক্ষেপ '+bn(steps)+'</div><div class="ma-board" style="grid-template-columns:repeat('+N+',minmax(0,34px));gap:1px">'+wall.map((w,i)=>{const k=nb.indexOf(i);return'<span style="height:30px;background:'+(w?'var(--a-mut)':'var(--a-card)')+'">'+(i===at?'🐭':k>=0?'<b style="color:#e0524f;font-size:18px">'+ls[k]+'</b>':i===goal?'🚩':'')+'</span>'}).join('')+'</div>');
    g.ask({a:ls,raw:1,ok:l=>{at=nb[ls.indexOf(l)];steps++;g.add(2);if(at===goal){g.add(Math.max(50,300-steps*3));return g.end(true,'গোলকধাঁধা পার! পদক্ষেপ '+bn(steps))}move()}})};move()});
G('☔','Word Rain','বন্যা ঠেকান','বৃষ্টির মতো শব্দ ঝরে। যে শব্দ মাটিতে পড়ে, পানি বাড়ে। ⚡ শব্দ লিখলে আকাশের সব শব্দ মুছে যায়।',{time:[90,90,90]},g=>{
  let water=0;const sky=()=>{const e=g.q('#wl');if(e)e.style.height=water+'%'};
  const api=field(g,{every:()=>g.by(1.9,1.4,1),born:it=>{it.y=2;it.v=g.by(7,10,13)+rnd(6);it.zap=Math.random()<.08;it.el.textContent=(it.zap?'⚡ ':'💧 ')+it.w},move:(it,dt)=>it.y+=it.v*dt,gone:it=>it.y>97-water,
    hit:(it,a)=>{g.add(8);if(it.zap){g.add(a.items.length*8);water=Math.max(0,water-10);sky();a.clear()}},lost:()=>{water+=12;sky();if(water>=72)g.end(false,'বন্যায় ডুবে গেল!')}});
  g.timeUp=()=>{g.add((72-water)*3);g.end(true,'বর্ষা পার করলেন!')};
  g.q('#maF').insertAdjacentHTML('beforeend','<div id="wl" style="position:absolute;left:0;right:0;bottom:0;height:0;background:#0ea5e955"></div>')});
G('🪐','Typing Planet','আট গ্রহ, আট রকম মহাকর্ষ','প্রতিটি গ্রহের নিজস্ব নিয়ম। গ্রহপ্রতি ৪টি সফল শব্দ হলে পরের গ্রহে যাত্রা।',{},g=>{
  const PL=[['বুধ','☄️','দ্রুত! অল্প সময়'],['শুক্র','🌫️','কুয়াশা: শব্দ একটু পরে মিলিয়ে যায়'],['পৃথিবী','🌍','স্বাভাবিক'],['মঙ্গল','🔴','দুটি শব্দ একসঙ্গে'],['বৃহস্পতি','🟠','ভারী: শব্দটি দুইবার'],['শনি','🪐','ঘূর্ণি: শব্দ কাত হয়ে থাকে'],['ইউরেনাস','🔵','উল্টো: অক্ষর শেষ থেকে'],['নেপচুন','🌊','অন্ধকার: ইনপুট আড়াল']];let p=0,n=0,hp=5,tm=null;
  const next=()=>{if(tm)g.cancel(tm);tm=null;g.inp.classList.toggle('blind',p===7);if(p>=8)return g.end(true,'🌌 সৌরজগৎ জয়!');const[name,ic,rule]=PL[p];
    let w=g.word(),show=w,a=w;if(p===3){show=a=w+' '+g.word()}if(p===4){a=w+' '+w}if(p===6){a=clusters(w).reverse().join('')}
    g.html('<div style="font-size:54px">'+ic+'</div><div class="ma-sub">'+name+' — '+rule+' · '+bn(n)+'/৪ · '+hearts(hp)+'</div><div class="ma-word" id="pw" style="'+(p===5?'transform:rotate('+(rnd(2)?18:-18)+'deg)':'')+'">'+esc(show)+'</div>');g.progress((p*4+n)/32);
    const fail=()=>{if(!--hp)return g.end(false,name+' গ্রহে অভিযান শেষ।');next()};
    if(p===0)tm=g.after(g.by(8,6,4.5),fail);if(p===1)tm=g.after(g.by(2.5,1.7,1),()=>g.q('#pw').textContent='🌫️');
    g.ask({a,raw:1,spaces:a.includes(' '),ok:()=>{g.add(10+p*3);if(++n>=4){n=0;p++}next()},bad:fail})};next()});

/* ---------- ড্যাশবোর্ড, প্লেয়ার, অর্জন ---------- */
const hub=$('mjArena'),promo=$('mjPromo');
const play=document.createElement('div');play.id='mjPlay';play.hidden=true;play.setAttribute('role','dialog');play.setAttribute('aria-modal','true');
play.innerHTML='<div class="ma-head"><b id="maName"></b><button type="button" class="ma-btn" id="maSfx" aria-label="সাউন্ড ইফেক্ট">🔊</button><button type="button" class="ma-btn" id="maMusic" aria-label="ব্যাকগ্রাউন্ড মিউজিক">🎵</button><button type="button" class="ma-btn" id="maPause">⏸</button><button type="button" class="ma-btn" id="maRestart">↻</button><button type="button" class="ma-btn" id="maBack" aria-label="ড্যাশবোর্ডে ফিরুন">✕</button></div>'+
 '<div class="ma-hud" id="maHud">'+['সময়','স্কোর','সঠিক','ভুল','নির্ভুলতা','WPM'].map(t=>'<div><b>০</b><small>'+t+'</small></div>').join('')+'</div><div class="ma-track"><i id="maProg"></i></div>'+
 '<canvas id="maScene" role="img"></canvas><div class="ma-wrap"><div id="maStage"></div><canvas id="maFx" aria-hidden="true"></canvas></div><div id="maPowers"></div><div class="ma-msg" id="maMsg" aria-live="polite"></div>'+
 '<form id="maForm" autocomplete="off"><input id="maInput" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="এখানে টাইপ করুন" placeholder="এখানে টাইপ করুন…"><button type="submit" class="ma-btn main">জমা</button></form>';
document.body.appendChild(play);
scene=makeScene($('maScene'));fx=makePhysics($('maFx'));
const POWER={freeze:['❄️','সময় থামান'],double:['⭐','দ্বিগুণ পয়েন্ট'],shield:['🛡️','ভুল থেকে ঢাল'],time:['⏱️','বাড়তি সময়']};
const stageW=()=>$('maFx').clientWidth||360;
const spot=()=>{const s=$('maStage'),e=s.querySelector('[data-t],#maT,.ma-word')||s,a=e.getBoundingClientRect(),b=s.getBoundingClientRect();return[a.left-b.left+a.width/2,Math.min(b.height-20,Math.max(20,a.top-b.top+Math.min(a.height,80)/2))]};
function popScore(n){const[x,y]=spot();fx.score('+'+bn(n),x+60-rnd(120),y)}
function celebrate(g,hit){const[x,y]=spot(),id=g.def.id;
  if(id===6){AU.sfx('pop');fx.shards(x,y,18)}else if(id===5||id===7){AU.sfx('boom');fx.shards(x,y,22,25)}else if([23,76,93].includes(id))AU.sfx('shoot');else if([74,94,2].includes(id))AU.sfx('splash');
  AU.sfx('good',g.combo);fx.letters(String(hit).split(' ')[0],x,y);if(g.combo>2)fx.score('🔥×'+bn(g.combo),x,y+26,'#fb923c')}
function showPowers(g){const el=$('maPowers');el.innerHTML=g&&!g.over?g.powers.map((p,i)=>'<button type="button" class="ma-btn" data-power="'+i+'">'+POWER[p][0]+' '+POWER[p][1]+'</button>').join('')+(g.shield?'<span class="ma-chip">🛡️ চালু</span>':''):''}
$('maPowers').onclick=e=>{const b=e.target.closest('[data-power]');if(!b||!run||run.over||run.paused)return;const g=run,p=g.powers.splice(+b.dataset.power,1)[0];
  if(p==='freeze'){g.frozen=5000;g.say('❄️ ৫ সেকেন্ড সময় থেমে আছে','good')}if(p==='double'){g.dbl=g.t+10000;g.say('⭐ ১০ সেকেন্ড দ্বিগুণ পয়েন্ট','good')}if(p==='shield'){g.shield=1;g.say('🛡️ পরের ভুল মাফ','good')}
  if(p==='time'){if(g.limit){g.limit+=8;g.say('⏱️ ৮ সেকেন্ড বাড়ল','good')}else{g.frozen=4000;g.say('⏱️ ৪ সেকেন্ড বিরাম','good')}}
  AU.sfx('power');showPowers(g);g.inp.focus()};
const soundUi=()=>{$('maSfx').textContent=DB.sfx?'🔊':'🔇';$('maMusic').textContent='🎵';$('maMusic').style.opacity=DB.music?1:.35;$('maSfx').setAttribute('aria-pressed',DB.sfx);$('maMusic').setAttribute('aria-pressed',DB.music)};
$('maSfx').onclick=()=>{DB.sfx=!DB.sfx;save();soundUi();if(run&&!run.over)run.inp.focus()};
$('maMusic').onclick=()=>{DB.music=!DB.music;save();soundUi();if(DB.music&&run&&!run.over&&!run.paused)AU.music(SCENES[run.def.id-1][0]);else AU.stop();if(run&&!run.over)run.inp.focus()};
$('maInput').addEventListener('keydown',()=>AU.sfx('key'));
const ACH=[['first','🎮 First Game Completed',()=>DB.played>=1],['speed','⚡ Speed Master (৪০ WPM)',()=>DB.bestWpm>=40],['acc','🎯 Accuracy Master (১০টি গেমে গড় ৯৫%)',()=>DB.accN>=10&&DB.accSum/DB.accN>=95],['ten','🔟 10 Games Completed',()=>DB.played>=10],['fifty','🏅 50 Games Completed',()=>DB.played>=50],['pts','💰 1000 Points Earned',()=>DB.total>=1000],['perfect','💎 Perfect Typing',()=>DB.perfect],['daily','👑 Daily Champion',()=>Object.keys(DB.days).length>0]];
function toast(text,delay){setTimeout(()=>{const t=document.createElement('div');t.className='ma-toast';t.setAttribute('role','status');t.textContent=text;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)},delay||0)}
function panel(html){const s=$('maStage');s.innerHTML='<div class="ma-panel">'+html+'</div>';s.scrollTop=0}
function setPlaying(on){$('maForm').hidden=!on;$('maPause').hidden=!on;$('maHud').hidden=!on}
function stop(){AU.stop();if(fx)fx.clear();showPowers(null);clearInterval(loop);loop=null;if(run)run.over=true;run=null;const i=$('maInput');i.value='';i.classList.remove('blind');$('maProg').style.width='0';$('maMsg').textContent='';$('maPause').textContent='⏸';$('maStage').style.visibility=''}
function open(def){
  const top=DB.lv[def.id]||1;if(play.hidden||play.def!==def)level=top;
  if(play.hidden){opener=document.activeElement;history.pushState({mj:1},'');document.body.style.overflow='hidden'}
  stop();play.hidden=false;play.style.setProperty('--h',def.h);play.dataset.game=def.id;play.classList.toggle('dark',DB.theme==='dark');$('maName').textContent=def.icon+' '+def.name;setPlaying(false);fit();scene.set(def.id);
  const rec=DB.g[def.id];
  panel('<div class="ic">'+def.icon+'</div><h3>'+def.name+'</h3><p>'+def.how+'</p><p>ভাষা: <b>'+((def.lang||DB.lang)==='en'?'English':'বাংলা (ইউনিকোড)')+'</b>'+(rec?' · সেরা স্কোর: <b>'+bn(rec.best)+'</b>':'')+'</p><div class="ma-levels">'+Array.from({length:MAXLV},(_,i)=>i+1).map(n=>'<button type="button" class="ma-btn '+(n===level?'on':'')+'" data-lv="'+n+'" '+(n>top?'disabled aria-label="লেভেল '+n+' বন্ধ"':'')+'>'+(n>top?'🔒':(n%5===0?'👹':'')+bn(n))+'<i>'+'★'.repeat((DB.stars[def.id]||{})[n]||0)+'</i></button>').join('')+'</div><p><b>লেভেল '+bn(level)+' ('+['সহজ','মাঝারি','কঠিন'][tier(level)]+')</b>'+(level%5===0?' · 👹 বস লেভেল: দেড়গুণ পয়েন্ট':'')+' · পাস করতে: জিততে হবে, নির্ভুলতা অন্তত '+bn(needAcc(level))+'%'+(def.time?' (পুরো সময় খেললে অন্তত '+bn(needWords(level,scale(level,...def.time)))+'টি সঠিক)':'')+'</p><button type="button" class="ma-btn main" id="maStart">▶ Start Game</button>');
  $('maStage').querySelectorAll('[data-lv]:not(:disabled)').forEach(b=>b.onclick=()=>{level=+b.dataset.lv;open(def)});
  $('maStart').onclick=()=>start(def);
  play.def=def;
}
function start(def){
  stop();setPlaying(true);play.def=def;scene.set(def.id);
  run=new Run(def);scene.level(level);AU.unlock();AU.sfx('start');AU.music(SCENES[def.id-1][0]);run.inp.focus();def.run(run);run.hud();
  last=performance.now();loop=setInterval(()=>{const now=performance.now(),dt=Math.min(250,now-last);last=now;if(run)run.advance(dt)},50);
}
function pause(on){
  if(!run||run.over)return;run.paused=on;if(on)AU.stop();else AU.music(SCENES[run.def.id-1][0]);$('maPause').textContent=on?'▶':'⏸';$('maInput').disabled=on;$('maStage').style.visibility=on?'hidden':'';
  run.say(on?'বিরতি — চালু করতে ▶ চাপুন':'');if(!on)$('maInput').focus();
}
function close(fromPop){
  if(play.hidden)return;stop();scene.stop();$('maInput').disabled=false;play.hidden=true;document.body.style.overflow='';render();
  if(!fromPop&&history.state&&history.state.mj)history.back();
  if(opener&&opener.isConnected)opener.focus({preventScroll:true});
}
function finish(g,win,msg){
  clearInterval(loop);$('maInput').blur();g.inp.classList.remove('blind');
  const def=g.def,wpm=g.wpm,acc=g.acc,typed=g.total>0,old=DB.g[def.id]||{n:0,best:0,wpm:0,acc:0},record=g.score>old.best;
  /* লেভেল পাস: জয় + নির্ভুলতা; সময় ফুরিয়ে শেষ হলে ন্যূনতম সঠিক সংখ্যাও */
  const byTime=g.limit&&g.t>=g.limit*1000,short=byTime&&g.correct<needWords(g.lv,g.limit);
  const passed=!!(win&&typed&&acc>=needAcc(g.lv)&&!short);
  const stars=passed?(!g.wrong&&acc>=98?3:acc>=needAcc(g.lv)+5?2:1):0;
  if(stars){const st=DB.stars[def.id]||(DB.stars[def.id]={});st[g.lv]=Math.max(st[g.lv]||0,stars);save()}
  AU.stop();AU.sfx(passed?'win':'lose');showPowers(null);if(passed)fx.confetti();
  if(passed&&g.lv<MAXLV&&(DB.lv[def.id]||1)<=g.lv){DB.lv[def.id]=g.lv+1;save()}
  scene.win(passed);
  /* কিছু টাইপ না করা রাউন্ড হিসাবে ধরা হয় না */
  if(typed){
    DB.played++;DB.total+=g.score;DB.accSum+=acc;DB.accN++;
    if(g.good>=20){DB.bestWpm=Math.max(DB.bestWpm,wpm)}
    if(acc===100&&g.good>=30&&!g.wrong)DB.perfect=1;
    DB.g[def.id]={n:old.n+1,best:Math.max(old.best,g.score),wpm:Math.max(old.wpm,g.good>=20?wpm:0),acc:Math.max(old.acc,acc)};
    DB.recent=[def.id].concat(DB.recent.filter(i=>i!==def.id)).slice(0,8);
    let k=0;for(const[id,name,test]of ACH)if(!DB.ach.includes(id)&&test()){DB.ach.push(id);toast('অর্জন: '+name,k++*2700)}
    save();
  }
  setPlaying(false);$('maMsg').textContent='';$('maStage').style.visibility='';
  panel('<h3 class="ma-pop">'+(passed?'🏆 লেভেল '+bn(g.lv)+' পাস!':'🏁 Game Over')+'</h3>'+(passed?'<div class="ma-stars">'+[1,2,3].map(i=>'<span class="'+(i<=stars?'on':'')+'">★</span>').join('')+'</div>':'')+'<p>'+msg+'</p>'+(passed?'':'<p>লেভেল পাস হয়নি'+(win&&acc<needAcc(g.lv)?' — নির্ভুলতা অন্তত '+bn(needAcc(g.lv))+'% লাগবে':win&&short?' — অন্তত '+bn(needWords(g.lv,g.limit))+'টি সঠিক লাগবে':'')+'</p>')+'<div class="ma-stats">'+[['স্কোর',bn(g.score)],['সঠিক',bn(g.correct)],['ভুল',bn(g.wrong)],['নির্ভুলতা',typed?bn(acc)+'%':'—'],['WPM',bn(wpm)],['সময় (সে.)',bn(Math.round(g.t/1000))]].map(x=>'<div><b>'+x[1]+'</b><small>'+x[0]+'</small></div>').join('')+'</div>'+(typed&&record?'<p>🌟 নতুন ব্যক্তিগত রেকর্ড!</p>':'')+'<div class="ma-row">'+(passed&&g.lv<MAXLV?'<button type="button" class="ma-btn main" id="maNext">⏭ লেভেল '+bn(g.lv+1)+'</button>':'')+'<button type="button" class="ma-btn main" id="maAgain">↻ Play Again</button><button type="button" class="ma-btn" id="maHome">ড্যাশবোর্ডে ফিরুন</button></div>');
  $('maAgain').onclick=()=>start(def);if($('maNext'))$('maNext').onclick=()=>{level=g.lv+1;start(def)};$('maHome').onclick=()=>close();
}
let tab='all';
function card(d){const r=DB.g[d.id],fav=DB.fav.includes(d.id);
  return '<article class="ma-card" style="--h:'+d.h+'"><button type="button" class="ma-fav" data-fav="'+d.id+'" aria-pressed="'+fav+'" aria-label="প্রিয় তালিকা: '+d.name+'">'+(fav?'★':'☆')+'</button><span class="ic">'+d.icon+'</span><b>'+bn(d.id)+'. '+d.name+'</b><small>'+d.desc+(d.lang?' ('+(d.lang==='en'?'English':'বাংলা')+')':'')+'</small><span class="best">'+(DB.lv[d.id]>1?'লেভেল '+bn(DB.lv[d.id])+' · ':'')+(r?'সেরা '+bn(r.best)+' · '+bn(r.n)+' বার':'')+'</span><button type="button" class="ma-btn main" data-play="'+d.id+'">▶ Play</button></article>'}
const gridOf=list=>'<div class="ma-grid">'+list.map(card).join('')+'</div>';
function dashboard(){
  const keys=Object.keys(DB.g),acc=DB.accN?Math.round(DB.accSum/DB.accN):0,byIds=a=>a.map(i=>GAMES[i-1]).filter(Boolean);
  return '<div class="ma-stats">'+[['মোট খেলা',DB.played],['মোট স্কোর',DB.total],['সেরা WPM',DB.bestWpm],['গড় নির্ভুলতা',acc+'%'],['অগ্রগতি',keys.length+'/'+GAMES.length]].map(x=>'<div><b>'+bn(x[1])+'</b><small>'+x[0]+'</small></div>').join('')+'</div>'+
  '<div class="ma-meter"><i style="width:'+keys.length/GAMES.length*100+'%;background:var(--a-brand)"></i></div><h3>🏅 অর্জন</h3>'+ACH.map(a=>'<span class="ma-chip '+(DB.ach.includes(a[0])?'':'lock')+'">'+(DB.ach.includes(a[0])?'':'🔒 ')+a[1]+'</span>').join('')+
  '<h3>🕘 সম্প্রতি খেলা</h3>'+(DB.recent.length?gridOf(byIds(DB.recent)):'<p>এখনো কোনো গেম খেলা হয়নি।</p>')+
  '<h3>★ প্রিয় গেম</h3>'+(DB.fav.length?gridOf(byIds(DB.fav)):'<p>গেম কার্ডের ☆ চিহ্নে চাপ দিয়ে প্রিয় তালিকায় রাখুন।</p>')+
  '<h3>📈 ব্যক্তিগত সেরা</h3>'+(keys.length?'<div style="overflow:auto"><table><thead><tr><th>গেম</th><th>স্কোর</th><th>WPM</th><th>নির্ভুলতা</th></tr></thead><tbody>'+keys.map(Number).sort((a,b)=>a-b).filter(i=>GAMES[i-1]).map(i=>'<tr><td>'+GAMES[i-1].name+'</td><td>'+bn(DB.g[i].best)+'</td><td>'+bn(DB.g[i].wpm)+'</td><td>'+bn(DB.g[i].acc)+'%</td></tr>').join('')+'</tbody></table></div>':'<p>তথ্য নেই।</p>')+
  '<p>সব তথ্য শুধু এই ব্রাউজারে থাকে।</p><button type="button" class="ma-btn" data-reset="1">🗑 গেমের অগ্রগতি মুছুন</button>';
}
function render(){
  const list=$('maList');
  if(tab==='me'){list.innerHTML=dashboard();return}
  const q=$('maSearch').value.trim().toLowerCase(),c=$('maCat').value;
  const games=GAMES.filter(d=>(c==='all'||d.cat===+c)&&(!q||(d.name+' '+d.desc+' '+CATS[d.cat]+' '+d.id+' '+bn(d.id)).toLowerCase().includes(q))&&(tab==='all'||(tab==='fav'?DB.fav.includes(d.id):DB.g[d.id])));
  list.innerHTML=games.length?CATS.map((n,i)=>{const l=games.filter(d=>d.cat===i);return l.length?'<h3>'+n+' <small>('+bn(l.length)+')</small></h3>'+gridOf(l):''}).join(''):'<p>কোনো গেম পাওয়া যায়নি।</p>';
}
function theme(){const dark=DB.theme==='dark';[hub,promo,play].forEach(e=>e.classList.toggle('dark',dark));$('maTheme').textContent=dark?'☀️ লাইট':'🌙 ডার্ক'}
$('maCat').innerHTML='<option value="all">সব ক্যাটাগরি</option>'+CATS.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('');
$('maLang').value=DB.lang;$('maLang').onchange=e=>{DB.lang=e.target.value;save()};
$('maSearch').oninput=()=>{if(tab==='me')setTab('all');else render()};$('maCat').onchange=()=>{if(tab==='me')setTab('all');else render()};
function setTab(t){tab=t;$('maTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));render()}
$('maTabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)};
$('maTheme').onclick=()=>{DB.theme=DB.theme==='dark'?'light':'dark';save();theme()};
$('maList').onclick=e=>{
  const p=e.target.closest('[data-play]'),f=e.target.closest('[data-fav]');
  if(p)open(GAMES[p.dataset.play-1]);
  else if(f){const id=+f.dataset.fav;DB.fav=DB.fav.includes(id)?DB.fav.filter(i=>i!==id):DB.fav.concat(id);save();const y=window.scrollY;render();window.scrollTo(0,y)}
  else if(e.target.closest('[data-reset]')&&confirm('নতুন ৯৫টি গেমের সব স্কোর ও অর্জন মুছে ফেলবেন?')){const{theme:t,lang}=DB;DB=Object.assign(blank(),{theme:t,lang});save();render()}
};
$('maInput').addEventListener('input',()=>run&&run.input());
$('maForm').addEventListener('submit',e=>{e.preventDefault();if(run)run.submit()});
['paste','drop'].forEach(t=>$('maInput').addEventListener(t,e=>e.preventDefault()));
$('maPause').onclick=()=>run&&pause(!run.paused);
$('maRestart').onclick=()=>{$('maInput').disabled=false;start(play.def)};
$('maBack').onclick=()=>close();
window.addEventListener('popstate',()=>close(true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!play.hidden)close()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)AU.stop();if(document.hidden&&run&&!run.over)pause(true)});
/* মোবাইল কিবোর্ড খুললে খেলার পর্দা দৃশ্যমান অংশে রাখা */
function fit(){const v=window.visualViewport;if(v){play.style.height=v.height+'px';play.style.top=v.offsetTop+'px';play.classList.toggle('short',v.height<540)}}
if(window.visualViewport){visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}
/* বিদ্যমান "Play with Word" ট্যাবের সঙ্গে দেখানো/লুকানো — আগের কোড অপরিবর্তিত */
const old=$('typingGame');
const sync=()=>{hub.hidden=promo.hidden=old.hidden};
new MutationObserver(sync).observe(old,{attributes:true,attributeFilter:['hidden']});
$('maJump').onclick=()=>hub.scrollIntoView({behavior:'smooth',block:'start'});
soundUi();theme();render();sync();

window.mjArena={GAMES,get run(){return run},get DB(){return DB}};
})();
