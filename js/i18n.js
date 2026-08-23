const translations = {
  ar: {
    nameGroom:    "حسنين",
    nameBride:    "خديجة",
    footerNames:  "خديجة وحسنين",
    heroDate:     "٣ أكتوبر ٢٠٢٦، الساعة ٥:٠٠",
    bismillahText: "بسم الله الرحمن الرحيم",
    inviteText:   "نحن وعائلاتنا ندعوكم للاحتفال ببداية رحلتنا معًا",
    rsvpHead:      "تأكيد الحضور",
    rsvpText:      "نرجو منكم تأكيد حضوركم قبل ٢٠ سبتمبر ٢٠٢٦.",
    rsvpGroomRole: "عائلة العريس",
    rsvpGroomName: "نازية شاهين",
    rsvpBrideRole: "عائلة العروس",
    rsvpBrideName: "أم ساجر",
    program:      "البرنامج",
    prog1:        "وصول الضيوف",
    prog2:        "الدخول الأول للعروسين",
    prog3:        "العشاء",
    prog4:        "فتح الأقسام",
    prog5:        "الدخول الثاني للعروسين",
    prog6:        "تقطيع الكعكة",
    prog7:        "بعد ذلك: التقاط صور مع العروسين",
    venueText:    "يبدأ الحفل بفصل الرجال والنساء في غرف منفصلة، ولا يُسمح للرجال بالدخول إلى جانب النساء. الساعة 18 هناك دخول خاص للنساء فقط. الساعة 21 يُفتح الفصل بين الغرف بحيث يمكن للرجال والنساء أن يكونوا معًا، ويُقام دخول للعروسين.",
    parkingHead:  "المواصلات والوصول",
    parkingText:  "يتوفر موقف للسيارات.",
    venueTitle:   "موقعنا",
    venueDesc:    "بلوم إيفنت\nGammel Køge Landevej 117\n2500 Valby",
    mapLink:      "افتح في خرائط جوجل →",
    footerDate:   "٣ أكتوبر ٢٠٢٦",
    dir: "rtl"
  },
  en: {
    nameGroom:    "Hasnain",
    nameBride:    "Khadija",
    footerNames:  "KHADIJA & HASNAIN",
    heroDate:     "3 OCTOBER 2026, 5:00 PM",
    bismillahText: "In the name of Allah, the Most Gracious, the Most Merciful",
    inviteText:   "Together with our families, we invite you to celebrate the beginning of our journey together",
    rsvpHead:      "RSVP",
    rsvpText:      "We kindly ask you to confirm your attendance by 20 September 2026.",
    rsvpGroomRole: "Groom’s Family",
    rsvpGroomName: "Nazia Shaheen",
    rsvpBrideRole: "Bride’s Family",
    rsvpBrideName: "Um Sager",
    program:      "PROGRAM",
    prog1:        "Guest Arrival",
    prog2:        "Bride & Groom’s First Entrance",
    prog3:        "Dinner",
    prog4:        "Sections Open",
    prog5:        "Bride & Groom’s Second Entrance",
    prog6:        "Cake Cutting",
    prog7:        "Photos with the Bride & Groom",
    venueText:    "The celebration will begin with separate sections for women and men. The bride and groom will make their first entrance in the women’s section at 6:00 PM. At 9:00 PM, the sections will open up, and the bride and groom will make their second entrance. The celebration will then continue together with all guests.",
    parkingHead:  "Parking and access",
    parkingText:  "Parking is available at the venue.",
    venueTitle:   "Find us",
    venueDesc:    "Bloom Event\nGammel Køge Landevej 117\n2500 Valby",
    mapLink:      "Open in Google Maps →",
    footerDate:   "3 OCTOBER 2026",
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
