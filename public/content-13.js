/* App 1.3 content (used only where the matching featureOn(...) is on: app build, test site, previews). */
// home-quests: real-life family quests for the daily mission (every phrase already has a recording)
window.HOME_QUESTS = [
  { ne: "खाना धेरै मिठो छ!", rom: "khaanaa dherai mitho chha!", en: "The food is very delicious!", go: "🍛 Dinner quest! Tell whoever cooked tonight:", when: "eve" },
  { ne: "शुभ बिहानी!", rom: "shubha bihaani!", en: "Good morning!", go: "☀️ Morning quest! Wish Hajuraama, Hajurbaa or Aama good morning:", when: "morn" },
  { ne: "धन्यवाद", rom: "dhanyabaad", en: "Thank you", go: "🙏 After the meal, thank the cook:", when: "eve" },
  { ne: "म अघाएँ", rom: "ma aghaaen", en: "I am full", go: "🍽️ When you finish eating, say you're full:", when: "eve" },
  { ne: "मलाई भोक लाग्यो", rom: "malaai bhok laagyo", en: "I am hungry", go: "🥣 Before a meal, tell Aama or Baba:" },
  { ne: "मलाई तिर्खा लाग्यो", rom: "malaai tirkhaa laagyo", en: "I am thirsty", go: "💧 Ask for water the Nepali way:" },
  { ne: "बस्नुहोस्", rom: "basnuhos", en: "Please sit down", go: "🪑 When a guest arrives, offer them a seat:" },
  { ne: "खानुहोस्", rom: "khaanuhos", en: "Please eat", go: "🍲 Pass a plate to someone and say:" },
  { ne: "तपाईंलाई कस्तो छ?", rom: "tapaainlaai kasto chha?", en: "How are you?", go: "📞 Call or video-call Hajuraama or Hajurbaa and ask:" },
  { ne: "शुभ रात्रि!", rom: "shubha raatri!", en: "Good night!", go: "🌙 Bedtime quest! Say good night to everyone at home:", when: "eve" },
  { ne: "फेरि भेटौँला", rom: "pheri bhetaunlaa", en: "See you again", go: "👋 When a guest leaves, say:" },
  { ne: "माफ गर्नुहोस्", rom: "maaph garnuhos", en: "Excuse me / Sorry", go: "😊 If you bump into someone today, say:" }
];
// fast-tracks: 3-minute survival modules for visits and trips (phrases come from the First Steps lessons, recordings included)
window.FASTTRACKS = [
  { id: "ft-tea", pic: "☕", art: "w-milk-tea", en: "Order tea", ne: "चिया मगाऔँ", tip: "Tea stalls are everywhere in Nepal. Ask for दूध चिया for sweet milk tea.",
    words: ["चिया", "दूध चिया", "चिनी बिना", "दुई कप", "जम्मा कति भयो?", "धन्यवाद"] },
  { id: "ft-bazaar", pic: "🛍️", art: "li-first-market", en: "At the bazaar", ne: "बजारमा", tip: "Bargaining with a smile is normal in a bazaar, but not in shops with fixed prices.",
    words: ["यसको कति पर्छ?", "मलाई यो चाहिन्छ", "धेरै महङ्गो भयो!", "अलि सस्तो गर्नुहोस्", "मलाई यो मन पर्यो", "चाहिँदैन, धन्यवाद"] },
  { id: "ft-family", pic: "🙏", art: "li-respect-family", en: "Meet the relatives", ne: "नातेदारलाई भेट्दा", tip: "Greet elders with नमस्कार and palms together, and always use तपाईं (polite 'you'), never तँ.",
    words: ["नमस्कार", "तपाईंलाई कस्तो छ?", "मलाई सञ्चै छ", "तपाईंलाई भेटेर खुसी लाग्यो", "बस्नुहोस्", "फेरि भेटौँला"] },
  { id: "ft-taxi", pic: "🚕", art: "w-taxi", en: "Taxi & directions", ne: "ट्याक्सी र बाटो", tip: "Agree on the price or ask for the meter before the taxi starts.",
    words: ["मिटरमा जानुहुन्छ?", "कति लिनुहुन्छ?", "दायाँ", "बायाँ", "सिधा जानुहोस्", "यहाँ रोक्नुहोस्!"] },
  { id: "ft-help", pic: "🆘", art: "w-hospital", en: "Help & feeling ill", ne: "सहायता", tip: "Jeevan Jal (जीवन जल) is the rehydration salt sold at every pharmacy.",
    words: ["गुहार! / मद्दत गर्नुहोस्!", "शौचालय / चर्पी कहाँ छ?", "मलाई सन्चो छैन", "मेरो पेट दुख्यो", "औषधी पसल कहाँ छ?", "म हराएँ, बाटो बिर्सिएँ"] }
];
// lullaby: gentle bedtime lullabies (लोरी), one recording per line
window.LORIS = [
  { id: "lori-1", ne: "निदाऊ नानी", rom: "nidaau naani", en: "Sleep, little one", lines: [
    { ne: "निदाऊ नानी, निदाऊ।", rom: "nidaau naani, nidaau.", en: "Sleep, little one, sleep." },
    { ne: "जून आयो आकाशमा।", rom: "jun aayo aakaashmaa.", en: "The moon has come into the sky." },
    { ne: "तारा हाँस्छन् झिलिमिली।", rom: "taaraa haanschhan jhilimili.", en: "The stars smile, twinkle twinkle." },
    { ne: "पाण्डु सुत्यो डालीमा।", rom: "paandu sutyo daalimaa.", en: "Pandu is asleep on his branch." },
    { ne: "आमाको काखमा, मीठो सपना।", rom: "aamaako kaakhmaa, mitho sapanaa.", en: "In Aama's lap, sweet dreams." } ] },
  { id: "lori-2", ne: "सुत बाबु सुत", rom: "suta baabu suta", en: "Sleep, my dear, sleep", lines: [
    { ne: "सुत बाबु सुत, सुत है।", rom: "suta baabu suta, suta hai.", en: "Sleep, my dear, sleep now." },
    { ne: "चरी गइन् गुँडमा।", rom: "chari gain gundmaa.", en: "The little bird has gone to her nest." },
    { ne: "हावा गायो सुसेली।", rom: "haawaa gaayo suseli.", en: "The wind sang a soft whistle." },
    { ne: "हिमालमा जून चम्क्यो।", rom: "himaalmaa jun chamkyo.", en: "The moon shone on the Himalaya." },
    { ne: "शुभ रात्रि, मीठो सपना।", rom: "shubha raatri, mitho sapanaa.", en: "Good night, sweet dreams." } ] }
];
// riddle-hunt: more riddles in the गाउँखाने कथा style (answers already have pictures and recordings)
window.RIDDLES_13 = [
  { ne: "जति काट्यो उति बढ्छ — के हो?", say: "जति काट्यो उति बढ्छ। के हो?", rom: "jati kaatyo uti badhchha — ke ho?", en: "The more you cut it, the more it grows — what is it?",
    answer: { ne: "कपाल", rom: "kapaal", en: "hair", pic: "💇" } },
  { ne: "दिनभरि आकाशमा, साँझ परे घर जान्छ — के हो?", say: "दिनभरि आकाशमा, साँझ परे घर जान्छ। के हो?", rom: "dinbhari aakaashmaa, saanjh pare ghar jaanchha — ke ho?", en: "In the sky all day, goes home in the evening — what is it?",
    answer: { ne: "घाम", rom: "ghaam", en: "sunshine", pic: "☀️" } },
  { ne: "रातभरि झिलिमिली, बिहान लुक्छ — के हो?", say: "रातभरि झिलिमिली, बिहान लुक्छ। के हो?", rom: "raatbhari jhilimili, bihaan lukchha — ke ho?", en: "Twinkles all night, hides in the morning — what is it?",
    answer: { ne: "तारा", rom: "taaraa", en: "star", pic: "⭐" } },
  { ne: "दुई भाइ छेउछेउमा, कहिल्यै भेट हुँदैन — के हो?", say: "दुई भाइ छेउछेउमा, कहिल्यै भेट हुँदैन। के हो?", rom: "dui bhaai chheuchheumaa, kahilyai bhet hundaina — ke ho?", en: "Two brothers side by side who never meet — what are they?",
    answer: { ne: "कान", rom: "kaan", en: "ear", pic: "👂" } },
  { ne: "पानीबाट जन्मन्छ, पानीमै हराउँछ — के हो?", say: "पानीबाट जन्मन्छ, पानीमै हराउँछ। के हो?", rom: "paanibaata janmanchha, paanimai haraaunchha — ke ho?", en: "Born from water, disappears in water — what is it?",
    answer: { ne: "नुन", rom: "nun", en: "salt", pic: "🧂" } },
  { ne: "सधैँ अनुहारको बीचमा, सुगन्ध चिन्छ — के हो?", say: "सधैँ अनुहारको बीचमा, सुगन्ध चिन्छ। के हो?", rom: "sadhain anuhaarko bichmaa, sugandha chinchha — ke ho?", en: "Always in the middle of your face, it knows every smell — what is it?",
    answer: { ne: "नाक", rom: "naak", en: "nose", pic: "👃" } },
  { ne: "जहाँ गए पनि आफ्नो घर बोकेर हिँड्छ — के हो?", say: "जहाँ गए पनि आफ्नो घर बोकेर हिँड्छ। के हो?", rom: "jahaan gae pani aaphno ghar bokera hindchha — ke ho?", en: "Wherever it goes, it carries its house — what is it?",
    answer: { ne: "कछुवा", rom: "kachhuwaa", en: "turtle", pic: "🐢" } },
  { ne: "चार खुट्टा छन् तर कहिल्यै हिँड्दैन — के हो?", say: "चार खुट्टा छन् तर कहिल्यै हिँड्दैन। के हो?", rom: "chaar khuttaa chhan tara kahilyai hindaina — ke ho?", en: "It has four legs but never walks — what is it?",
    answer: { ne: "कुर्सी", rom: "kursi", en: "chair", pic: "🪑" } },
  { ne: "पानी परेपछि घाम लाग्दा आकाशमा सात रङ — के हो?", say: "पानी परेपछि घाम लाग्दा आकाशमा सात रङ। के हो?", rom: "paani parepachhi ghaam laagdaa aakaashmaa saat rang — ke ho?", en: "Sun after the rain, seven colours in the sky — what is it?",
    answer: { ne: "इन्द्रेणी", rom: "indreni", en: "rainbow", pic: "🌈" } },
  { ne: "पाँच भाइ एउटै घरमा बस्छन् — के हो?", say: "पाँच भाइ एउटै घरमा बस्छन्। के हो?", rom: "paanch bhaai eutai gharmaa baschhan — ke ho?", en: "Five brothers live in one house — what is it?",
    answer: { ne: "हात", rom: "haat", en: "hand", pic: "✋" } },
  { ne: "भुन भुन गर्छ, फूलबाट मिठो मह बनाउँछ — के हो?", say: "भुन भुन गर्छ, फूलबाट मिठो मह बनाउँछ। के हो?", rom: "bhun bhun garchha, phulbaata mitho maha banaaunchha — ke ho?", en: "It goes buzz buzz and makes sweet honey from flowers — what is it?",
    answer: { ne: "माहुरी", rom: "maahuri", en: "honeybee", pic: "🐝" } },
  { ne: "पानीमा बस्छ, टर्र टर्र कराउँछ — के हो?", say: "पानीमा बस्छ, टर्र टर्र कराउँछ। के हो?", rom: "paanimaa baschha, tarra tarra karaaunchha — ke ho?", en: "It lives in water and croaks 'tarra tarra' — what is it?",
    answer: { ne: "भ्यागुतो", rom: "bhyaaguto", en: "frog", pic: "🐸" } },
  { ne: "आकाशमा सेतो कपास, पानी बोकेर हिँड्छ — के हो?", say: "आकाशमा सेतो कपास, पानी बोकेर हिँड्छ। के हो?", rom: "aakaashmaa seto kapaas, paani bokera hindchha — ke ho?", en: "White cotton in the sky that carries water — what is it?",
    answer: { ne: "बादल", rom: "baadal", en: "cloud", pic: "☁️" } },
  { ne: "काट्दा आँखाबाट आँसु झार्छ — के हो?", say: "काट्दा आँखाबाट आँसु झार्छ। के हो?", rom: "kaatdaa aankhaabaata aansu jhaarchha — ke ho?", en: "When you cut it, it makes your eyes cry — what is it?",
    answer: { ne: "प्याज", rom: "pyaaj", en: "onion", pic: "🧅" } },
  { ne: "बिहानै सबैलाई ब्युँझाउँछ — के हो?", say: "बिहानै सबैलाई ब्युँझाउँछ। के हो?", rom: "bihaanai sabailaai byunjhaaunchha — ke ho?", en: "Early every morning it wakes everyone up — what is it?",
    answer: { ne: "कुखुरा", rom: "kukhuraa", en: "chicken / rooster", pic: "🐓" } },
  { ne: "जति खुवायो उति बढ्छ, पानी खायो भने मर्छ — के हो?", say: "जति खुवायो उति बढ्छ, पानी खायो भने मर्छ। के हो?", rom: "jati khuwaayo uti badhchha, paani khaayo bhane marchha — ke ho?", en: "The more you feed it the bigger it grows; give it water and it dies — what is it?",
    answer: { ne: "आगो", rom: "aago", en: "fire", pic: "🔥" } }
];
// family-packets: extra family cheers to record (the app voice says them until a family member records their own)
window.FAMILY_PHRASES_13 = ["स्याबास बाबु!", "स्याबास नानी!"];
// fest-corner: Deusi-Bhailo call and response (Pandu calls, the child answers on the madal)
window.DEUSI = { title: { ne: "देउसी भैलो", rom: "deusi bhailo", en: "Deusi-Bhailo" },
  calls: [
    { ne: "भन मेरा भाइ हो, देउसी रे!", rom: "bhana meraa bhaai ho, deusi re!", en: "Sing along, my brothers: Deusi re!", answer: "देउसी रे!" },
    { ne: "झिलिमिली बत्ती, देउसी रे!", rom: "jhilimili batti, deusi re!", en: "Twinkling lights: Deusi re!", answer: "देउसी रे!" },
    { ne: "हे औँसीको बारो, भैलो!", rom: "he aunsiko baaro, bhailo!", en: "On this new-moon night: Bhailo!", answer: "भैलो!" },
    { ne: "गाईतिहारो, भैलो!", rom: "gaaitihaaro, bhailo!", en: "Cow Tihar is here: Bhailo!", answer: "भैलो!" } ],
  answers: ["देउसी रे!", "भैलो!"] };
// feed-pandu: snacks the child buys for Pandu with the stars they earned
window.PANDU_FOODS = [
  { ne: "स्याउ", rom: "syaau", en: "apple", art: "w-apple", pic: "🍎", cost: 2 },
  { ne: "केरा", rom: "keraa", en: "banana", art: "w-banana", pic: "🍌", cost: 2 },
  { ne: "चिया", rom: "chiyaa", en: "tea", art: "w-milk-tea", pic: "☕", cost: 3 },
  { ne: "दही", rom: "dahi", en: "yogurt", art: "w-yogurt", pic: "🥣", cost: 4 },
  { ne: "सेलरोटी", rom: "selroti", en: "sel roti", art: "w-sel-roti", pic: "🍩", cost: 5 },
  { ne: "मोमो", rom: "momo", en: "momo", art: "w-momo", pic: "🥟", cost: 8 }];
window.PANDU_FEED = { title: { ne: "पाण्डुलाई खुवाऊ", rom: "paandulaai khuwaau", en: "Feed Pandu" },
  yum: { ne: "आहा! मिठो छ, धन्यवाद!", rom: "aahaa! mitho chha, dhanyabaad!", en: "Yum! It's delicious, thank you!" },
  full: { ne: "म अघाएँ! भोलि फेरि आउनू है।", rom: "ma aghaaen! bholi pheri aaunu hai.", en: "I'm full! Come again tomorrow, okay?" } };
// room-nope: what Pandu says after naming the thing a child tapped by mistake in the room hunt
window.ROOM_NOPE = { ne: "उहुँ! फेरि खोजौँ।", rom: "uhun! pheri khojaun.", en: "Nope! Let's look again." };
// talk-pandu: two-turn chats; the child picks a reply bubble, Pandu answers it
window.PANDU_TALKS = [
  { id: "talk-hello", en: "How are you?", ne: "के छ खबर?", turns: [
    { ne: "के छ खबर?", rom: "ke chha khabar?", en: "How are you? What's up?", choices: [
      { ne: "मलाई सञ्चै छ", rom: "malaai sanchai chha", en: "I'm fine", pic: "🙂", reply: { ne: "राम्रो! म पनि सञ्चै छु।", rom: "raamro! ma pani sanchai chhu.", en: "Great! I'm fine too.", act: "🤗" } },
      { ne: "मलाई भोक लाग्यो", rom: "malaai bhok laagyo", en: "I'm hungry", pic: "😋", reply: { ne: "ल, यो रोटी खाऊ!", rom: "la, yo roti khaau!", en: "Here, eat this roti!", act: "🫓" } },
      { ne: "मलाई निद्रा लाग्यो", rom: "malaai nidraa laagyo", en: "I'm sleepy", pic: "😴", reply: { ne: "ल, अलिकति आराम गर है।", rom: "la, alikati aaraam gara hai.", en: "Okay, rest a little.", act: "🛏️" } } ] },
    { ne: "अब के गरौँ?", rom: "aba ke garaun?", en: "What shall we do now?", choices: [
      { ne: "चङ्गा उडाऔँ", rom: "changaa udaaun", en: "Let's fly a kite", pic: "🪁", art: "w-kite", reply: { ne: "वाह! चङ्गा माथि माथि उड्यो!", rom: "waah! changaa maathi maathi udyo!", en: "Wow! The kite flew up, up high!", act: "🪁" } },
      { ne: "बल खेलौँ", rom: "bal khelaun", en: "Let's play ball", pic: "⚽", reply: { ne: "ल, बल समात!", rom: "la, bal samaata!", en: "Here, catch the ball!", act: "⚽" } },
      { ne: "कथा सुनौँ", rom: "kathaa sunaun", en: "Let's hear a story", pic: "📖", reply: { ne: "ल सुन, एकादेशमा एउटा सानो पाण्डु थियो।", rom: "la suna, ekaadeshmaa euta saano paandu thiyo.", en: "Listen: once upon a time there was a little panda.", act: "📖" } } ] } ] },
  { id: "talk-likes", en: "What do you like?", ne: "तिमीलाई के मन पर्छ?", turns: [
    { ne: "तिमीलाई के मन पर्छ?", rom: "timilaai ke man parchha?", en: "What do you like?", choices: [
      { ne: "मलाई मोमो मन पर्छ", rom: "malaai momo man parchha", en: "I like momo", pic: "🥟", art: "w-momo", reply: { ne: "म पनि! मोमो मिठो हुन्छ।", rom: "ma pani! momo mitho hunchha.", en: "Me too! Momo is delicious.", act: "🥟" } },
      { ne: "मलाई खेल्न मन पर्छ", rom: "malaai khelna man parchha", en: "I like playing", pic: "🤸", reply: { ne: "ल, सँगै खेलौँ!", rom: "la, sangai khelaun!", en: "Let's play together!", act: "🤸" } },
      { ne: "मलाई कथा मन पर्छ", rom: "malaai kathaa man parchha", en: "I like stories", pic: "📖", reply: { ne: "म तिमीलाई कथा सुनाउँछु।", rom: "ma timilaai kathaa sunaaunchhu.", en: "I'll tell you a story.", act: "📖" } } ] },
    { ne: "भोलि फेरि भेटौँ?", rom: "bholi pheri bhetaun?", en: "Shall we meet again tomorrow?", choices: [
      { ne: "हुन्छ", rom: "hunchha", en: "Okay!", pic: "👍", reply: { ne: "ल, भोलि भेटौँला! बाई बाई!", rom: "la, bholi bhetaunlaa! baai baai!", en: "Okay, see you tomorrow! Bye bye!", act: "👋" } },
      { ne: "फेरि भेटौँला", rom: "pheri bhetaunlaa", en: "See you again", pic: "🙏", reply: { ne: "ल, भोलि भेटौँला! बाई बाई!", rom: "la, bholi bhetaunlaa! baai baai!", en: "Okay, see you tomorrow! Bye bye!", act: "👋" } },
      { ne: "बाई बाई!", rom: "baai baai!", en: "Bye bye!", pic: "👋", reply: { ne: "ल, भोलि भेटौँला! बाई बाई!", rom: "la, bholi bhetaunlaa! baai baai!", en: "Okay, see you tomorrow! Bye bye!", act: "👋" } } ] } ] }];
