/* Original study summaries. Canonical text and purport: https://vedabase.io/en/library/sb/3/3/ */
(() => {
const lines=s=>s.trim().split("\n").map(r=>r.split("|"));
const verses=lines(`
Uddhava begins with Kṛṣṇa and Baladeva arriving in Mathurā and ending Kaṁsa’s rule.|ଉଦ୍ଧବ ମଥୁରାରେ କୃଷ୍ଣ ଓ ବଳଦେବଙ୍କ ଆଗମନ ଓ କଂସର ଶାସନର ଅନ୍ତରୁ କଥା ଆରମ୍ଭ କରନ୍ତି।|उद्धव मथुरा में कृष्ण और बलदेव के आगमन और कंस के शासन के अंत से कथा शुरू करते हैं।
Kṛṣṇa learns from Sāndīpani and brings back His teacher’s son in gratitude.|କୃଷ୍ଣ ସାନ୍ଦୀପନିଙ୍କଠାରୁ ଶିଖନ୍ତି ଓ ଗୁରୁଙ୍କ ପୁଅକୁ ଫେରାଇ ଆଣନ୍ତି।|कृष्ण सांदीपनि से सीखते हैं और कृतज्ञता में गुरु के पुत्र को वापस लाते हैं।
Rukmiṇī is the focus of a royal gathering; Kṛṣṇa departs with her despite the assembled rivals.|ରାଜସଭାର ଦୃଷ୍ଟି ରୁକ୍ମିଣୀଙ୍କ ଉପରେ ଥାଏ; ପ୍ରତିଦ୍ୱନ୍ଦ୍ୱୀଙ୍କ ସତ୍ତ୍ୱେ କୃଷ୍ଣ ତାଙ୍କ ସହ ଯାଆନ୍ତି।|राजाओं की सभा का केंद्र रुक्मिणी हैं; प्रतिद्वंद्वियों के होते हुए कृष्ण उनके साथ चले जाते हैं।
Kṛṣṇa tames seven bulls at Nāgnajitī’s marriage contest; the rivals contest the outcome.|ନାଗ୍ନଜିତୀଙ୍କ ବିବାହ ପ୍ରତିଯୋଗିତାରେ କୃଷ୍ଣ ସାତଟି ବଳଦକୁ ବଶ କରନ୍ତି; ପ୍ରତିଦ୍ୱନ୍ଦ୍ୱୀ ଫଳାଫଳ ମାନନ୍ତି ନାହିଁ।|नाग्नजिती की विवाह प्रतियोगिता में कृष्ण सात बैलों को वश में करते हैं; प्रतिद्वंद्वी परिणाम नहीं मानते।
Kṛṣṇa brings the pārijāta tree for His wife, and Indra opposes Him.|କୃଷ୍ଣ ନିଜ ପତ୍ନୀଙ୍କ ପାଇଁ ପାରିଜାତ ବୃକ୍ଷ ଆଣନ୍ତି ଓ ଇନ୍ଦ୍ର ବିରୋଧ କରନ୍ତି।|कृष्ण अपनी पत्नी के लिए पारिजात वृक्ष लाते हैं और इंद्र उनका विरोध करते हैं।
After Narakāsura falls, his mother appeals to Kṛṣṇa, and the kingdom goes to Narakāsura’s son.|ନରକାସୁରର ପତନ ପରେ ତାଙ୍କ ମା ପ୍ରାର୍ଥନା କରନ୍ତି ଓ ରାଜ୍ୟ ତାଙ୍କ ପୁଅକୁ ମିଳେ।|नरकासुर के पतन के बाद उसकी माता प्रार्थना करती हैं और राज्य उसके पुत्र को मिलता है।
The captive princesses see Kṛṣṇa and express their wish to marry Him.|ବନ୍ଦୀ ରାଜକୁମାରୀମାନେ କୃଷ୍ଣଙ୍କୁ ଦେଖି ତାଙ୍କୁ ବିବାହ କରିବା ଇଚ୍ଛା ଜଣାନ୍ତି।|बंदी राजकुमारियाँ कृष्ण को देखकर उनसे विवाह की इच्छा जताती हैं।
The account describes Kṛṣṇa taking multiple forms and marrying the princesses in separate households.|କୃଷ୍ଣଙ୍କ ଏକାଧିକ ରୂପ ଓ ଅଲଗା ଗୃହରେ ରାଜକୁମାରୀଙ୍କ ସହ ବିବାହ ବର୍ଣ୍ଣିତ ହୋଇଛି।|कृष्ण अनेक रूप लेकर अलग-अलग गृहों में राजकुमारियों से विवाह करते हैं।
Uddhava describes the children as sharing Kṛṣṇa’s qualities.|ଉଦ୍ଧବ କହନ୍ତି ଏହି ପରିବାରର ସନ୍ତାନମାନଙ୍କ ମଧ୍ୟରେ କୃଷ୍ଣଙ୍କ ଗୁଣ ରହିଛି।|उद्धव बताते हैं कि इन परिवारों की संतानों में कृष्ण के गुण दिखाई देते हैं।
When Mathurā is threatened, Kṛṣṇa lets His people demonstrate their ability.|ମଥୁରା ସଙ୍କଟରେ ପଡ଼ିବାବେଳେ କୃଷ୍ଣ ନିଜ ଲୋକଙ୍କୁ ଦକ୍ଷତା ଦେଖାଇବା ସୁଯୋଗ ଦିଅନ୍ତି।|मथुरा पर संकट आने पर कृष्ण अपने लोगों को अपनी क्षमता दिखाने देते हैं।
Uddhava distinguishes Kṛṣṇa’s direct actions from actions carried out by others.|ଉଦ୍ଧବ କୃଷ୍ଣଙ୍କ ନିଜ କାମ ଓ ଅନ୍ୟମାନେ କରିଥିବା କାମର ତଫାତ କହନ୍ତି।|उद्धव कृष्ण के अपने कार्यों को दूसरों के कार्यों से अलग बताते हैं।
Speaking to Vidura, Uddhava recalls the powerful rulers on both sides at Kurukṣetra.|ବିଦୁରଙ୍କୁ ଉଦ୍ଧବ କୁରୁକ୍ଷେତ୍ରର ଉଭୟ ପକ୍ଷର ଶକ୍ତିଶାଳୀ ଶାସକମାନଙ୍କ କଥା କହନ୍ତି।|विदुर से उद्धव कुरुक्षेत्र के दोनों पक्षों के शक्तिशाली शासकों की बात करते हैं।
Harmful advice contributes to Duryodhana’s downfall; Kṛṣṇa takes no pleasure in it.|କୁପରାମର୍ଶ ଦୁର୍ଯ୍ୟୋଧନଙ୍କ ପତନର କାରଣ ହୁଏ; କୃଷ୍ଣ ଏଥିରେ ଆନନ୍ଦ ପାଆନ୍ତି ନାହିଁ।|कुसलाह दुर्योधन के पतन का कारण बनती है; कृष्ण इससे प्रसन्न नहीं होते।
After the war Kṛṣṇa reflects that a great burden has lifted, but Yadu power still concerns Him.|ଯୁଦ୍ଧ ପରେ ବଡ଼ ଭାର ଦୂର ହୋଇଛି, ତଥାପି ଯଦୁବଂଶର ଶକ୍ତି କୃଷ୍ଣଙ୍କ ଚିନ୍ତାର ବିଷୟ।|युद्ध के बाद बड़ा भार हट गया है, फिर भी यदुवंश की शक्ति कृष्ण की चिंता का विषय है।
Kṛṣṇa foresees discord among the Yadus after intoxication.|ମଦ୍ୟପାନ ପରେ ଯଦୁବଂଶରେ କଳହ ହେବ ବୋଲି କୃଷ୍ଣ ଆଗରୁ ଜାଣନ୍ତି।|कृष्ण मदिरा के बाद यदुवंशियों में कलह का पूर्वानुमान करते हैं।
Kṛṣṇa establishes Yudhiṣṭhira as ruler to exemplify principled administration.|ଧର୍ମଭିତ୍ତିକ ଶାସନର ଉଦାହରଣ ପାଇଁ କୃଷ୍ଣ ଯୁଧିଷ୍ଠିରଙ୍କୁ ଶାସକ କରନ୍ତି।|धर्मसम्मत शासन का उदाहरण देने के लिए कृष्ण युधिष्ठिर को शासक बनाते हैं।
Kṛṣṇa protects Uttarā’s unborn child after the child is harmed.|ଉତ୍ତରାଙ୍କ ଗର୍ଭସ୍ଥ ଶିଶୁ ବିପଦରେ ପଡ଼ିବା ପରେ କୃଷ୍ଣ ତାକୁ ରକ୍ଷା କରନ୍ତି।|उत्तरा के गर्भस्थ शिशु को हानि होने पर कृष्ण उसकी रक्षा करते हैं।
At Kṛṣṇa’s urging, Yudhiṣṭhira performs three sacrifices and governs with his brothers’ support.|କୃଷ୍ଣଙ୍କ ପ୍ରେରଣାରେ ଯୁଧିଷ୍ଠିର ତିନୋଟି ଯଜ୍ଞ କରନ୍ତି ଓ ଭାଇମାନଙ୍କ ସହାୟତାରେ ଶାସନ କରନ୍ତି।|कृष्ण की प्रेरणा से युधिष्ठिर तीन यज्ञ करते हैं और भाइयों की सहायता से शासन करते हैं।
In Dvārakā, Kṛṣṇa follows household customs while remaining grounded in knowledge and detachment.|ଦ୍ୱାରକାରେ କୃଷ୍ଣ ଗୃହସ୍ଥ ରୀତି ପାଳନ କରି ମଧ୍ୟ ଜ୍ଞାନ ଓ ଅନାସକ୍ତିରେ ସ୍ଥିର ରହନ୍ତି।|द्वारका में कृष्ण गृहस्थ परंपराओं का पालन करते हुए ज्ञान और वैराग्य में स्थित रहते हैं।
Uddhava portrays Kṛṣṇa’s smile, gentle speech and exemplary character.|ଉଦ୍ଧବ କୃଷ୍ଣଙ୍କ ହସ, ମୃଦୁ ବାଣୀ ଓ ଆଦର୍ଶ ଚରିତ୍ର ବର୍ଣ୍ଣନା କରନ୍ତି।|उद्धव कृष्ण की मुस्कान, मधुर वाणी और आदर्श चरित्र का वर्णन करते हैं।
Uddhava recalls Kṛṣṇa’s pastimes with the Yadus and His household relationships.|ଉଦ୍ଧବ ଯଦୁବଂଶ ସହ କୃଷ୍ଣଙ୍କ ଲୀଳା ଓ ତାଙ୍କ ପାରିବାରିକ ସମ୍ପର୍କ ସ୍ମରଣ କରନ୍ତି।|उद्धव यदुवंशियों के साथ कृष्ण की लीलाओं और उनके पारिवारिक संबंधों को याद करते हैं।
After many years of household life, Kṛṣṇa’s detachment from temporary pleasures becomes clear.|ଦୀର୍ଘ ଗୃହସ୍ଥ ଜୀବନ ପରେ କ୍ଷଣସ୍ଥାୟୀ ସୁଖ ପ୍ରତି କୃଷ୍ଣଙ୍କ ଅନାସକ୍ତି ସ୍ପଷ୍ଟ ହୁଏ।|लंबे गृहस्थ जीवन के बाद क्षणिक सुखों से कृष्ण की अनासक्ति स्पष्ट होती है।
The verse distinguishes ordinary enjoyment from Kṛṣṇa’s divine activities and points to devotional service.|ଶ୍ଲୋକ ସାଧାରଣ ଇନ୍ଦ୍ରିୟସୁଖଠାରୁ କୃଷ୍ଣଙ୍କ ଦିବ୍ୟ ଲୀଳାକୁ ଅଲଗା କରି ଭକ୍ତିସେବାକୁ ଗୁରୁତ୍ୱ ଦିଏ।|श्लोक साधारण इंद्रियसुख से कृष्ण की दिव्य लीलाओं को अलग करके भक्ति-सेवा पर बल देता है।
Young members of the Yadu and Bhoja dynasties offend sages and receive a curse.|ଯଦୁ ଓ ଭୋଜ ବଂଶର ଯୁବକମାନେ ଋଷିମାନଙ୍କୁ ଅପମାନିତ କରି ଅଭିଶାପ ପାଆନ୍ତି।|यदु और भोज वंश के युवक ऋषियों का अपमान करते हैं और शाप पाते हैं।
Some members of the dynasties go to Prabhāsa; the Lord’s eternal devotees stay in Dvārakā.|ବଂଶର କେତେକ ସଦସ୍ୟ ପ୍ରଭାସ ଯାଆନ୍ତି; ପ୍ରଭୁଙ୍କ ନିତ୍ୟ ଭକ୍ତ ଦ୍ୱାରକାରେ ରହନ୍ତି।|वंशों के कुछ सदस्य प्रभास जाते हैं; प्रभु के नित्य भक्त द्वारका में रहते हैं।
At Prabhāsa the visitors bathe, honour forebears, demigods and sages, and begin giving.|ପ୍ରଭାସରେ ଯାତ୍ରୀମାନେ ସ୍ନାନ, ପୂର୍ବଜ, ଦେବତା ଓ ଋଷିଙ୍କ ସମ୍ମାନ, ଏବଂ ଦାନ କରନ୍ତି।|प्रभास में यात्री स्नान करते हैं, पूर्वजों, देवताओं और ऋषियों का सम्मान करते हैं और दान देते हैं।
The account lists gifts at Prabhāsa, including material support for recipients.|ପ୍ରଭାସର ଦାନ ଓ ଗ୍ରହୀତାଙ୍କ ଜୀବିକା ପାଇଁ ସହାୟତାର ବର୍ଣ୍ଣନା ଆସେ।|प्रभास के दानों में पाने वालों की आजीविका का सहारा भी बताया गया है।
The episode closes with hospitality: serving sanctified food and respectfully greeting the brāhmaṇas.|ପ୍ରସାଦ ପରିବେଷଣ ଓ ବ୍ରାହ୍ମଣମାନଙ୍କୁ ସମ୍ମାନରେ ପ୍ରଣାମ ସହ ପ୍ରସଙ୍ଗ ଶେଷ ହୁଏ।|प्रसाद परोसने और ब्राह्मणों को आदरपूर्वक प्रणाम करने के साथ प्रसंग समाप्त होता है।
`);
const episode=(start,end,check,s)=>{const [title,question,a,b,c,feedback,discover,understand,apply]=lines(s);return {start,end,check,title,question,choices:[a,b,c],feedback,discover,understand,apply}};
const episodes=[
episode(1,2,2,`
The Thank-You Challenge|କୃତଜ୍ଞତା ଅଭ୍ୟାସ|कृतज्ञता की चुनौती
What follows the end of Kaṁsa’s rule?|କଂସର ଶାସନ ଶେଷ ପରେ କ’ଣ ଘଟେ?|कंस का शासन समाप्त होने के बाद क्या होता है?
Kṛṣṇa studies with Sāndīpani.|କୃଷ୍ଣ ସାନ୍ଦୀପନିଙ୍କଠାରୁ ଶିଖନ୍ତି।|कृष्ण सांदीपनि से सीखते हैं।
Indra brings a tree to Mathurā.|ଇନ୍ଦ୍ର ମଥୁରାରେ ଗଛ ଆଣନ୍ତି।|इंद्र मथुरा में वृक्ष लाते हैं।
Vidura teaches Baladeva.|ବିଦୁର ବଳଦେବଙ୍କୁ ପଢ଼ାନ୍ତି।|विदुर बलदेव को सिखाते हैं।
Verse 2 moves the story to learning and gratitude.|୨ ଶ୍ଲୋକରେ ଶିକ୍ଷା ଓ କୃତଜ୍ଞତା ଆସେ।|श्लोक २ में शिक्षा और कृतज्ञता आती हैं।
Name the teacher and learner.|ଗୁରୁ ଓ ଶିଷ୍ୟଙ୍କ ନାମ କୁହନ୍ତୁ।|गुरु और शिष्य का नाम बताएँ।
Which action expresses gratitude?|କେଉଁ କାମ କୃତଜ୍ଞତା ଦେଖାଏ?|कौन-सा कार्य आभार दिखाता है?
Write a thank-you card naming one thing your teacher helped you learn.|ଶିକ୍ଷକ ଯାହା ଶିଖାଇଛନ୍ତି ତାହା ଉଲ୍ଲେଖ କରି ଧନ୍ୟବାଦ କାର୍ଡ ଲେଖନ୍ତୁ।|शिक्षक से सीखी एक बात लिखकर धन्यवाद कार्ड बनाएँ।
`),
episode(3,5,4,`
Who, Where, What?|କିଏ, କେଉଁଠି, କ’ଣ?|कौन, कहाँ, क्या?
Which pairing does the text support?|ଶ୍ଲୋକ କେଉଁ ଯୋଡ଼ିକୁ ସମର୍ଥନ କରେ?|श्लोक किस जोड़ी का समर्थन करता है?
Nāgnajitī and the contest with seven bulls.|ନାଗ୍ନଜିତୀ ଓ ସାତ ବଳଦର ପ୍ରତିଯୋଗିତା।|नाग्नजिती और सात बैलों की प्रतियोगिता।
Rukmiṇī and Indra’s pārijāta challenge.|ରୁକ୍ମିଣୀ ଓ ଇନ୍ଦ୍ରଙ୍କ ପାରିଜାତ ପ୍ରସଙ୍ଗ।|रुक्मिणी और इंद्र का पारिजात प्रसंग।
Sāndīpani and the royal marriage gathering.|ସାନ୍ଦୀପନି ଓ ରାଜକୀୟ ବିବାହ ସଭା।|सांदीपनि और राजकीय विवाह सभा।
Verse 4 is the contest; 3 and 5 describe other scenes.|୪ ଶ୍ଲୋକ ପ୍ରତିଯୋଗିତା, ୩ ଓ ୫ ଅନ୍ୟ ଘଟଣା।|श्लोक ४ प्रतियोगिता है; ३ और ५ अलग प्रसंग हैं।
Name a character and the verse that tells their story.|ଏକ ପାତ୍ର ଓ ସମ୍ବନ୍ଧିତ ଶ୍ଲୋକ ଲେଖନ୍ତୁ।|एक पात्र और उससे जुड़ा श्लोक लिखें।
Separate a stated detail from a question the text leaves open.|ପାଠର ତଥ୍ୟ ଓ ଅନୁତ୍ତରିତ ପ୍ରଶ୍ନକୁ ଅଲଗା କରନ୍ତୁ।|एक तथ्य और एक अनुत्तरित प्रश्न अलग लिखें।
Retell the story and label what you are inferring.|କାହାଣୀ କହି ନିଜ ଅନୁମାନକୁ ଅଲଗା କରନ୍ତୁ।|कथा सुनाएँ और अपने अनुमान को अलग बताएँ।
`),
episode(6,9,7,`
Care After Crisis|ସଙ୍କଟ ପରେ ଯତ୍ନ|संकट के बाद देखभाल
What happens before the separate households are described?|ଅଲଗା ଗୃହର ବର୍ଣ୍ଣନା ପୂର୍ବରୁ କ’ଣ ଘଟେ?|अलग-अलग गृहों के वर्णन से पहले क्या होता है?
The princesses express their wish.|ରାଜକୁମାରୀମାନେ ନିଜ ଇଚ୍ଛା ଜଣାନ୍ତି।|राजकुमारियाँ अपनी इच्छा जताती हैं।
Yudhiṣṭhira is appointed.|ଯୁଧିଷ୍ଠିର ଶାସକ ହୁଅନ୍ତି।|युधिष्ठिर शासक बनते हैं।
The travellers reach Prabhāsa.|ଯାତ୍ରୀମାନେ ପ୍ରଭାସ ପହଞ୍ଚନ୍ତି।|यात्री प्रभास पहुँचते हैं।
Verse 7 gives their request; verse 8 describes the households.|୭ ଶ୍ଲୋକ ଅନୁରୋଧ, ୮ ଶ୍ଲୋକ ଗୃହ ବର୍ଣ୍ଣନା କରେ।|श्लोक ७ अनुरोध और ८ गृहों का वर्णन करता है।
Whose wishes are expressed in verse 7?|୭ ଶ୍ଲୋକରେ କାହାର ଇଚ୍ଛା କୁହାଯାଏ?|श्लोक ७ में किसकी इच्छा व्यक्त होती है?
What is stated and what are we assuming?|କ’ଣ କୁହାଯାଇଛି ଓ ଆମେ କ’ଣ ଅନୁମାନ କରୁଛୁ?|क्या कहा गया है और हम क्या मान रहे हैं?
Make a support map: who can help, and what should they ask first?|ସହାୟତା ମାନଚିତ୍ର କରନ୍ତୁ: କିଏ ସାହାଯ୍ୟ କରିବ ଓ ଆଗେ କ’ଣ ପଚାରିବ?|सहायता का नक्शा बनाएँ: कौन मदद कर सकता है और पहले क्या पूछेगा?
`),
episode(10,13,13,`
The Advice Filter|ପରାମର୍ଶ ପରଖ|सलाह की परख
How did Kṛṣṇa respond to Duryodhana’s fall?|ଦୁର୍ଯ୍ୟୋଧନଙ୍କ ପତନରେ କୃଷ୍ଣଙ୍କ ପ୍ରତିକ୍ରିୟା କ’ଣ ଥିଲା?|दुर्योधन के पतन पर कृष्ण की क्या प्रतिक्रिया थी?
He was not pleased.|ସେ ପ୍ରସନ୍ନ ହୋଇନଥିଲେ।|वे प्रसन्न नहीं हुए।
He celebrated it.|ସେ ଉତ୍ସବ କଲେ।|उन्होंने उत्सव मनाया।
The verse reports no response.|ଶ୍ଲୋକ କୌଣସି ପ୍ରତିକ୍ରିୟା କହେ ନାହିଁ।|श्लोक प्रतिक्रिया नहीं बताता।
Recognising harmful counsel is not celebrating suffering.|କୁପରାମର୍ଶ ଚିହ୍ନିବା ଓ ଦୁଃଖରେ ଆନନ୍ଦ ଅଲଗା।|कुसलाह पहचानना और पीड़ा पर खुश होना अलग हैं।
Find the reference to advice.|ପରାମର୍ଶର ଉଲ୍ଲେଖ ଖୋଜନ୍ତୁ।|सलाह का उल्लेख खोजें।
Distinguish recognising a consequence from celebrating it.|ପରିଣାମ ଚିହ୍ନିବା ଓ ଉତ୍ସବ କରିବାର ତଫାତ ଲେଖନ୍ତୁ।|परिणाम पहचानने और उसका उत्सव मनाने में अंतर लिखें।
Write one question to ask before following advice.|ପରାମର୍ଶ ମାନିବା ପୂର୍ବରୁ ପଚାରିବାକୁ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ।|सलाह मानने से पहले पूछने के लिए एक सवाल लिखें।
`),
episode(14,18,16,`
The Stewardship Board|ଦାୟିତ୍ୱ ଫଳକ|उत्तरदायित्व की पट्टी
Why was Yudhiṣṭhira appointed?|ଯୁଧିଷ୍ଠିରଙ୍କୁ କାହିଁକି ଶାସକ କରାଗଲା?|युधिष्ठिर को क्यों नियुक्त किया गया?
To model principled governance.|ଧର୍ମଭିତ୍ତିକ ଶାସନର ଉଦାହରଣ ପାଇଁ।|धर्मसम्मत शासन का उदाहरण देने के लिए।
To rule without anyone’s help.|କାହାରି ସାହାଯ୍ୟ ବିନା ଶାସନ ପାଇଁ।|बिना किसी की सहायता शासन करने के लिए।
To begin the Prabhāsa journey.|ପ୍ରଭାସ ଯାତ୍ରା ଆରମ୍ଭ ପାଇଁ।|प्रभास की यात्रा शुरू करने के लिए।
Verse 16 gives the aim; 18 shows his brothers’ support.|୧୬ ଶ୍ଲୋକ ଲକ୍ଷ୍ୟ ଓ ୧୮ ଭାଇମାନଙ୍କ ସହଯୋଗ ଦେଖାଏ।|श्लोक १६ उद्देश्य और १८ भाइयों का सहयोग दिखाता है।
Who receives responsibility in 16 and protection in 17?|୧୬ରେ ଦାୟିତ୍ୱ ଓ ୧୭ରେ ସୁରକ୍ଷା କାହାକୁ ମିଳେ?|१६ में ज़िम्मेदारी और १७ में संरक्षण किसे मिलता है?
Use one verse to distinguish authority from stewardship.|ଏକ ଶ୍ଲୋକ ଆଧାରରେ ଅଧିକାର ଓ ଦାୟିତ୍ୱ ଅଲଗା କରନ୍ତୁ।|एक श्लोक से अधिकार और उत्तरदायित्व का अंतर बताएँ।
Choose an obligation: who needs support, who can help, and when will you follow up?|ଦାୟିତ୍ୱ ବାଛନ୍ତୁ: କାହାକୁ ସହାୟତା ଦରକାର, କିଏ କରିବ ଓ କେବେ ପୁଣି ଖବର ନେବେ?|एक ज़िम्मेदारी चुनें: किसे मदद चाहिए, कौन करेगा और आप कब फिर पूछेंगे?
`),
episode(19,23,19,`
Duty Without Clinging|ଆସକ୍ତି ବିନା କର୍ତ୍ତବ୍ୟ|आसक्ति के बिना कर्तव्य
Which ideas appear together in verse 19?|୧୯ ଶ୍ଲୋକରେ କେଉଁ ଧାରଣା ଏକାଠି ଅଛି?|श्लोक १९ में कौन-से विचार साथ आते हैं?
Household customs and detachment.|ଗୃହସ୍ଥ ରୀତି ଓ ଅନାସକ୍ତି।|गृहस्थ परंपराएँ और वैराग्य।
Detachment and avoiding every duty.|ଅନାସକ୍ତି ଓ ସବୁ କର୍ତ୍ତବ୍ୟକୁ ଏଡ଼ାଇବା।|वैराग्य और हर कर्तव्य से बचना।
Household life and seeking praise.|ଗୃହସ୍ଥ ଜୀବନ ଓ ପ୍ରଶଂସା ଖୋଜିବା।|गृहस्थ जीवन और प्रशंसा की चाह।
In Dvārakā, knowledge and detachment coexist with household life.|ଦ୍ୱାରକାରେ ଜ୍ଞାନ ଓ ଅନାସକ୍ତି ଗୃହସ୍ଥ ଜୀବନ ସହ ରହେ।|द्वारका में ज्ञान और वैराग्य गृहस्थ जीवन के साथ हैं।
Find one quality described in verse 20.|୨୦ ଶ୍ଲୋକର ଗୋଟିଏ ଗୁଣ ଖୋଜନ୍ତୁ।|श्लोक २० में वर्णित एक गुण खोजें।
How can care coexist with not clinging to praise?|ପ୍ରଶଂସାକୁ ନ ଧରି ଯତ୍ନ କିପରି ନେବେ?|प्रशंसा की आसक्ति के बिना देखभाल कैसे संभव है?
Pick a useful duty to do well even if nobody notices.|କେହି ନ ଦେଖିଲେ ବି ଭଲରେ କରିବାକୁ କର୍ତ୍ତବ୍ୟ ବାଛନ୍ତୁ।|एक उपयोगी कर्तव्य चुनें जिसे आप बिना प्रशंसा के भी अच्छी तरह करें।
`),
episode(24,28,28,`
The Seva Planner|ସେବା ଯୋଜନା|सेवा की योजना
How does the Prabhāsa episode close?|ପ୍ରଭାସ ପ୍ରସଙ୍ଗ କିପରି ଶେଷ ହୁଏ?|प्रभास का प्रसंग कैसे समाप्त होता है?
With prasāda and respectful hospitality.|ପ୍ରସାଦ ଓ ସମ୍ମାନପୂର୍ଣ୍ଣ ଆତିଥ୍ୟ ସହ।|प्रसाद और आदरपूर्ण आतिथ्य से।
With a return to Sāndīpani’s school.|ସାନ୍ଦୀପନିଙ୍କ ଆଶ୍ରମକୁ ଫେରି।|सांदीपनि के आश्रम लौटकर।
With the contest of seven bulls.|ସାତ ବଳଦର ପ୍ରତିଯୋଗିତା ସହ।|सात बैलों की प्रतियोगिता से।
Verse 28 describes food offered first to the Lord and served with respect.|୨୮ ଶ୍ଲୋକ ପ୍ରଭୁଙ୍କୁ ଅର୍ପିତ ଭୋଜନ ଓ ସମ୍ମାନ ବର୍ଣ୍ଣନା କରେ।|श्लोक २८ प्रभु को अर्पित भोजन और सम्मान बताता है।
Find the travel, offerings and hospitality in verses 25, 26 and 28.|୨୫, ୨୬ ଓ ୨୮ରେ ଯାତ୍ରା, ଅର୍ପଣ ଓ ଆତିଥ୍ୟ ଖୋଜନ୍ତୁ।|२५, २६ और २८ में यात्रा, अर्पण और आतिथ्य खोजें।
Which detail shows giving with respect?|କେଉଁ ତଥ୍ୟ ସମ୍ମାନର ସହ ଦେବା ଦେଖାଏ?|कौन-सा विवरण सम्मान से देना दिखाता है?
Plan a small service: ask what is welcome, agree on the help, and follow through.|ଛୋଟ ସେବା ଯୋଜନା କରନ୍ତୁ: କ’ଣ ଦରକାର ପଚାରନ୍ତୁ, ସହମତି ନିଅନ୍ତୁ ଓ କାମ କରନ୍ତୁ।|छोटी सेवा की योजना बनाएँ: ज़रूरत पूछें, सहमति लें और काम पूरा करें।
`)];
const dialogue=[
[2,"uddhava","teach,thank,guru,ଗୁରୁ,ଶିକ୍ଷକ,गुरु,शिक्षक",`How did Kṛṣṇa honour His teacher?|କୃଷ୍ଣ ତାଙ୍କ ଗୁରୁଙ୍କୁ କିପରି ସମ୍ମାନ କଲେ?|कृष्ण ने गुरु का सम्मान कैसे किया?
He returned Sāndīpani’s son after learning from him. How might you thank a teacher today?|ସାନ୍ଦୀପନିଙ୍କଠାରୁ ଶିଖି ତାଙ୍କ ପୁଅକୁ ଫେରାଇ ଆଣିଲେ। ଆପଣ ଶିକ୍ଷକଙ୍କୁ କିପରି ଧନ୍ୟବାଦ ଦେବେ?|सांदीपनि से सीखकर वे उनके पुत्र को लौटा लाए। आज आप गुरु को कैसे धन्यवाद देंगे?`],
[7,"vidura","care,princess,help,ସାହାଯ୍ୟ,ରାଜକୁମାରୀ,मदद,राजकुमारी",`Whose wishes does the story notice?|କାହାର ଇଚ୍ଛାକୁ କାହାଣୀ ଗୁରୁତ୍ୱ ଦେଉଛି?|कथा किसकी इच्छा पर ध्यान देती है?
The princesses express their own request. In a modern situation, listen to what someone needs before deciding how to help.|ରାଜକୁମାରୀମାନେ ନିଜ ଇଚ୍ଛା ଜଣାନ୍ତି। ଆଜି ସାହାଯ୍ୟ ପୂର୍ବରୁ ଅନ୍ୟର ଆବଶ୍ୟକତା ଶୁଣନ୍ତୁ।|राजकुमारियाँ अपना अनुरोध जताती हैं। आज मदद करने से पहले व्यक्ति की ज़रूरत सुनें।`],
[13,"uddhava","advice,fall,pleased,ପରାମର୍ଶ,ପତନ,सलाह,पतन",`Was Kṛṣṇa pleased at Duryodhana’s fall?|ଦୁର୍ଯ୍ୟୋଧନଙ୍କ ପତନରେ କୃଷ୍ଣ ପ୍ରସନ୍ନ ହେଲେ କି?|क्या दुर्योधन के पतन से कृष्ण प्रसन्न हुए?
No. Uddhava links his ruin to bad advice and says the sight did not please Kṛṣṇa.|ନା। ଉଦ୍ଧବ ପତନକୁ କୁପରାମର୍ଶ ସହ ଯୋଡ଼ି କହନ୍ତି ଯେ କୃଷ୍ଣ ପ୍ରସନ୍ନ ହେଲେ ନାହିଁ।|नहीं। उद्धव पतन को कुसलाह से जोड़ते हैं और बताते हैं कि कृष्ण प्रसन्न नहीं हुए।`],
[16,"yudhishthira","authority,responsib,steward,ଦାୟିତ୍ୱ,ଅଧିକାର,अधिकार,जिम्मेदारी,ज़िम्मेदारी",`Is authority a reward or a responsibility here?|ଏଠାରେ ଅଧିକାର ପୁରସ୍କାର ନା ଦାୟିତ୍ୱ?|यहाँ अधिकार पुरस्कार है या ज़िम्मेदारी?
The appointment sets an example of principled rule. Ask whom your own decisions serve.|ନିଯୁକ୍ତି ଧର୍ମଭିତ୍ତିକ ଶାସନର ଉଦାହରଣ। ନିଜ ନିଷ୍ପତ୍ତି କାହା ପାଇଁ ଭାବନ୍ତୁ।|नियुक्ति धर्मसम्मत शासन का उदाहरण देती है। सोचें कि आपके निर्णय किसके काम आते हैं।`],
[23,"vidura","devotion,pastimes,lens,ଭକ୍ତି,ଲୀଳା,भक्ति,लीला",`What perspective does the verse offer on these pastimes?|ଏହି ଲୀଳା ବିଷୟରେ ଶ୍ଲୋକ କେଉଁ ଦୃଷ୍ଟିକୋଣ ଦିଏ?|इन लीलाओं पर श्लोक क्या दृष्टिकोण देता है?
It distinguishes divine pastimes from ordinary sense enjoyment and points to devotional service. Read the purport before making an analogy.|ଏହା ଦିବ୍ୟ ଲୀଳା ଓ ସାଧାରଣ ଇନ୍ଦ୍ରିୟସୁଖକୁ ଅଲଗା କରି ଭକ୍ତିସେବା ଦିଗକୁ ଦେଖାଏ। ତୁଳନା ପୂର୍ବରୁ ତାତ୍ପର୍ଯ୍ୟ ପଢ଼ନ୍ତୁ।|यह दिव्य लीला को साधारण इंद्रियसुख से अलग करके भक्ति-सेवा की ओर बताता है। तुलना करने से पहले तात्पर्य पढ़ें।`],
[28,"uddhava","hospitality,pilgrim,guest,ଆତିଥ୍ୟ,ଅତିଥି,आतिथ्य,अतिथि",`How did the pilgrims show hospitality?|ଯାତ୍ରୀମାନେ କିପରି ଆତିଥ୍ୟ ଦେଖାଇଲେ?|यात्रियों ने आतिथ्य कैसे दिखाया?
They served food first offered to the Lord and treated their guests with respect.|ସେମାନେ ପ୍ରଭୁଙ୍କୁ ଅର୍ପିତ ଭୋଜନ ପରିବେଷଣ କରି ଅତିଥିଙ୍କୁ ସମ୍ମାନ ଦେଲେ।|उन्होंने प्रभु को अर्पित भोजन परोसा और अतिथियों का आदर किया।`]
].map(([v,role,keys,s])=>{const [q,a]=lines(s);return {v,role,aliases:keys.split(","),q,a}});
const architecture={
10:lines(`Protect Mathurā|ମଥୁରାର ସୁରକ୍ଷା|मथुरा की रक्षा
Kṛṣṇa and His people|କୃଷ୍ଣ ଓ ତାଙ୍କ ଲୋକ|कृष्ण और उनके लोग
Let others act rather than doing everything Himself.|ସବୁ ନିଜେ ନ କରି ଅନ୍ୟଙ୍କୁ ସୁଯୋଗ ଦେବା।|सब स्वयं न करके दूसरों को अवसर देना।
Their capacity becomes visible.|ସେମାନଙ୍କ ଦକ୍ଷତା ଦେଖାଯାଏ।|उनकी क्षमता दिखाई देती है।`),
17:lines(`Principled governance and protection|ନୀତିପୂର୍ଣ୍ଣ ଶାସନ ଓ ସୁରକ୍ଷା|धर्मसम्मत शासन और संरक्षण
Kṛṣṇa, Yudhiṣṭhira, Uttarā and her child|କୃଷ୍ଣ, ଯୁଧିଷ୍ଠିର, ଉତ୍ତରା ଓ ଶିଶୁ|कृष्ण, युधिष्ठिर, उत्तरा और शिशु
Appointment, protection and shared duties|ନିଯୁକ୍ତି, ସୁରକ୍ଷା ଓ ମିଳିତ ଦାୟିତ୍ୱ|नियुक्ति, संरक्षण और साझा दायित्व
The child is protected; the brothers support the ruler.|ଶିଶୁ ସୁରକ୍ଷିତ ହୁଏ ଓ ଭାଇମାନେ ଶାସକଙ୍କୁ ସହଯୋଗ କରନ୍ତି।|शिशु की रक्षा होती है और भाई शासक का सहयोग करते हैं।`),
26:lines(`Reverence and hospitality|ଶ୍ରଦ୍ଧା ଓ ଆତିଥ୍ୟ|श्रद्धा और आतिथ्य
Visitors at Prabhāsa and their guests|ପ୍ରଭାସର ଯାତ୍ରୀ ଓ ଅତିଥି|प्रभास के यात्री और उनके अतिथि
Offer respect, give, and serve food.|ସମ୍ମାନ ଦିଅନ୍ତୁ, ଦାନ ଓ ଭୋଜନ ସେବା କରନ୍ତୁ।|सम्मान दें, दान करें और भोजन परोसें।
A visit becomes an occasion for service.|ଯାତ୍ରା ସେବାର ସୁଯୋଗ ହୁଏ।|यात्रा सेवा का अवसर बनती है।`)
};
globalThis.PIE_SB33_DATA={verses,episodes,dialogue,architecture};
})();
