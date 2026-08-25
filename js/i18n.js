const translations = {
  ar: {
    nameGroom:    "حسنين",
    nameBride:    "خديجة",
    footerNames:  "خديجة وحسنين",
    heroDate:     "١٥ أكتوبر ٢٠٢٦، الساعة ٥:٠٠",
    venueShort:   "JASMIN & LOUISA EVENTS, TAASTRUP",
    bismillahText: "بسم الله الرحمن الرحيم",
    inviteText:   "بكل سرور نتشرف بحضوركم لحفل ولدينا",
    inviteNames:  "حسنين و خديجة",
    inviteClosing: "بحضوركم تكتمل فرحتنا",
    inviteDetails: "الخميس ١٥ أكتوبر ٢٠٢٦ · الساعة ٥:٠٠\nJasmin & Louisa Events",
    /* Tom overskrift — den arabiske side har kun sætningen, skjules af :empty */
    rsvpHead:      "",
    rsvpText:      "بكل لطف نرجو التأكيد بالحضور أو عدم الحضور قبل",
    rsvpDate:      "١٠ سبتمبر ٢٠٢٦",
    rsvpGroomRole: "عائلة العريس",
    rsvpGroomName: "نازية شاهين",
    rsvpBrideRole: "عائلة العروس",
    rsvpBrideName: "أم صكر",
    programTitle: "برنامج الحفل",
    progTime1:    "٥:٠٠",
    prog1:        "وصول الضيوف",
    progTime2:    "٦:٠٠",
    prog2:        "الدخول الأول للعرسان",
    progTime3:    "٧:٠٠",
    prog3:        "العشاء",
    progTime4:    "٩:٠٠",
    prog4:        "فتح الأقسام",
    progTime5:    "٩:٠٠",
    prog5:        "الدخول الثاني للعرسان",
    progTime6:    "٩:٣٠",
    prog6:        "تقطيع الكعكة",
    progTime7:    "بعد ذلك",
    prog7:        "التقاط صور مع العرسان",
    venueText:    "من الساعة الخامسة إلى الساعة التاسعة سوف يكون للنساء فقط\nعند الساعة التاسعة يكون الرجال والنساء معاً\nوحينها يدخل العرسان",
    parkingHead:  "المواصلات والوصول",
    parkingText:  "يتوفر موقف للسيارات.",
    venueTitle:   "موقعنا",
    venueDesc:    "Jasmin & Louisa Events\nRoskildevej 321B\n2630 Taastrup",
    mapLink:      "افتح في خرائط جوجل →",
    footerDate:   "١٥ أكتوبر ٢٠٢٦",
    dir: "rtl"
  },
  en: {
    nameGroom:    "Hasnain",
    nameBride:    "Khadija",
    footerNames:  "KHADIJA & HASNAIN",
    heroDate:     "15 OCTOBER 2026, 5:00 PM",
    venueShort:   "JASMIN & LOUISA EVENTS, TAASTRUP",
    bismillahText: "In the name of Allah, the Most Gracious, the Most Merciful",
    inviteText:   "Together with our families, we invite you to celebrate the beginning of our journey together",
    /* Tomme felter skjules af :empty — den engelske invitation er
       én sætning og har hverken navnelinje eller afsluttende linje */
    inviteNames:  "",
    inviteClosing: "",
    inviteDetails: "Thursday 15 October 2026 · 5:00 PM\nJasmin & Louisa Events",
    rsvpHead:      "RSVP",
    rsvpText:      "We kindly ask you to confirm your attendance by",
    rsvpDate:      "10 September 2026",
    rsvpGroomRole: "Groom’s Family",
    rsvpGroomName: "Nazia Shaheen",
    rsvpBrideRole: "Bride’s Family",
    rsvpBrideName: "Um Sager",
    programTitle: "Order of Events",
    progTime1:    "5:00 PM",
    prog1:        "Guest Arrival",
    progTime2:    "6:00 PM",
    prog2:        "Bride & Groom’s First Entrance",
    progTime3:    "7:00 PM",
    prog3:        "Dinner",
    progTime4:    "9:00 PM",
    prog4:        "Sections Open",
    progTime5:    "9:00 PM",
    prog5:        "Bride & Groom’s Second Entrance",
    progTime6:    "9:30 PM",
    prog6:        "Cake Cutting",
    progTime7:    "Afterwards",
    prog7:        "Photos with the Bride & Groom",
    venueText:    "The celebration will begin with separate sections for women and men. The bride and groom will make their first entrance in the women’s section at 6:00 PM. At 9:00 PM, the sections will open up, and the bride and groom will make their second entrance. The celebration will then continue together with all guests.",
    parkingHead:  "Parking and access",
    parkingText:  "Parking is available at the venue.",
    venueTitle:   "Find us",
    venueDesc:    "Jasmin & Louisa Events\nRoskildevej 321B\n2630 Taastrup",
    mapLink:      "Open in Google Maps →",
    footerDate:   "15 OCTOBER 2026",
    dir: "ltr"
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
  let preferred = 'en';
  try {
    const stored = localStorage.getItem('weddingLang');
    if (stored && translations[stored]) preferred = stored;
  } catch(e) {}
  setLang(preferred);
})();
