const translations = {
  da: {
    nameGroom:    "Hasnain",
    nameBride:    "Khadija",
    footerNames:  "KHADIJA & HASNAIN",
    heroDate:     "3. OKTOBER 2026, KL. 17:00",
    inviteLabel:  "MED GLÆDE",
    inviteText:   "Du er inviteret til vores bryllup og vi håber, at du vil være med til at fejre dagen og begyndelsen på vores fælles liv",
    program:      "PROGRAM",
    prog1:        "Velkomst og samling",
    prog2:        "Brudeparrets Entré",
    prog3:        "Middag",
    prog4:        "Der åbnes op mellem lokalerne – brudeparret gør endnu en entré",
    prog5:        "Herefter vil der være mulighed for at tage billeder med brudeparret",
    venueText:    "Festen begynder med kvinder og mænd i hver deres lokale, hvor mænd ikke har adgang til kvindernes afdeling. Kl. 18 gør brudeparret deres første entré i kvindernes afdeling. Kl. 21 åbnes der op mellem lokalerne, og brudeparret gør endnu en entré, hvorefter fejringen fortsætter samlet med alle gæster.",
    parkingHead:  "Parkering og adgang",
    parkingText:  "Der er parkering ved stedet.",
    venueTitle:   "Find os",
    venueDesc:    "Bloom Event\nGammel Køge Landevej 117\n2500 Valby",
    mapLink:      "Åbn i Google Maps →",
    footerDate:   "3. OKTOBER 2026",
    dir: "ltr"
  },
  ar: {
    nameGroom:    "حسنين",
    nameBride:    "خديجة",
    footerNames:  "خديجة وحسنين",
    heroDate:     "٣ أكتوبر ٢٠٢٦، الساعة ٥:٠٠",
    inviteLabel:  "بكل سرور",
    inviteText:   "أنت مدعو إلى حفل زفافنا، ونأمل أن تشاركنا الاحتفال بهذا اليوم وبداية حياتنا المشتركة",
    program:      "البرنامج",
    prog1:        "الاستقبال والترحيب",
    prog2:        "دخول العروسين",
    prog3:        "العشاء",
    prog4:        "يتم فتح الاتصال بين الغرفتين – ويقوم العروسان بمدخل آخر",
    prog5:        "بعد ذلك سيكون من الممكن التقاط الصور مع العروسان",
    venueText:    "يبدأ الحفل بفصل الرجال والنساء في غرف منفصلة، ولا يُسمح للرجال بالدخول إلى جانب النساء. الساعة 18 هناك دخول خاص للنساء فقط. الساعة 21 يُفتح الفصل بين الغرف بحيث يمكن للرجال والنساء أن يكونوا معًا، ويُقام دخول للعروسين.",
    parkingHead:  "المواصلات والوصول",
    parkingText:  "يتوفر موقف للسيارات.",
    venueTitle:   "موقعنا",
    venueDesc:    "بلوم إيفنت\nGammel Køge Landevej 117\n2500 Valby",
    mapLink:      "افتح في خرائط جوجل →",
    footerDate:   "٣ أكتوبر ٢٠٢٦",
    dir: "rtl"
  },
  ur: {
    nameGroom:    "حسنین",
    nameBride:    "خدیجہ",
    footerNames:  "خدیجہ اور حسنین",
    heroDate:     "۳ اکتوبر ۲۰۲۶، شام ۵:۰۰",
    inviteLabel:  "دل سے",
    inviteText:   "آپ کو ہماری شادی میں مدعو کیا جاتا ہے اور ہمیں امید ہے کہ آپ اس دن اور ہماری مشترکہ زندگی کے آغاز کا جشن ہمارے ساتھ منائیں گے",
    program:      "پروگرام",
    prog1:        "استقبال اور جمع",
    prog2:        "دلہن دلہن کا داخلہ",
    prog3:        "شام کا کھانا",
    prog4:        "کمروں کے درمیان دروازہ کھل جائے گا – دلہن اور دلہا دوبارہ داخل ہوں گے",
    prog5:        "اس کے بعد برائے کرم دلہن اور دلہا کے ساتھ تصاویر کھینچوانے کی سہولت موجود ہوگی",
    venueText:    "تقریب علیحدہ شروع ہوگی جہاں خواتین اور مرد الگ کمروں میں ہوں گے، اور مردوں کو خواتین کے حصے میں داخلے کی اجازت نہیں ہے۔ رات 18 بجے صرف خواتین کے لئے داخلہ ہوگا۔ رات 21 بجے کمروں کے درمیان دروازہ کھل جائے گا تاکہ مرد اور خواتین ایک ساتھ ہو سکیں، اور دلہن و دلہا کے لئے ایک داخلہ ترتیب دیا جائے گا.",
    parkingHead:  "پارکنگ اور رسائی",
    parkingText:  "جگہ پر پارکنگ دستیاب ہے۔",
    venueTitle:   "ہمیں یہاں تلاش کریں",
    venueDesc:    "بلوم ایونٹ\nGammel Køge Landevej 117\n2500 Valby",
    mapLink:      "گوگل میپس میں کھولیں ←",
    footerDate:   "۳ اکتوبر ۲۰۲۶",
    dir: "rtl"
  }
};

function setLang(lang) {
  const t = translations[lang];
  if (!t) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });
  const isRTL = t.dir === 'rtl';
  document.body.classList.toggle('rtl', isRTL);
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', t.dir);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  try { localStorage.setItem('weddingLang', lang); } catch(e) {}
}

(function init() {
  let preferred = 'da';
  try {
    const stored = localStorage.getItem('weddingLang');
    if (stored && translations[stored]) preferred = stored;
  } catch(e) {}
  setLang(preferred);
})();
