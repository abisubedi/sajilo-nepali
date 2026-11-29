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
    answer: { ne: "नाक", rom: "naak", en: "nose", pic: "👃" } }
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
