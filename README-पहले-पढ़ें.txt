==========================================================
 ICIA WEBSITE, अब कोई भी बदलाव सिर्फ़ एक जगह करना है
==========================================================

पहले हर पेज में हेडर, फुटर, CSS और रजिस्टर का लिंक अलग-अलग कॉपी था।
अब ये सब अलग-अलग फ़ाइलों में हैं और सारे पेज इन्हीं को इस्तेमाल करते हैं।


क्या बदलना है?              किस फ़ाइल में बदलें?
----------------------------------------------------------------------
REGISTER बटन का लिंक        assests/js/site-config.js   ->  registerUrl
   (हेडर, मोबाइल मेन्यू, फुटर, होमपेज के बटन, सब एक साथ बदल जाएंगे)

फ़ोन / ईमेल / पता            assests/js/site-config.js   ->  contact
मेन्यू में पेज जोड़ना/हटाना    assests/js/site-config.js   ->  menu
   (डेस्कटॉप और मोबाइल दोनों मेन्यू एक साथ बदलते हैं)
फुटर के लिंक                assests/js/site-config.js   ->  footerQuickLinks / footerMoreLinks
Facebook / YouTube लिंक      assests/js/site-config.js   ->  social

हेडर/फुटर का डिज़ाइन         assests/js/layout.js        (आम तौर पर ज़रूरत नहीं)
लोगो (ICAI emblem)           assests/img/icai-emblem.png (वही नाम रखकर इमेज बदलें)
हेडर के नाम का आकार/रंग       assests/css/header.css
ब्रांच का नाम (हर जगह)         assests/js/site-config.js  ->  brandName (हेडर, फुटर, कॉपीराइट)
रंग (colors)                assests/css/theme.css
फ़ॉन्ट                      Manrope (Google Fonts से), assests/css/fonts.css
बाकी common styling          assests/css/base.css


रजिस्टर बटन किसी भी पेज में नया लगाना हो तो
----------------------------------------------------------------------
    <a href="#" data-register>Register</a>
ऐसा लिखें, इसका लिंक अपने-आप site-config.js के registerUrl से जुड़ जाएगा।


नया पेज बनाते समय (हर पेज में ये 3 लाइनें होनी चाहिए)
----------------------------------------------------------------------
1) <head> में:
     <link rel="stylesheet" href="assests/css/theme.css" />
     <link rel="stylesheet" href="assests/css/fonts.css" />
     <link rel="stylesheet" href="assests/css/base.css" />
     <link rel="stylesheet" href="assests/css/header.css" />
     <script src="assests/js/site-config.js"></script>

2) <body> खुलते ही (हेडर की जगह):
     <script src="assests/js/layout.js" data-part="header"></script>

3) पेज के आख़िर में, footer की जगह:
     <script src="assests/js/layout.js" data-part="footer"></script>

(अगर पेज किसी सब-फोल्डर में है तो हर जगह  assests/  की जगह  ../assests/  लिखें)
सबसे आसान तरीका: privacy_policy.html की कॉपी बनाकर उसका content बदल दें।


ध्यान रखें
----------------------------------------------------------------------
• फोल्डर का नाम "assests" (spelling की गलती के साथ) जानबूझकर वैसा ही रखा है,
  क्योंकि उसमें पहले से images हैं और पेजों में उसी नाम से जुड़ी हैं।
• index-old.html को नहीं छेड़ा गया है (पुरानी बैकअप फ़ाइल है)।
• हेडर/फुटर अब JavaScript से बनते हैं, इसलिए पेज चलाने के लिए
  JavaScript चालू होना ज़रूरी है (सभी ब्राउज़र में डिफ़ॉल्ट चालू रहता है)।
