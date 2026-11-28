import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "or" | "hi";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "or", label: "ଓଡ଼ିଆ" },
  { code: "hi", label: "हिन्दी" },
];

const en = {
  nav_home: "Home", nav_shop: "Shop", nav_artisans: "Artisans", nav_crafts: "Crafts of Odisha", nav_sell: "Sell with us", nav_cart: "Cart",
  hero_kicker: "Living heritage of Kalinga",
  hero_title: "Handmade by Odisha's master artisans",
  hero_sub: "Buy directly from the hands that carve, paint and weave. Every rupee reaches the artisan's village.",
  hero_cta: "Explore the collection", hero_cta2: "I am an artisan",
  stat_artisans: "Artisans", stat_crafts: "Craft traditions", stat_villages: "Villages", stat_share: "Paid to the maker",
  crafts_title: "Crafts of Odisha", crafts_sub: "Centuries-old traditions, each from its own village.",
  featured_title: "Featured masterpieces", view_all: "View all",
  how_title: "How Karukriti helps artisans", 
  how1_t: "Showcase", how1_d: "A free digital storefront with photos, story and the craft's history.",
  how2_t: "Tell the story", how2_d: "Every product carries the maker's name, village and the time it took.",
  how3_t: "Reach buyers", how3_d: "In English, Odia and Hindi, so the artisan and buyer both understand.",
  how4_t: "Earn fairly", how4_d: "Artisans set the price and keep 90% of every sale.",
  artisans_title: "Meet the makers", artisans_sub: "The families keeping Odisha's traditions alive.",
  nav_about: "About us", about_kicker: "Our purpose", about_title: "About Karukriti",
  about_sub: "A bridge between Odisha's handmade heritage and people who value it.",
  about_story_title: "Tradition deserves a wider horizon",
  about_body: "Karukriti helps artisans present their handmade products, share the stories behind their craft and connect directly with buyers. By bringing product discovery, cultural storytelling and fair earning opportunities together, we aim to help traditional skills become sustainable livelihoods.",
  about_mission_title: "Our promise",
  about_mission_body: "Every product should carry the maker's name, every story should honour its roots, and every sale should create meaningful value for the artisan.",
  leadership_title: "Meet our leadership", leadership_sub: "The team guiding Karukriti's mission.",
  role_chairman: "Chairman", role_ceo: "CEO", role_cfo: "CFO", role_coo: "COO",
  leader_bishnu: "Shri Bishnu Prasad Sahoo", leader_swayum: "Shri Swayumsidhha Mohapatra",
  leader_kavita: "Shri Kavita Prasad", leader_subhankar: "Shri Subhankar Majhi",
  previous_maker: "Previous maker", next_maker: "Next maker", pause_makers: "Pause maker slides", play_makers: "Play maker slides", go_to_maker: "Go to maker",
  story: "Story", by: "by", from: "from", add_cart: "Add to cart", added: "Added to cart", days_make: "days to make",
  all: "All", search: "Search products…", sort_low: "Price: low to high", sort_high: "Price: high to low", sort_feat: "Featured",
  no_results: "No products match.", shop_title: "The collection", shop_sub: "Authentic handmade art, sold by the artisans themselves.",
  cart_title: "Your cart", cart_empty: "Your cart is empty.", total: "Total", checkout: "Place order", remove: "Remove",
  artisan_share: "Goes to artisans", order_done: "Thank you! Your order is placed and the artisans have been notified.",
  sell_title: "Bring your craft online", sell_sub: "Join free. List your products, tell your story, and earn from buyers across India.",
  f_name: "Your name", f_phone: "Phone number", f_village: "Village / district", f_craft: "Your craft", f_submit: "Register as artisan",
  f_done: "Welcome to Karukriti! Our team will call you within 2 days to photograph your work.",
  calc_title: "Earnings calculator", calc_price: "Price per piece (₹)", calc_qty: "Pieces sold per month", calc_month: "You earn per month",
  calc_note: "Karukriti keeps only 10% for shipping and support.",
  footer_tag: "A digital home for the handmade heritage of Odisha.", footer_made: "Made for artisans, with respect.",
  quote: "“Every stroke carries the prayer of my grandfather.”", lang: "Language", minutes_back: "Back to shop",
  qty: "Qty", craft_story: "About this craft", maker: "The maker",
};
type Dict = typeof en;

const or: Dict = {
  nav_home: "ମୂଳ ପୃଷ୍ଠା", nav_shop: "ଦୋକାନ", nav_artisans: "କାରିଗର", nav_crafts: "ଓଡ଼ିଶାର କଳା", nav_sell: "ଆମ ସହ ବିକ୍ରି କରନ୍ତୁ", nav_cart: "ଟୋକେଇ",
  hero_kicker: "କଳିଙ୍ଗର ଜୀବନ୍ତ ଐତିହ୍ୟ",
  hero_title: "ଓଡ଼ିଶାର ଶ୍ରେଷ୍ଠ କାରିଗରଙ୍କ ହାତତିଆରି",
  hero_sub: "ଖୋଦେଇ, ଚିତ୍ର ଓ ବୁଣାକାର ହାତରୁ ସିଧାସଳଖ କିଣନ୍ତୁ। ପ୍ରତିଟି ଟଙ୍କା କାରିଗରଙ୍କ ଗାଁରେ ପହଞ୍ଚେ।",
  hero_cta: "ସଂଗ୍ରହ ଦେଖନ୍ତୁ", hero_cta2: "ମୁଁ ଜଣେ କାରିଗର",
  stat_artisans: "କାରିଗର", stat_crafts: "କଳା ପରମ୍ପରା", stat_villages: "ଗ୍ରାମ", stat_share: "କାରିଗରଙ୍କୁ ଦିଆଯାଏ",
  crafts_title: "ଓଡ଼ିଶାର କଳା", crafts_sub: "ଶତାବ୍ଦୀ ପୁରୁଣା ପରମ୍ପରା, ପ୍ରତ୍ୟେକ ନିଜ ଗାଁରୁ।",
  featured_title: "ବିଶେଷ କଳାକୃତି", view_all: "ସବୁ ଦେଖନ୍ତୁ",
  how_title: "କାରୁକୃତି କିପରି କାରିଗରଙ୍କୁ ସାହାଯ୍ୟ କରେ",
  how1_t: "ପ୍ରଦର୍ଶନ", how1_d: "ଫଟୋ, କାହାଣୀ ଓ କଳାର ଇତିହାସ ସହ ମାଗଣା ଡିଜିଟାଲ ଦୋକାନ।",
  how2_t: "କାହାଣୀ କୁହନ୍ତୁ", how2_d: "ପ୍ରତି ଦ୍ରବ୍ୟରେ କାରିଗରଙ୍କ ନାମ, ଗାଁ ଓ ଲାଗିଥିବା ସମୟ।",
  how3_t: "କ୍ରେତାଙ୍କ ପାଖରେ ପହଞ୍ଚନ୍ତୁ", how3_d: "ଇଂରାଜୀ, ଓଡ଼ିଆ ଓ ହିନ୍ଦୀରେ।",
  how4_t: "ଉଚିତ ରୋଜଗାର", how4_d: "କାରିଗର ଦାମ ଠିକ କରନ୍ତି ଓ ୯୦% ରଖନ୍ତି।",
  artisans_title: "କାରିଗରଙ୍କୁ ଭେଟନ୍ତୁ", artisans_sub: "ଓଡ଼ିଶାର ପରମ୍ପରାକୁ ଜୀବିତ ରଖୁଥିବା ପରିବାର।",
  nav_about: "ଆମ ବିଷୟରେ", about_kicker: "ଆମର ଉଦ୍ଦେଶ୍ୟ", about_title: "କାରୁକୃତି ବିଷୟରେ",
  about_sub: "ଓଡ଼ିଶାର ହାତତିଆରି ଐତିହ୍ୟ ଓ ତାହାକୁ ସମ୍ମାନ କରୁଥିବା ଲୋକଙ୍କ ମଧ୍ୟରେ ଏକ ସେତୁ।",
  about_story_title: "ପରମ୍ପରା ଅଧିକ ଦୂର ଯିବା ଉଚିତ",
  about_body: "କାରୁକୃତି କାରିଗରଙ୍କୁ ହାତତିଆରି ଦ୍ରବ୍ୟ ପ୍ରଦର୍ଶନ କରିବା, କଳାର କାହାଣୀ କହିବା ଓ କ୍ରେତାଙ୍କ ସହ ସିଧାସଳଖ ଯୋଡ଼ି ହେବାରେ ସାହାଯ୍ୟ କରେ। ଉତ୍ପାଦ ଖୋଜା, ସାଂସ୍କୃତିକ କାହାଣୀ ଓ ଉଚିତ ରୋଜଗାରକୁ ଏକାଠି କରି ପାରମ୍ପରିକ ଦକ୍ଷତାକୁ ସ୍ଥାୟୀ ଜୀବିକା କରିବା ଆମର ଲକ୍ଷ୍ୟ।",
  about_mission_title: "ଆମର ପ୍ରତିଶ୍ରୁତି",
  about_mission_body: "ପ୍ରତି ଦ୍ରବ୍ୟରେ କାରିଗରଙ୍କ ନାମ ରହିବ, ପ୍ରତି କାହାଣୀ ନିଜ ମୂଳକୁ ସମ୍ମାନ ଦେବ ଓ ପ୍ରତି ବିକ୍ରି କାରିଗରଙ୍କ ପାଇଁ ମୂଲ୍ୟବାନ ହେବ।",
  leadership_title: "ଆମ ନେତୃତ୍ୱଙ୍କୁ ଭେଟନ୍ତୁ", leadership_sub: "କାରୁକୃତିର ଲକ୍ଷ୍ୟକୁ ଆଗକୁ ନେଉଥିବା ଦଳ।",
  role_chairman: "ଅଧ୍ୟକ୍ଷ", role_ceo: "ମୁଖ୍ୟ କାର୍ଯ୍ୟନିର୍ବାହୀ", role_cfo: "ମୁଖ୍ୟ ଆର୍ଥିକ ଅଧିକାରୀ", role_coo: "ମୁଖ୍ୟ ପରିଚାଳନା ଅଧିକାରୀ",
  leader_bishnu: "ଶ୍ରୀ ବିଷ୍ଣୁ ପ୍ରସାଦ ସାହୁ", leader_swayum: "ଶ୍ରୀ ସ୍ୱୟମ୍ସିଦ୍ଧ ମହାପାତ୍ର",
  leader_kavita: "ଶ୍ରୀ କବିତା ପ୍ରସାଦ", leader_subhankar: "ଶ୍ରୀ ଶୁଭଙ୍କର ମାଝି",
  previous_maker: "ପୂର୍ବ କାରିଗର", next_maker: "ପରବର୍ତ୍ତୀ କାରିଗର", pause_makers: "କାରିଗର ସ୍ଲାଇଡ ବନ୍ଦ କରନ୍ତୁ", play_makers: "କାରିଗର ସ୍ଲାଇଡ ଚଲାନ୍ତୁ", go_to_maker: "କାରିଗରଙ୍କୁ ଯାଆନ୍ତୁ",
  story: "କାହାଣୀ", by: "ନିର୍ମାତା", from: "ସ୍ଥାନ", add_cart: "ଟୋକେଇରେ ରଖନ୍ତୁ", added: "ଟୋକେଇରେ ରଖାଗଲା", days_make: "ଦିନ ଲାଗିଲା",
  all: "ସବୁ", search: "ଦ୍ରବ୍ୟ ଖୋଜନ୍ତୁ…", sort_low: "ଦାମ: କମରୁ ଅଧିକ", sort_high: "ଦାମ: ଅଧିକରୁ କମ", sort_feat: "ବିଶେଷ",
  no_results: "କୌଣସି ଦ୍ରବ୍ୟ ମିଳିଲା ନାହିଁ।", shop_title: "ସଂଗ୍ରହ", shop_sub: "କାରିଗରଙ୍କ ଦ୍ୱାରା ବିକ୍ରି ହେଉଥିବା ଖାଣ୍ଟି ହାତତିଆରି କଳା।",
  cart_title: "ଆପଣଙ୍କ ଟୋକେଇ", cart_empty: "ଟୋକେଇ ଖାଲି ଅଛି।", total: "ମୋଟ", checkout: "ଅର୍ଡର କରନ୍ତୁ", remove: "ହଟାନ୍ତୁ",
  artisan_share: "କାରିଗରଙ୍କ ପାଖକୁ", order_done: "ଧନ୍ୟବାଦ! ଆପଣଙ୍କ ଅର୍ଡର ହୋଇଗଲା।",
  sell_title: "ଆପଣଙ୍କ କଳାକୁ ଅନଲାଇନ ଆଣନ୍ତୁ", sell_sub: "ମାଗଣାରେ ଯୋଗ ଦିଅନ୍ତୁ। ଦ୍ରବ୍ୟ ରଖନ୍ତୁ, କାହାଣୀ କୁହନ୍ତୁ, ସାରା ଭାରତରୁ ରୋଜଗାର କରନ୍ତୁ।",
  f_name: "ଆପଣଙ୍କ ନାମ", f_phone: "ଫୋନ ନମ୍ବର", f_village: "ଗ୍ରାମ / ଜିଲ୍ଲା", f_craft: "ଆପଣଙ୍କ କଳା", f_submit: "କାରିଗର ଭାବେ ପଞ୍ଜିକରଣ",
  f_done: "କାରୁକୃତିକୁ ସ୍ୱାଗତ! ଆମ ଦଳ ୨ ଦିନ ମଧ୍ୟରେ ଆପଣଙ୍କୁ ଫୋନ କରିବେ।",
  calc_title: "ରୋଜଗାର ହିସାବ", calc_price: "ପ୍ରତି ଖଣ୍ଡ ଦାମ (₹)", calc_qty: "ମାସିକ ବିକ୍ରି ଖଣ୍ଡ", calc_month: "ମାସିକ ରୋଜଗାର",
  calc_note: "କାରୁକୃତି କେବଳ ୧୦% ପଠାଣ ଓ ସହାୟତା ପାଇଁ ରଖେ।",
  footer_tag: "ଓଡ଼ିଶାର ହାତତିଆରି ଐତିହ୍ୟର ଡିଜିଟାଲ ଘର।", footer_made: "କାରିଗରଙ୍କ ପାଇଁ, ସମ୍ମାନର ସହ।",
  quote: "“ପ୍ରତିଟି ତୂଳୀ ଟାଣରେ ମୋ ଜେଜେବାପାଙ୍କ ପ୍ରାର୍ଥନା।”", lang: "ଭାଷା", minutes_back: "ଦୋକାନକୁ ଫେରନ୍ତୁ",
  qty: "ସଂଖ୍ୟା", craft_story: "ଏହି କଳା ବିଷୟରେ", maker: "ନିର୍ମାତା",
};

const hi: Dict = {
  nav_home: "होम", nav_shop: "दुकान", nav_artisans: "कारीगर", nav_crafts: "ओडिशा की कलाएँ", nav_sell: "हमारे साथ बेचें", nav_cart: "कार्ट",
  hero_kicker: "कलिंग की जीवंत विरासत",
  hero_title: "ओडिशा के उस्ताद कारीगरों का हस्तनिर्मित",
  hero_sub: "तराशने, रंगने और बुनने वाले हाथों से सीधे खरीदें। हर रुपया कारीगर के गाँव तक पहुँचता है।",
  hero_cta: "संग्रह देखें", hero_cta2: "मैं कारीगर हूँ",
  stat_artisans: "कारीगर", stat_crafts: "शिल्प परंपराएँ", stat_villages: "गाँव", stat_share: "कारीगर को मिलता है",
  crafts_title: "ओडिशा की कलाएँ", crafts_sub: "सदियों पुरानी परंपराएँ, हर एक अपने गाँव से।",
  featured_title: "विशेष कृतियाँ", view_all: "सब देखें",
  how_title: "करुकृति कारीगरों की कैसे मदद करता है",
  how1_t: "प्रदर्शन", how1_d: "फोटो, कहानी और शिल्प के इतिहास के साथ मुफ़्त डिजिटल दुकान।",
  how2_t: "कहानी बताएँ", how2_d: "हर उत्पाद पर कारीगर का नाम, गाँव और लगा समय।",
  how3_t: "खरीदारों तक पहुँचें", how3_d: "अंग्रेज़ी, ओड़िया और हिंदी में।",
  how4_t: "उचित कमाई", how4_d: "कारीगर कीमत तय करते हैं और 90% रखते हैं।",
  artisans_title: "कारीगरों से मिलें", artisans_sub: "ओडिशा की परंपराओं को ज़िंदा रखने वाले परिवार।",
  nav_about: "हमारे बारे में", about_kicker: "हमारा उद्देश्य", about_title: "करुकृति के बारे में",
  about_sub: "ओडिशा की हस्तनिर्मित विरासत और उसे महत्व देने वाले लोगों के बीच एक सेतु।",
  about_story_title: "परंपरा को व्यापक पहुँच मिलनी चाहिए",
  about_body: "करुकृति कारीगरों को हस्तनिर्मित उत्पाद प्रदर्शित करने, अपने शिल्प की कहानी बताने और खरीदारों से सीधे जुड़ने में मदद करता है। उत्पाद खोज, सांस्कृतिक कहानियों और उचित कमाई के अवसरों को साथ लाकर हम पारंपरिक कौशल को स्थायी आजीविका बनाना चाहते हैं।",
  about_mission_title: "हमारा वादा",
  about_mission_body: "हर उत्पाद पर कारीगर का नाम हो, हर कहानी अपनी जड़ों का सम्मान करे और हर बिक्री कारीगर के लिए सार्थक मूल्य बनाए।",
  leadership_title: "हमारे नेतृत्व से मिलें", leadership_sub: "करुकृति के मिशन का मार्गदर्शन करने वाली टीम।",
  role_chairman: "अध्यक्ष", role_ceo: "मुख्य कार्यकारी अधिकारी", role_cfo: "मुख्य वित्तीय अधिकारी", role_coo: "मुख्य संचालन अधिकारी",
  leader_bishnu: "श्री विष्णु प्रसाद साहू", leader_swayum: "श्री स्वयंसिद्ध महापात्र",
  leader_kavita: "श्री कविता प्रसाद", leader_subhankar: "श्री शुभंकर माझी",
  previous_maker: "पिछला कारीगर", next_maker: "अगला कारीगर", pause_makers: "कारीगर स्लाइड रोकें", play_makers: "कारीगर स्लाइड चलाएँ", go_to_maker: "कारीगर पर जाएँ",
  story: "कहानी", by: "द्वारा", from: "स्थान", add_cart: "कार्ट में डालें", added: "कार्ट में जोड़ा गया", days_make: "दिन में बना",
  all: "सभी", search: "उत्पाद खोजें…", sort_low: "कीमत: कम से ज़्यादा", sort_high: "कीमत: ज़्यादा से कम", sort_feat: "विशेष",
  no_results: "कोई उत्पाद नहीं मिला।", shop_title: "संग्रह", shop_sub: "कारीगरों द्वारा खुद बेची गई असली हस्तकला।",
  cart_title: "आपका कार्ट", cart_empty: "आपका कार्ट खाली है।", total: "कुल", checkout: "ऑर्डर करें", remove: "हटाएँ",
  artisan_share: "कारीगरों को", order_done: "धन्यवाद! आपका ऑर्डर हो गया।",
  sell_title: "अपनी कला ऑनलाइन लाएँ", sell_sub: "मुफ़्त जुड़ें। उत्पाद डालें, अपनी कहानी बताएँ और पूरे भारत से कमाएँ।",
  f_name: "आपका नाम", f_phone: "फ़ोन नंबर", f_village: "गाँव / ज़िला", f_craft: "आपकी कला", f_submit: "कारीगर के रूप में जुड़ें",
  f_done: "करुकृति में स्वागत है! हमारी टीम 2 दिन में आपको फ़ोन करेगी।",
  calc_title: "कमाई कैलकुलेटर", calc_price: "प्रति नग कीमत (₹)", calc_qty: "हर महीने बिके नग", calc_month: "आपकी मासिक कमाई",
  calc_note: "करुकृति केवल 10% शिपिंग और सहायता के लिए रखता है।",
  footer_tag: "ओडिशा की हस्तनिर्मित विरासत का डिजिटल घर।", footer_made: "कारीगरों के लिए, सम्मान के साथ।",
  quote: "“हर रेखा में मेरे दादाजी की प्रार्थना है।”", lang: "भाषा", minutes_back: "दुकान पर लौटें",
  qty: "मात्रा", craft_story: "इस शिल्प के बारे में", maker: "कारीगर",
};

const DICTS: Record<Lang, Dict> = { en, or, hi };
export type TKey = keyof Dict;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string };
const I18nContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => en[k] });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "or" || saved === "hi") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };
  return (
    <I18nContext.Provider value={{ lang, setLang, t: (k) => DICTS[lang][k] }}>{children}</I18nContext.Provider>
  );
}
export const useI18n = () => useContext(I18nContext);
export const BRAND: Record<Lang, string> = { en: "Karukriti", or: "କାରୁକୃତି", hi: "करुकृति" };
