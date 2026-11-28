import pattachitra from "@/assets/pattachitra.jpg";
import filigree from "@/assets/filigree.jpg";
import dhokra from "@/assets/dhokra.jpg";
import sambalpuri from "@/assets/sambalpuri.jpg";
import stone from "@/assets/stone-carving.jpg";
import pipili from "@/assets/pipili.jpg";
import type { Lang } from "./i18n";

type L = Record<Lang, string>;
export type Craft = { id: string; name: L; place: L; image: string; about: L };
export type Artisan = { id: string; name: L; village: L; craft: string; years: number; award?: string };
export type Product = { id: string; name: L; craft: string; artisan: string; price: number; image: string; days: number; story: L; featured?: boolean };

export const crafts: Craft[] = [
  { id: "pattachitra", image: pattachitra, name: { en: "Pattachitra", or: "ପଟ୍ଟଚିତ୍ର", hi: "पट्टचित्र" }, place: { en: "Raghurajpur, Puri", or: "ରଘୁରାଜପୁର, ପୁରୀ", hi: "रघुराजपुर, पुरी" },
    about: { en: "Cloth scroll painting devoted to Lord Jagannath, made with natural colours from stones, conch shell and lamp soot.", or: "ପ୍ରଭୁ ଜଗନ୍ନାଥଙ୍କୁ ସମର୍ପିତ କନା ଉପରେ ଚିତ୍ର, ପଥର, ଶଙ୍ଖ ଓ କଳାରୁ ପ୍ରାକୃତିକ ରଙ୍ଗ।", hi: "भगवान जगन्नाथ को समर्पित कपड़े पर चित्रकला, पत्थर, शंख और काजल के प्राकृतिक रंगों से।" } },
  { id: "filigree", image: filigree, name: { en: "Tarakasi Filigree", or: "ତାରକସି", hi: "तारकशी" }, place: { en: "Cuttack", or: "କଟକ", hi: "कटक" },
    about: { en: "Silver wire, thinner than hair, twisted into lace-like jewellery — a 500-year-old Cuttack art.", or: "କେଶଠାରୁ ପତଳା ରୂପା ତାରରେ ତିଆରି ଅଳଙ୍କାର — କଟକର ୫୦୦ ବର୍ଷ ପୁରୁଣା କଳା।", hi: "बाल से पतले चाँदी के तार से बने गहने — कटक की 500 साल पुरानी कला।" } },
  { id: "dhokra", image: dhokra, name: { en: "Dhokra Metal", or: "ଢୋକରା", hi: "ढोकरा" }, place: { en: "Dhenkanal & Mayurbhanj", or: "ଢେଙ୍କାନାଳ ଓ ମୟୂରଭଞ୍ଜ", hi: "ढेंकनाल और मयूरभंज" },
    about: { en: "Tribal lost-wax brass casting, a technique over 4,000 years old.", or: "ଆଦିବାସୀ ମହମ ଢଳେଇ ପଦ୍ଧତି, ୪୦୦୦ ବର୍ଷରୁ ପୁରୁଣା।", hi: "आदिवासी मोम ढलाई तकनीक, 4000 साल से पुरानी।" } },
  { id: "sambalpuri", image: sambalpuri, name: { en: "Sambalpuri Ikat", or: "ସମ୍ବଲପୁରୀ", hi: "संबलपुरी इकत" }, place: { en: "Bargarh & Sonepur", or: "ବରଗଡ଼ ଓ ସୋନପୁର", hi: "बरगढ़ और सोनपुर" },
    about: { en: "Tie-dyed threads woven into shankha, chakra and phula motifs on handlooms.", or: "ବନ୍ଧା ରଙ୍ଗ ସୂତାରେ ଶଙ୍ଖ, ଚକ୍ର ଓ ଫୁଲ ନକ୍ସା।", hi: "बाँधकर रंगे धागों से शंख, चक्र और फूल के नमूने।" } },
  { id: "stone", image: stone, name: { en: "Stone Carving", or: "ପଥର ଖୋଦେଇ", hi: "पत्थर नक्काशी" }, place: { en: "Puri & Konark", or: "ପୁରୀ ଓ କୋଣାର୍କ", hi: "पुरी और कोणार्क" },
    about: { en: "The hands that built Konark still carve deities and temple motifs in sandstone and soapstone.", or: "କୋଣାର୍କ ଗଢ଼ିଥିବା ହାତ ଆଜି ବି ଦେବଦେବୀ ଖୋଦେଇ କରନ୍ତି।", hi: "कोणार्क बनाने वाले हाथ आज भी देवमूर्तियाँ तराशते हैं।" } },
  { id: "pipili", image: pipili, name: { en: "Pipili Applique", or: "ପିପିଲି ଚାନ୍ଦୁଆ", hi: "पिपिली एप्लिक" }, place: { en: "Pipili, Puri", or: "ପିପିଲି, ପୁରୀ", hi: "पिपिली, पुरी" },
    about: { en: "Bright patchwork canopies and umbrellas first made for the Rath Yatra chariots.", or: "ରଥଯାତ୍ରା ପାଇଁ ତିଆରି ରଙ୍ଗୀନ ଚାନ୍ଦୁଆ ଓ ଛତା।", hi: "रथयात्रा के रथों के लिए बने रंगीन चँदोवे और छतरियाँ।" } },
];

export const artisans: Artisan[] = [
  { id: "bhagaban", craft: "pattachitra", years: 32, award: "National Award", name: { en: "Bhagaban Maharana", or: "ଭଗବାନ ମହାରଣା", hi: "भगवान महाराणा" }, village: { en: "Raghurajpur", or: "ରଘୁରାଜପୁର", hi: "रघुराजपुर" } },
  { id: "sabita", craft: "filigree", years: 18, name: { en: "Sabita Sahu", or: "ସବିତା ସାହୁ", hi: "सबिता साहू" }, village: { en: "Cuttack", or: "କଟକ", hi: "कटक" } },
  { id: "rama", craft: "dhokra", years: 25, name: { en: "Rama Chandra Behera", or: "ରାମଚନ୍ଦ୍ର ବେହେରା", hi: "रामचंद्र बेहेरा" }, village: { en: "Sadeiberini", or: "ସଦେଇବେରେଣି", hi: "सदेईबेरेणी" } },
  { id: "kunti", craft: "sambalpuri", years: 21, award: "State Award", name: { en: "Kunti Meher", or: "କୁନ୍ତୀ ମେହେର", hi: "कुंती मेहर" }, village: { en: "Barpali", or: "ବରପାଲି", hi: "बरपाली" } },
  { id: "suresh", craft: "stone", years: 40, award: "Shilp Guru", name: { en: "Suresh Moharana", or: "ସୁରେଶ ମହାରଣା", hi: "सुरेश महाराणा" }, village: { en: "Puri", or: "ପୁରୀ", hi: "पुरी" } },
  { id: "laxmi", craft: "pipili", years: 15, name: { en: "Laxmi Mahapatra", or: "ଲକ୍ଷ୍ମୀ ମହାପାତ୍ର", hi: "लक्ष्मी महापात्र" }, village: { en: "Pipili", or: "ପିପିଲି", hi: "पिपिली" } },
];

const s = (en: string, or: string, hi: string): L => ({ en, or, hi });
export const products: Product[] = [
  { id: "jagannath-patta", craft: "pattachitra", artisan: "bhagaban", price: 8500, image: pattachitra, days: 21, featured: true, name: s("Jagannath Trinity Pattachitra", "ଜଗନ୍ନାଥ ତ୍ରିମୂର୍ତ୍ତି ପଟ୍ଟଚିତ୍ର", "जगन्नाथ त्रिमूर्ति पट्टचित्र"), story: s("Painted over three weeks on tamarind-seed coated cloth, using only natural pigments.", "ତେନ୍ତୁଳି ମଞ୍ଜି ଲେପିତ କନାରେ ତିନି ସପ୍ତାହ ଧରି ଆଙ୍କା।", "इमली के बीज से तैयार कपड़े पर तीन हफ़्ते में बनाया गया।") },
  { id: "peacock-filigree", craft: "filigree", artisan: "sabita", price: 12400, image: filigree, days: 14, featured: true, name: s("Silver Peacock Filigree Set", "ରୂପା ମୟୂର ତାରକସି ସେଟ", "चाँदी मोर तारकशी सेट"), story: s("Pure silver brooch and earrings, each wire hand-twisted.", "ଶୁଦ୍ଧ ରୂପା ବ୍ରୋଚ ଓ କାନଫୁଲ, ପ୍ରତି ତାର ହାତରେ ମୋଡ଼ା।", "शुद्ध चाँदी का ब्रोच और झुमके, हर तार हाथ से मोड़ा।") },
  { id: "dhokra-elephant", craft: "dhokra", artisan: "rama", price: 4200, image: dhokra, days: 10, featured: true, name: s("Dhokra Elephant & Dancer", "ଢୋକରା ହାତୀ ଓ ନର୍ତ୍ତକୀ", "ढोकरा हाथी और नर्तकी"), story: s("Cast in a clay mould that is broken to free the piece — no two are alike.", "ମାଟି ଛାଞ୍ଚ ଭାଙ୍ଗି ବାହାର କରାଯାଏ — ଦୁଇଟି ସମାନ ନୁହେଁ।", "मिट्टी का साँचा तोड़कर निकाला जाता है — कोई दो एक जैसे नहीं।") },
  { id: "sambalpuri-saree", craft: "sambalpuri", artisan: "kunti", price: 15800, image: sambalpuri, days: 30, featured: true, name: s("Maroon Sambalpuri Silk Saree", "ମେରୁନ ସମ୍ବଲପୁରୀ ପାଟ ଶାଢ଼ୀ", "मैरून संबलपुरी रेशम साड़ी"), story: s("A month on the loom, with shankha and chakra woven into the border.", "ତନ୍ତରେ ଏକ ମାସ, ପାଢ଼ିରେ ଶଙ୍ଖ ଓ ଚକ୍ର।", "करघे पर एक महीना, किनारे में शंख और चक्र।") },
  { id: "ganesha-stone", craft: "stone", artisan: "suresh", price: 9600, image: stone, days: 18, name: s("Sandstone Ganesha", "ବାଲିପଥର ଗଣେଶ", "बलुआ पत्थर गणेश"), story: s("Carved by hand in the Konark tradition from a single block.", "କୋଣାର୍କ ଶୈଳୀରେ ଗୋଟିଏ ପଥରରୁ ଖୋଦିତ।", "कोणार्क शैली में एक ही पत्थर से तराशा।") },
  { id: "pipili-canopy", craft: "pipili", artisan: "laxmi", price: 2800, image: pipili, days: 7, name: s("Pipili Applique Wall Hanging", "ପିପିଲି ଚାନ୍ଦୁଆ କାନ୍ଥ ସଜ୍ଜା", "पिपिली एप्लिक दीवार सजावट"), story: s("Elephants, parrots and lotuses stitched on cotton in temple colours.", "ମନ୍ଦିର ରଙ୍ଗରେ ହାତୀ, ଶୁଆ ଓ ପଦ୍ମ ସିଲେଇ।", "मंदिर के रंगों में हाथी, तोते और कमल की सिलाई।") },
  { id: "krishna-patta", craft: "pattachitra", artisan: "bhagaban", price: 3900, image: pattachitra, days: 9, name: s("Krishna Leela Palm-leaf Panel", "କୃଷ୍ଣ ଲୀଳା ତାଳପତ୍ର", "कृष्ण लीला ताड़पत्र"), story: s("Etched with an iron stylus on palm leaf and filled with soot.", "ଲୁହା ଲେଖନୀରେ ତାଳପତ୍ରରେ ଖୋଦିତ।", "लोहे की लेखनी से ताड़पत्र पर उकेरा।") },
  { id: "dhokra-lamp", craft: "dhokra", artisan: "rama", price: 2600, image: dhokra, days: 6, name: s("Dhokra Tribal Diya", "ଢୋକରା ଦୀପ", "ढोकरा दीया"), story: s("A ritual lamp with tribal figures around the rim.", "ଚାରିପାଖେ ଆଦିବାସୀ ମୂର୍ତ୍ତି ସହ ଦୀପ।", "किनारे पर आदिवासी आकृतियों वाला दीया।") },
];

export const craftById = (id: string) => crafts.find((c) => c.id === id);
export const artisanById = (id: string) => artisans.find((a) => a.id === id);
export const formatINR = (n: number) => "₹" + n.toLocaleString("en-IN");
/** Artisans keep 90% of every sale. */
export const artisanEarnings = (price: number, qty: number) => Math.round(price * qty * 0.9);

export type Slide = { id: string; tag: L; title: L; sub: L; image: string; to: "/shop" | "/sell" | "/artisans" };
export const heroSlides: Slide[] = [
  { id: "new-patta", image: pattachitra, to: "/shop", tag: s("New arrival", "ନୂଆ ଆଗମନ", "नया आगमन"), title: s("Jagannath Trinity Pattachitra", "ଜଗନ୍ନାଥ ତ୍ରିମୂର୍ତ୍ତି ପଟ୍ଟଚିତ୍ର", "जगन्नाथ त्रिमूर्ति पट्टचित्र"), sub: s("Fresh from Raghurajpur — painted with natural colours over 21 days.", "ରଘୁରାଜପୁରରୁ ନୂଆ — ୨୧ ଦିନ ଧରି ପ୍ରାକୃତିକ ରଙ୍ଗରେ ଆଙ୍କା।", "रघुराजपुर से नया — 21 दिनों में प्राकृतिक रंगों से बना।") },
  { id: "new-filigree", image: filigree, to: "/shop", tag: s("New arrival", "ନୂଆ ଆଗମନ", "नया आगमन"), title: s("Cuttack Silver Filigree", "କଟକି ରୂପା ତାରକସି", "कटकी चाँदी तारकशी"), sub: s("Peacock jewellery sets twisted from hair-thin silver wire.", "କେଶ ପରି ପତଳା ରୂପା ତାରରେ ମୟୂର ଅଳଙ୍କାର।", "बाल जैसे पतले चाँदी के तार से मोर गहने।") },
  { id: "upcoming-rath", image: pipili, to: "/shop", tag: s("Coming soon", "ଶୀଘ୍ର ଆସୁଛି", "जल्द आ रहा है"), title: s("Rath Yatra Collection", "ରଥଯାତ୍ରା ସଂଗ୍ରହ", "रथयात्रा संग्रह"), sub: s("Pipili canopies and festival décor, launching before the chariot festival.", "ରଥଯାତ୍ରା ପୂର୍ବରୁ ପିପିଲି ଚାନ୍ଦୁଆ ଓ ପର୍ବ ସଜ୍ଜା।", "रथयात्रा से पहले पिपिली चँदोवे और उत्सव सजावट।") },
  { id: "upcoming-saree", image: sambalpuri, to: "/shop", tag: s("Coming soon", "ଶୀଘ୍ର ଆସୁଛି", "जल्द आ रहा है"), title: s("Bridal Sambalpuri Silks", "ବିବାହ ସମ୍ବଲପୁରୀ ପାଟ", "दुल्हन संबलपुरी रेशम"), sub: s("A limited wedding-season line from the weavers of Barpali.", "ବରପାଲି ବୁଣାକାରଙ୍କ ସୀମିତ ବିବାହ ସଂଗ୍ରହ।", "बरपाली के बुनकरों की सीमित शादी संग्रह।") },
  { id: "innov-story", image: stone, to: "/artisans", tag: s("Innovation", "ନବସୃଜନ", "नवाचार"), title: s("Scan the craft story", "କଳାର କାହାଣୀ ସ୍କାନ କରନ୍ତୁ", "शिल्प की कहानी स्कैन करें"), sub: s("Every piece ships with a QR code that plays the artisan's own video in their language.", "ପ୍ରତି ଦ୍ରବ୍ୟରେ QR କୋଡ, କାରିଗରଙ୍କ ନିଜ ଭାଷାରେ ଭିଡିଓ।", "हर उत्पाद पर QR कोड, कारीगर का अपनी भाषा में वीडियो।") },
  { id: "innov-voice", image: dhokra, to: "/sell", tag: s("Innovation", "ନବସୃଜନ", "नवाचार"), title: s("List products by voice", "କଥା କହି ଦ୍ରବ୍ୟ ରଖନ୍ତୁ", "बोलकर उत्पाद डालें"), sub: s("Artisans describe their work in Odia; Karukriti writes the listing in three languages.", "କାରିଗର ଓଡ଼ିଆରେ କୁହନ୍ତି; କାରୁକୃତି ତିନି ଭାଷାରେ ଲେଖେ।", "कारीगर ओड़िया में बोलें; करुकृति तीन भाषाओं में लिखता है।") },
];
