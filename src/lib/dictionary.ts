export type Lang = "TR" | "DE" | "EN" | "KU" | "CKB";

type Entry = { TR: string; DE: string; EN: string; KU?: string; CKB?: string };

export const DICT = {
  // Nav / footer (shared across every Next.js page)
  nav_home: { TR: "Ana Sayfa", DE: "Startseite", EN: "Home", KU: "Serûpel", CKB: "سەرەکی" },
  nav_menu_label: { TR: "Menü", DE: "Menü", EN: "Menu", KU: "Menû", CKB: "مینیو" },
  nav_destinations: { TR: "Destinasyonlar", DE: "Destinationen", EN: "Destinations", KU: "Cihên Gerê", CKB: "شوێنەکان" },
  nav_packages: { TR: "Paketler", DE: "Pakete", EN: "Packages", KU: "Pakêt", CKB: "پاکێجەکان" },
  nav_experiences: { TR: "Deneyimler", DE: "Erlebnisse", EN: "Experiences", KU: "Ezmûn", CKB: "ئەزموونەکان" },
  nav_matchweekends: { TR: "Match Weekends", DE: "Match Weekends", EN: "Match Weekends", KU: "Match Weekends", CKB: "Match Weekends" },
  nav_about: { TR: "Hakkımızda", DE: "Über uns", EN: "About Us", KU: "Der Barê Me De", CKB: "دەربارەمان" },
  nav_cta: { TR: "Rezervasyon", DE: "Buchung", EN: "Reservation", KU: "Rezervasyon", CKB: "ڕیزێرڤکردن" },
  // Yaş iddiası site genelinde 12.000 — statik sayfalarda hizalanmıştı ama
  // Next.js footer'ı (VamFooter) atlanmıştı, iki taraf farklı sayı söylüyordu.
  footer_tagline: {
    TR: "12.000 yıllık topraklarda yeni çağın turizmi.",
    DE: "Reisen einer neuen Zeit auf 12.000 Jahre altem Boden.",
    EN: "A new era of travel across 12,000-year-old lands.",
    KU: "Li ser axa 12.000 salî, geriyana serdemek nû.",
    CKB: "گەشتیاری سەردەمێکی نوێ لەسەر خاکێکی ١٢،٠٠٠ ساڵە.",
  },
  footer_col_platform: { TR: "Platform", DE: "Platform", EN: "Platform", KU: "Platform", CKB: "پلاتفۆرم" },
  footer_col_company: { TR: "Şirket", DE: "Unternehmen", EN: "Company", KU: "Şirket", CKB: "کۆمپانیا" },
  footer_col_support: { TR: "Destek", DE: "Support", EN: "Support", KU: "Piştgirî", CKB: "پشتگیری" },
  footer_guides: { TR: "Rehberler", DE: "Guides", EN: "Guides", KU: "Rêber", CKB: "ڕێبەرەکان" },
  footer_reviews: { TR: "Değerlendirmeler", DE: "Bewertungen", EN: "Reviews", KU: "Nirxandin", CKB: "هەڵسەنگاندنەکان" },
  footer_about: { TR: "Hakkımızda", DE: "Über uns", EN: "About Us", KU: "Der Barê Me De", CKB: "دەربارەمان" },
  footer_contact: { TR: "İletişim", DE: "Kontakt", EN: "Contact", KU: "Têkilî", CKB: "پەیوەندی" },
  footer_terms_sale: { TR: "Mesafeli Satış Sözleşmesi", DE: "Fernabsatzvertrag", EN: "Distance Sales Agreement", KU: "Peymana Firotana ji Dûr", CKB: "ڕێککەوتنی فرۆشتنی دوور" },
  footer_cancel_policy: { TR: "İptal Politikası", DE: "Stornierungsrichtlinie", EN: "Cancellation Policy", KU: "Siyaseta Betalkirinê", CKB: "سیاسەتی هەڵوەشاندنەوە" },
  footer_privacy: { TR: "Gizlilik", DE: "Datenschutz", EN: "Privacy", KU: "Nihênî", CKB: "تایبەتمەندی" },
  footer_impressum: { TR: "Yasal Bilgiler", DE: "Impressum", EN: "Legal Notice", KU: "Agahiyên Fermî", CKB: "زانیاری یاسایی" },
  footer_service_terms: { TR: "Hizmet Şartları", DE: "Nutzungsbedingungen", EN: "Terms of Service", KU: "Mercên Karûbarê", CKB: "مەرجەکانی خزمەتگوزاری" },
  footer_partner_login: { TR: "Acente / Yönetici Girişi", DE: "Partner-/Admin-Login", EN: "Partner / Admin Login", KU: "Ketina Partner / Rêvebir", CKB: "چوونەژوورەوەی هاوبەش/بەڕێوەبەر" },

  // Cookie rıza banner'ı (site geneli, layout.tsx)
  cookie_consent_text: {
    TR: "Bu site, deneyiminizi iyileştirmek ve ziyaretçi istatistiklerini anlamak için çerezler kullanır.",
    DE: "Diese Website verwendet Cookies, um Ihre Erfahrung zu verbessern und Besucherstatistiken zu verstehen.",
    EN: "This site uses cookies to improve your experience and understand visitor statistics.",
    KU: "Ev malper çerezan bikar tîne da ku ezmûna we baştir bike û îstatîstîkên mêvanan fêm bike.",
    CKB: "ئەم ماڵپەڕە کووکیز بەکاردەهێنێت بۆ باشترکردنی ئەزموونت و تێگەیشتن لە ئامارەکانی سەردانکەران.",
  },
  cookie_consent_accept: { TR: "Kabul Et", DE: "Akzeptieren", EN: "Accept", KU: "Qebûl Bike", CKB: "قبوڵکردن" },
  cookie_consent_reject: { TR: "Reddet", DE: "Ablehnen", EN: "Reject", KU: "Red Bike", CKB: "ڕەتکردنەوە" },

  // Generic / shared chrome
  breadcrumb_home: { TR: "Ana Sayfa", DE: "Startseite", EN: "Home", KU: "Serûpel", CKB: "سەرەکی" },
  breadcrumb_sep: { TR: "›", DE: "›", EN: "›", KU: "›", CKB: "‹" },
  all_destinations: { TR: "Destinasyonlar", DE: "Destinationen", EN: "Destinations", KU: "Cihên Gerê", CKB: "شوێنەکان" },
  all_bundles: { TR: "Paketler", DE: "Pakete", EN: "Packages", KU: "Pakêt", CKB: "پاکێجەکان" },
  destination_singular: { TR: "destinasyon", DE: "Destination", EN: "destination", KU: "cîh", CKB: "شوێن" },
  bundle_singular: { TR: "paket", DE: "Paket", EN: "package", KU: "pakêt", CKB: "پاکێج" },
  clear_filters: { TR: "✕ Filtreleri temizle", DE: "✕ Filter zurücksetzen", EN: "✕ Clear filters", KU: "✕ Fîlteran paqij bike", CKB: "✕ پاککردنەوەی فلتەرەکان" },

  filter_Tümü: { TR: "Tümü", DE: "Alle", EN: "All", KU: "Hemû", CKB: "هەموو" },
  filter_Arkeoloji: { TR: "Arkeoloji", DE: "Archäologie", EN: "Archaeology", KU: "Arkeolojî", CKB: "شوێنەواری" },
  filter_Doğa: { TR: "Doğa", DE: "Natur", EN: "Nature", KU: "Xwezayê", CKB: "سروشت" },
  filter_Tarih: { TR: "Tarih", DE: "Geschichte", EN: "History", KU: "Dîrok", CKB: "مێژوو" },
  filter_Kültür: { TR: "Kültür", DE: "Kultur", EN: "Culture", KU: "Çand", CKB: "کەلتوور" },
  filter_Mimari: { TR: "Mimari", DE: "Architektur", EN: "Architecture", KU: "Mîmarî", CKB: "تەلارسازی" },
  filter_Gastronomi: { TR: "Gastronomi", DE: "Gastronomie", EN: "Gastronomy", KU: "Xwarinên Herêmî", CKB: "خواردنی ناوچەیی" },

  // Destinations listing
  dest_eyebrow: { TR: "— Keşfet", DE: "— Entdecken", EN: "— Discover", KU: "— Vedigere", CKB: "— دۆزینەوە" },
  dest_h1: {
    TR: "Anadolu ve Mezopotamya'nın Kadim Durakları",
    DE: "Uralte Stätten Anatoliens und Mesopotamiens",
    EN: "Ancient Stations of Anatolia and Mesopotamia",
    KU: "Xalên Kevnar ên Anatolya û Mezopotamyayê",
    CKB: "شوێنە کۆنەکانی ئەناتۆلیا و مێزۆپۆتامیا",
  },
  dest_lede: {
    TR: "Göbeklitepe'nin taşlarından Ani'nin kiliselerine — on beş binyıllık bir coğrafyada, küratörlü duraklar.",
    DE: "Von den Steinen Göbeklitepes bis zu den Kirchen von Ani — kuratierte Stationen in einer fünfzehntausendjährigen Landschaft.",
    EN: "From the stones of Göbeklitepe to the churches of Ani — curated stops across a fifteen-thousand-year-old landscape.",
    KU: "Ji kevirên Gobeklîtepeyê heta dêrên Aniyê — di erdnîgariyek pazdeh hezar salî de, xalên hilbijartî.",
    CKB: "لە بەردەکانی گۆبەکلیتەپە هەتا کڵێساکانی ئانی — لە خاکێکی پازدە هەزار ساڵدا، شوێنی هەڵبژێردراو.",
  },
  dest_empty: {
    TR: "Bu kategoride henüz destinasyon eklenmedi.",
    DE: "In dieser Kategorie sind noch keine Destinationen vorhanden.",
    EN: "No destinations have been added to this category yet.",
    KU: "Hê li vê kategoriyê tu cîh nehatiye zêdekirin.",
    CKB: "لەم پۆلە هێشتا هیچ شوێنێک زیاد نەکراوە.",
  },
  dest_card_eyebrow_fallback: { TR: "Destinasyon", DE: "Destination", EN: "Destination", KU: "Cîh", CKB: "شوێن" },

  // Destination detail
  dest_back: { TR: "← Tüm Destinasyonlar", DE: "← Alle Destinationen", EN: "← All Destinations", KU: "← Hemû Cih", CKB: "→ هەموو شوێنەکان" },
  dest_features_title: { TR: "Öne Çıkan Özellikler", DE: "Highlights", EN: "Highlights", KU: "Taybetmendî", CKB: "تایبەتمەندییە دیارەکان" },
  // "Bugün Burada" — destinasyonun insan katmanı. Tarih değil, bugün orada
  // yaşayan hayat anlatılır (bkz. seedData.ts'teki SEED_LIVING_CULTURE notu).
  dest_living_title: { TR: "Bugün Burada", DE: "Heute hier", EN: "Living Today", KU: "Îro Li Vir", CKB: "ئەمڕۆ لێرە" },
  dest_living_lede: { TR: "Bu topraklarda bugün kim yaşıyor, ne pişiriyor, ne söylüyor.", DE: "Wer heute auf diesem Boden lebt, was gekocht und was erzählt wird.", EN: "Who lives on this land today — what they cook, what they tell.", KU: "Îro li ser vê axê kî dijî, çi dipêje, çi dibêje.", CKB: "ئەمڕۆ کێ لەم خاکەدا دەژی، چی لێدەنێت، چی دەگێڕێتەوە." },
  dest_related_title: { TR: "İlgili Destinasyonlar", DE: "Ähnliche Destinationen", EN: "Related Destinations", KU: "Cihên Girêdayî", CKB: "شوێنە پەیوەندیدارەکان" },
  dest_related_bundles_btn: { TR: "İlgili Paketleri Gör", DE: "Passende Pakete ansehen", EN: "View Matching Packages", KU: "Pakêtên Girêdayî Bibîne", CKB: "پاکێجە پەیوەندیدارەکان ببینە" },
  dest_reviews_suffix: { TR: "değerlendirme", DE: "Bewertungen", EN: "reviews", KU: "nirxandin", CKB: "هەڵسەنگاندن" },
  dest_location: { TR: "Konum", DE: "Lage", EN: "Location", KU: "Cîwar", CKB: "شوێن" },
  dest_nearest_city: { TR: "En Yakın Şehir", DE: "Nächste Stadt", EN: "Nearest City", KU: "Bajarê Herî Nêzîk", CKB: "نزیکترین شار" },
  dest_duration: { TR: "Önerilen Süre", DE: "Empfohlene Dauer", EN: "Recommended Duration", KU: "Dema Pêşniyarkirî", CKB: "ماوەی پێشنیارکراو" },
  dest_best_time: { TR: "En İyi Zaman", DE: "Beste Reisezeit", EN: "Best Time to Visit", KU: "Dema Herî Baş", CKB: "باشترین کات" },
  dest_era_caption_fallback: { TR: "Dönem", DE: "Epoche", EN: "Era", KU: "Serdem", CKB: "سەردەم" },

  // Bundles listing
  bundle_eyebrow: { TR: "— Paket Koleksiyonu", DE: "— Paketkollektion", EN: "— Package Collection", KU: "— Berhevoka Pakêtan", CKB: "— کۆکراوەی پاکێج" },
  // "All-inclusive" denmiyor: paketlerde tam pansiyon yok, ifade özellikle
  // Almanca okuyanlarda yanlış beklenti yaratıyordu.
  bundle_h1: { TR: "Kültür Rotalarımız", DE: "Unsere Kulturreisen", EN: "Our Cultural Routes", KU: "Rêyên Me yên Çandî", CKB: "ڕێگا کەلتوورییەکانمان" },
  bundle_view_route: { TR: "Rotayı gör →", DE: "Route ansehen →", EN: "View route →", KU: "Rê bibîne →", CKB: "ڕێگاکە ببینە ←" },
  bundle_lede: {
    TR: "Yerel operatörlerle revenue-share modeliyle hazırlanan, konaklama ve rehberlik dahil küratörlü paketler.",
    DE: "Kuratierte Pakete mit Unterkunft und Führung, entwickelt mit lokalen Partnern im Revenue-Share-Modell.",
    EN: "Curated packages including accommodation and guiding, developed with local partners on a revenue-share model.",
    KU: "Bi operatorên herêmî re, di modela parvekirina dahatê de amade kirî, pakêtên hilbijartî ku cîwar û rêberî tê de ne.",
    CKB: "پاکێجی هەڵبژێردراو کە جێگە و ڕابەری تێدایە، لەگەڵ هاوبەشە ناوچەییەکان بە شێوازی هاوبەشکردنی داهات ئامادەکراوە.",
  },
  bundle_guests_suffix: { TR: "kişi", DE: "Personen", EN: "people", KU: "kes", CKB: "کەس" },
  bundle_mailto_subject: { TR: "Soru", DE: "Frage", EN: "Question", KU: "Pirs", CKB: "پرسیار" },
  bundle_label_destination: { TR: "Destinasyon:", DE: "Destination:", EN: "Destination:", KU: "Cîh:", CKB: "شوێن:" },
  bundle_label_experience: { TR: "Deneyim:", DE: "Erlebnis:", EN: "Experience:", KU: "Ezmûn:", CKB: "ئەزموون:" },
  bundle_empty: { TR: "Bu kriterlere uygun paket bulunamadı.", DE: "Keine Pakete passen zu diesen Kriterien.", EN: "No packages match these criteria.", KU: "Li gorî van pîvanan tu pakêt nehat dîtin.", CKB: "هیچ پاکێجێک لەگەڵ ئەم پێوەرانە ناگونجێت." },
  bundle_show_all: { TR: "Tüm Paketleri Göster", DE: "Alle Pakete anzeigen", EN: "Show All Packages", KU: "Hemû Pakêtan Nîşan Bide", CKB: "هەموو پاکێجەکان نیشان بدە" },
  bundle_card_eyebrow: { TR: "Rota Paketi", DE: "Routenpaket", EN: "Route Package", KU: "Pakêta Rêyê", CKB: "پاکێجی ڕێگا" },
  bundle_night: { TR: "Gece", DE: "Nächte", EN: "Nights", KU: "Şev", CKB: "شەو" },
  // Almanca/İngilizce'de 1 gece tekil — sabit çoğulla "1 Nächte" gibi hatalı
  // çıktı oluşuyordu. TR/KU/CKB'de tekil ile çoğul aynı.
  bundle_night_one: { TR: "Gece", DE: "Nacht", EN: "Night", KU: "Şev", CKB: "شەو" },
  bundle_per_person: { TR: "kişi başı", DE: "pro Person", EN: "per person", KU: "ji bo her kesî", CKB: "بۆ هەر کەسێک" },

  // Packages listing (/paketler) — acentelerin yüklediği gerçek turlar
  pkg_eyebrow: { TR: "— Turlar", DE: "— Touren", EN: "— Tours", KU: "— Geran", CKB: "— گەشتەکان" },
  pkg_h1: { TR: "Acentelerimizin Turları", DE: "Touren unserer Partneragenturen", EN: "Tours by Our Partner Agencies", KU: "Gerên Ajansên Me yên Hevkar", CKB: "گەشتەکانی ئاژانسە هاوبەشەکانمان" },
  pkg_lede: {
    TR: "Yerel acentelerimizin doğrudan yayınladığı, hemen rezerve edebileceğiniz gerçek turlar.",
    DE: "Echte Touren, direkt von unseren lokalen Partneragenturen veröffentlicht — sofort buchbar.",
    EN: "Real tours published directly by our local partner agencies — ready to book now.",
    KU: "Gerên rastîn ên ku ji aliyê ajansên me yên herêmî ve rasterast hatine weşandin — amade ne ji bo rezervasyonê.",
    CKB: "گەشتی ڕاستەقینە کە ڕاستەوخۆ لەلایەن ئاژانسە ناوخۆییەکانمانەوە بڵاوکراونەتەوە — ئامادەن بۆ ڕیزێرڤکردن.",
  },
  pkg_label_destination: { TR: "Destinasyon:", DE: "Destination:", EN: "Destination:", KU: "Cîh:", CKB: "شوێن:" },
  pkg_label_category: { TR: "Deneyim:", DE: "Erlebnis:", EN: "Experience:", KU: "Ezmûn:", CKB: "ئەزموون:" },
  pkg_empty: { TR: "Bu kriterlere uygun tur bulunamadı.", DE: "Keine Touren passen zu diesen Kriterien.", EN: "No tours match these criteria.", KU: "Li gorî van pîvanan tu ger nehat dîtin.", CKB: "هیچ گەشتێک لەگەڵ ئەم پێوەرانە ناگونجێت." },
  pkg_show_all: { TR: "Tüm Turları Göster", DE: "Alle Touren anzeigen", EN: "Show All Tours", KU: "Hemû Geran Nîşan Bide", CKB: "هەموو گەشتەکان نیشان بدە" },
  pkg_card_eyebrow: { TR: "Acente Turu", DE: "Partnertour", EN: "Partner Tour", KU: "Gera Ajansê", CKB: "گەشتی ئاژانس" },
  meta_packages_title: { TR: "Turlar", DE: "Touren", EN: "Tours", KU: "Ger", CKB: "گەشتەکان" },

  // Bundle detail
  bundle_back: { TR: "← Tüm Paketler", DE: "← Alle Pakete", EN: "← All Packages", KU: "← Hemû Pakêt", CKB: "→ هەموو پاکێجەکان" },
  bundle_route_title: { TR: "Güzergah", DE: "Route", EN: "Route", KU: "Rê", CKB: "ڕێگا" },
  bundle_includes_title: { TR: "Pakete Dahil", DE: "Im Paket enthalten", EN: "Included in the Package", KU: "Di Pakêtê De Heye", CKB: "لە پاکێجەکەدا هەیە" },
  bundle_duration_label: { TR: "Süre", DE: "Dauer", EN: "Duration", KU: "Dem", CKB: "ماوە" },
  bundle_night_day: { TR: "gece", DE: "Nächte", EN: "nights", KU: "şev", CKB: "شەو" },
  bundle_night_day_one: { TR: "gece", DE: "Nacht", EN: "night", KU: "şev", CKB: "شەو" },
  bundle_day: { TR: "gün", DE: "Tage", EN: "days", KU: "roj", CKB: "ڕۆژ" },
  bundle_destination_label: { TR: "Destinasyon", DE: "Destination", EN: "Destination", KU: "Cîh", CKB: "شوێن" },
  bundle_point_suffix: { TR: "nokta", DE: "Stationen", EN: "stops", KU: "xal", CKB: "خاڵ" },
  bundle_book_now: { TR: "Şimdi Rezervasyon Yap", DE: "Jetzt buchen", EN: "Book Now", KU: "Niha Rezervasyon Bike", CKB: "ئێستا ڕیزێرڤ بکە" },
  bundle_question_cta: { TR: "Sorusu Olanlar İçin →", DE: "Fragen? →", EN: "Have Questions? →", KU: "Pirsa Te Heye? →", CKB: "← پرسیارت هەیە؟" },
  bundle_book_note: {
    TR: "Rezervasyon talebiniz anında sistemimize düşer, ekibimiz ödeme adımı için sizinle e-posta üzerinden iletişime geçer.",
    DE: "Ihre Buchungsanfrage geht sofort bei uns ein — unser Team meldet sich per E-Mail für den Zahlungsschritt.",
    EN: "Your booking request reaches us instantly — our team will get in touch by email for the payment step.",
    KU: "Daxwaza we ya rezervasyonê tavilê digihîje pergala me — tîma me ji bo gava dayîna pere bi e-peyamê bi we re têkilî datîne.",
    CKB: "داواکاری ڕیزێرڤەکەت یەکسەر دەگاتە سیستەمەکەمان — تیمەکەمان بۆ هەنگاوی پارەدان لە ڕێگەی ئیمەیلەوە پەیوەندیت پێوە دەکات.",
  },
  bundle_other_routes: { TR: "Diğer Rotalar", DE: "Weitere Routen", EN: "Other Routes", KU: "Rêyên Din", CKB: "ڕێگاکانی تر" },

  // Match Weekends
  mw_breadcrumb: { TR: "Match Weekends", DE: "Match Weekends", EN: "Match Weekends", KU: "Match Weekends", CKB: "Match Weekends" },
  mw_badge_experience: { TR: "Amedspor Experience", DE: "Amedspor Experience", EN: "Amedspor Experience", KU: "Amedspor Experience", CKB: "Amedspor Experience" },
  mw_hero_title: {
    TR: "Amed'in Yaşayan Tarihine ve Modern Kimliğine Bir Yolculuk",
    DE: "Eine Reise in Amed's lebendige Geschichte und moderne Identität",
    EN: "A Journey Into Amed's Living History and Modern Identity",
    KU: "Rêwîtiyek li Dîroka Zindî û Nasnameya Nûjen a Amedê",
    CKB: "گەشتێک بۆ مێژووی زیندوو و ناسنامەی هاوچەرخی ئامەد",
  },
  mw_hero_location: { TR: "Diyarbakır", DE: "Diyarbakır", EN: "Diyarbakır", KU: "Amed", CKB: "ئامەد" },
  mw_hero_tag: { TR: "Maç günü deneyimi", DE: "Spieltag-Erlebnis", EN: "Match day experience", KU: "Ezmûna roja maçê", CKB: "ئەزموونی ڕۆژی یاری" },
  mw_intro: {
    TR: "Bu bir maç bileti satmıyor. Sur'un beş bin yıllık taşları arasında yankılanan bir tezahüratı, tribünde omuz omuza duran bir şehri ve doksan dakikaya sığmayan bir kimliği sunuyoruz — Amedspor forması, buradaki en genç anıt.",
    DE: "Hier verkaufen wir kein Fußballticket. Wir bieten einen Gesang, der zwischen fünftausend Jahre alten Mauern von Sur widerhallt, eine Stadt, die Schulter an Schulter auf der Tribüne steht, und eine Identität, die in neunzig Minuten keinen Platz findet — das Amedspor-Trikot ist hier das jüngste Denkmal.",
    EN: "This isn't a football ticket. We offer a chant that echoes among the five-thousand-year-old stones of Sur, a city standing shoulder to shoulder in the stands, and an identity that ninety minutes can't hold — the Amedspor jersey is the youngest monument here.",
    KU: "Ev ne bîleta maçekê ye. Em dengek pêşkêş dikin ku di navbera kevirên Sûrê yên pênc hezar salî de vedigere, bajarekî ku li tribînê milûmil radiweste, û nasnameyek ku di neh deqeyan de nayê wesandin — fanîleya Amedspor li vir bîrdariya herî ciwan e.",
    CKB: "ئەمە بلیتی یاریگای فوتبۆڵ نییە. ئێمە دەنگێک پێشکەش دەکەین کە لەنێوان بەردەکانی پێنج هەزار ساڵەی سوور دەدرەوشێتەوە، شارێک کە شان بە شان لە تریبیونەکە ڕادەوەستێت، و ناسنامەیەک کە لە نەوەد خولەکدا ناگونجێت — کراسی ئامەدسپۆر لێرە گەنجترین ئادگارە.",
  },
  mw_service1_title: { TR: "Passolig Destek & Rehberlik", DE: "Passolig-Unterstützung & Beratung", EN: "Passolig Support & Guidance", KU: "Piştgirî û Rêberiya Passolig", CKB: "پشتگیری و ڕێنمایی پاسۆلیگ" },
  mw_service1_desc: {
    TR: "Avrupa'dan gelen taraftarlar için Passolig kaydı ve bürokratik sürecin baştan sona yönetimi — sahaya inmeden önce hiçbir engel kalmasın.",
    DE: "Passolig-Registrierung und vollständige Abwicklung der Formalitäten für Fans aus Europa — kein Hindernis mehr, bevor es ins Stadion geht.",
    EN: "Passolig registration and the full bureaucratic process handled end to end for fans traveling from Europe — no obstacle left before you reach the stands.",
    KU: "Ji bo alîgirên ji Ewropayê tomarkirina Passolig û meşandina hemû karên fermî — berî ku here staldiyûmê tu asteng nemîne.",
    CKB: "بۆ هەوادارانی هاتوو لە ئەوروپا، تۆمارکردنی پاسۆلیگ و ئەنجامدانی هەموو پرۆسەی فەرمی — پێش گەیشتن بۆ یاریگا هیچ کۆسپێک نەمێنێت.",
  },
  mw_service2_title: { TR: "Resmi Bilet Danışmanlığı", DE: "Offizielle Ticketberatung", EN: "Official Ticket Consulting", KU: "Şêwirmendiya Bîleta Fermî", CKB: "ڕاوێژکاری فەرمی بلیت" },
  mw_service2_desc: {
    TR: "Bilet temin sürecinde teknik asistanlık; doğru kategori, doğru maç, doğru zamanlama için resmi kanallar üzerinden yönlendirme.",
    DE: "Technische Unterstützung beim Ticketkauf über offizielle Kanäle — die richtige Kategorie, das richtige Spiel, das richtige Timing.",
    EN: "Technical assistance through the ticket process — guided through official channels for the right category, the right match, the right timing.",
    KU: "Di dema stendina bîletê de alîkariya teknîkî — bi kanalên fermî re rêberî bo kategoriya rast, maça rast û dema rast.",
    CKB: "یارمەتیدانی تەکنیکی لە پرۆسەی وەرگرتنی بلیتدا — بە ڕێگای فەرمییەوە ڕێنمایی بۆ پۆلی ڕاست، یاری ڕاست و کاتی ڕاست.",
  },
  mw_service3_title: { TR: "Maç Günü Concierge", DE: "Spieltag-Concierge", EN: "Match Day Concierge", KU: "Concierge ya Roja Maçê", CKB: "کۆنسیێرجی ڕۆژی یاری" },
  mw_service3_desc: {
    TR: "Tribün seçimi, stada ulaşım ve yerel taraftar kültürüyle tanışma — maç günü tek başına değil, bir yerelin yanında yaşanır.",
    DE: "Tribünenwahl, Anreise zum Stadion und Einblick in die lokale Fankultur — der Spieltag wird nicht allein erlebt, sondern an der Seite eines Einheimischen.",
    EN: "Choosing your stand, getting to the stadium, and meeting the local fan culture — match day is lived alongside a local, never alone.",
    KU: "Hilbijartina tribînê, gihîştina staldiyûmê û naskirina çanda alîgirên herêmî — roja maçê ne bi tenê, li gel kesekî herêmî tê jiyîn.",
    CKB: "هەڵبژاردنی تریبیون، گەیشتن بۆ یاریگا و ناسینی کەلتووری هەوادارانی ناوچەیی — ڕۆژی یاری بە تەنیا نابێت، بەڵکو لەگەڵ کەسێکی ناوچەیی دەژیترێت.",
  },
  mw_service4_title: { TR: "Kişiselleştirilmiş Seyahat Planı", DE: "Personalisierte Reiseroute", EN: "A Personalized Travel Plan", KU: "Plana Rêwîtiyê ya Taybet", CKB: "پلانی گەشتی تایبەتکراو" },
  mw_service4_desc: {
    TR: "Konaklama, gastronomi ve maç dışı şehir turları — takımınızın şehrine özel bir güzergah, sizin ritminize göre kurgulanır.",
    DE: "Unterkunft, Gastronomie und Stadttouren abseits des Spiels — eine Route ganz für die Stadt Ihres Teams, nach Ihrem Rhythmus gestaltet.",
    EN: "Accommodation, gastronomy, and city touring beyond the match — a route built for your team's own city, shaped to your rhythm.",
    KU: "Cîwar, xwarinên herêmî û gerên bajêr yên derveyî maçê — rêyek taybet ji bo bajarê tîmê te, li gorî rîtma te tê amadekirin.",
    CKB: "جێگە، خواردنی ناوچەیی و گەڕانی شار لە دەرەوەی یاری — ڕێگایەکی تایبەت بۆ شاری تیمەکەت، بەپێی ڕیتمی خۆت ئامادە دەکرێت.",
  },
  mw_cta_design: { TR: "Deneyimi Tasarla", DE: "Erlebnis gestalten", EN: "Design the Experience", KU: "Ezmûnê Xwe Amade Bike", CKB: "ئەزموونەکەت دیزاین بکە" },
  mw_band_eyebrow: { TR: "— Kişisel Güzergah Tasarımı", DE: "— Persönliche Routenplanung", EN: "— Personal Route Design", KU: "— Amadekirina Rêya Taybet", CKB: "— دیزاینی ڕێگای تایبەت" },
  mw_band_title: { TR: "Maç Haftası, Şehrin Tamamı Olsun", DE: "Die Spielwoche als Tor zur ganzen Stadt", EN: "Let Match Week Become the Whole City", KU: "Bila Hefteya Maçê Bibe Tevahiya Bajêr", CKB: "با هەفتەی یاری ببێتە هەموو شارەکە" },
  mw_plan_week: { TR: "Maç Haftanı Planla", DE: "Deine Spielwoche planen", EN: "Plan Your Match Week", KU: "Hefteya Maçê Plan Bike", CKB: "هەفتەی یاریت پلان بکە" },
  mw_view_routes: { TR: "Rotalara Göz At", DE: "Routen ansehen", EN: "View Routes", KU: "Rêyan Bibîne", CKB: "ڕێگاکان ببینە" },
  mw_included_title: { TR: "Güzergaha Dahil Olabilecekler", DE: "Mögliche Bestandteile der Route", EN: "What Your Route Can Include", KU: "Ya Ku Dikare Di Rêyê De Be", CKB: "ئەوەی دەکرێت لە ڕێگاکەتدا بێت" },
  mw_included_1: { TR: "Passolig kaydı ve bilet süreci takibi", DE: "Passolig-Registrierung und Ticketverfolgung", EN: "Passolig registration and ticket process tracking", KU: "Tomarkirina Passolig û şopandina pêvajoya bîletê", CKB: "تۆمارکردنی پاسۆلیگ و شوێنکەوتنی پرۆسەی بلیت" },
  mw_included_2: { TR: "Tribün seçimi ve stada ulaşım planı", DE: "Tribünenwahl und Anreiseplan zum Stadion", EN: "Stand selection and stadium transfer plan", KU: "Hilbijartina tribînê û plana gihîştina staldiyûmê", CKB: "هەڵبژاردنی تریبیون و پلانی گەیشتن بۆ یاریگا" },
  mw_included_3: { TR: "Sur içi konaklama önerileri", DE: "Unterkunftsempfehlungen in Sur", EN: "Accommodation recommendations within Sur", KU: "Pêşniyarên cîwar li Sûrê", CKB: "پێشنیاری جێگە لە ناو سوور" },
  mw_included_4: { TR: "Hevsel Bahçeleri ve Dicle kıyısı turu", DE: "Tour durch die Hevsel-Gärten und am Tigrisufer", EN: "Tour of the Hevsel Gardens and the Tigris riverside", KU: "Gera Baxçeyên Hevselê û kêleka Dîcleyê", CKB: "گەڕان بە باخچەکانی هەڤسێل و کەناری دیجلە" },
  mw_included_5: { TR: "Yerel gastronomi durakları", DE: "Lokale gastronomische Stationen", EN: "Local gastronomy stops", KU: "Xalên xwarinên herêmî", CKB: "وەستگەکانی خواردنی ناوچەیی" },
  mw_included_6: { TR: "Maç dışı gün için serbest zaman kurgusu", DE: "Freizeitgestaltung für spielfreie Tage", EN: "Free time planning for non-match days", KU: "Plana dema vala ji bo rojên bêyî maçê", CKB: "پلانی کاتی ئازاد بۆ ڕۆژانی بێ یاری" },

  // Reservation form
  rez_eyebrow: { TR: "Rezervasyon", DE: "Buchung", EN: "Reservation", KU: "Rezervasyon", CKB: "ڕیزێرڤ" },
  // Rezervasyon sayfasındaki acente kartı — VAM'ın yerel-ortaklık sütununu
  // müşteriye görünür kılar (bkz. schema.ts'teki company_story kolon notu).
  rez_partner_title: { TR: "Bu Turu Kim Düzenliyor", DE: "Wer diese Tour veranstaltet", EN: "Who Runs This Tour", KU: "Kî Vê Gerê Organîze Dike", CKB: "کێ ئەم گەشتە ڕێکدەخات" },
  rez_partner_since: { TR: "yılından beri", DE: "seit", EN: "since", KU: "ji sala", CKB: "لە ساڵی" },
  rez_partner_local: { TR: "Yerel VAM ortağı", DE: "Lokaler VAM-Partner", EN: "Local VAM partner", KU: "Hevkarê herêmî yê VAM", CKB: "هاوبەشی خۆجێیی VAM" },
  rez_night: { TR: "gece", DE: "Nächte", EN: "nights", KU: "şev", CKB: "شەو" },
  rez_night_one: { TR: "gece", DE: "Nacht", EN: "night", KU: "şev", CKB: "شەو" },
  rez_name: { TR: "Ad Soyad", DE: "Vor- und Nachname", EN: "Full Name", KU: "Nav û Paşnav", CKB: "ناو و ناوی باوک" },
  rez_email: { TR: "E-posta", DE: "E-Mail", EN: "Email", KU: "E-peyam", CKB: "ئیمەیل" },
  rez_phone: { TR: "Telefon", DE: "Telefon", EN: "Phone", KU: "Telefon", CKB: "تەلەفۆن" },
  rez_travel_date: { TR: "Seyahat Tarihi", DE: "Reisedatum", EN: "Travel Date", KU: "Roja Rêwîtiyê", CKB: "بەرواری گەشت" },
  rez_guests: { TR: "Kişi Sayısı", DE: "Anzahl der Personen", EN: "Number of People", KU: "Hejmara Kesan", CKB: "ژمارەی کەس" },
  rez_notes: { TR: "Notunuz (opsiyonel)", DE: "Ihre Anmerkung (optional)", EN: "Your Note (optional)", KU: "Nota Te (vebijark)", CKB: "تێبینیت (ئارەزوومەندانە)" },
  rez_total: { TR: "Toplam Tutar", DE: "Gesamtbetrag", EN: "Total Amount", KU: "Bihayê Giştî", CKB: "کۆی گشتی" },
  rez_no_payment: {
    TR: "Bu adımda ödeme alınmamaktadır. Talebiniz kaydedildikten sonra ödeme bağlantısı e-posta adresinize gönderilecektir.",
    DE: "In diesem Schritt erfolgt keine Zahlung. Nachdem Ihre Anfrage gespeichert wurde, erhalten Sie den Zahlungslink per E-Mail.",
    EN: "No payment is taken at this step. Once your request is saved, a payment link will be sent to your email address.",
    KU: "Di vê gavê de tu pere nayê standin. Piştî ku daxwaza we hat tomarkirin, girêdanka dayîna pere dê bi e-peyamê ji we re bê şandin.",
    CKB: "لەم هەنگاوەدا هیچ پارەیەک وەرناگیرێت. دوای تۆمارکردنی داواکاریت، بەستەری پارەدان دەنێردرێتە ئیمەیلەکەت.",
  },
  rez_submit: { TR: "Rezervasyon Talebi Gönder", DE: "Buchungsanfrage senden", EN: "Send Reservation Request", KU: "Daxwaza Rezervasyonê Bişîne", CKB: "داواکاری ڕیزێرڤ بنێرە" },
  rez_submitting: { TR: "Gönderiliyor...", DE: "Wird gesendet...", EN: "Sending...", KU: "Tê şandin...", CKB: "دەنێردرێت..." },
  rez_error_generic: { TR: "Bir hata oluştu.", DE: "Es ist ein Fehler aufgetreten.", EN: "Something went wrong.", KU: "Çewtiyek çêbû.", CKB: "هەڵەیەک ڕوویدا." },

  // /api/reservations POST — ziyaretçiye görünen sunucu hata mesajları (bkz. src/app/api/reservations/route.ts)
  res_err_ratelimit: {
    TR: "Çok fazla rezervasyon denemesi yapıldı. Lütfen {minutes} dakika sonra tekrar deneyin.",
    DE: "Zu viele Buchungsversuche. Bitte versuchen Sie es in {minutes} Minuten erneut.",
    EN: "Too many reservation attempts. Please try again in {minutes} minutes.",
    KU: "Gelek hewldanên rezervasyonê hatin kirin. Ji kerema xwe piştî {minutes} deqeyan dîsa biceribînin.",
    CKB: "زۆر هەوڵی ڕیزێرڤکردن دراوە. تکایە دوای {minutes} خولەک دووبارە هەوڵبدەرەوە.",
  },
  res_err_invalid_body: { TR: "Geçersiz istek gövdesi.", DE: "Ungültiger Anfrageinhalt.", EN: "Invalid request body.", KU: "Naveroka daxwazê ne derbasdar e.", CKB: "ناوەڕۆکی داواکاری نادروستە." },
  res_err_pkg_or_bundle: {
    TR: "Bir paket ya da bir rota (bundle) belirtilmeli, ikisi birden değil.",
    DE: "Es muss entweder ein Paket oder eine Route angegeben werden, nicht beides.",
    EN: "Either a package or a bundle must be specified, not both.",
    KU: "Divê an pakêtek an rotayek (bundle) were diyarkirin, ne herduyan.",
    CKB: "دەبێت یان پاکێجێک یان ڕووتێک دیاری بکرێت، نەک هەردووکیان.",
  },
  res_err_name_email_required: { TR: "Ad ve e-posta gerekli.", DE: "Name und E-Mail sind erforderlich.", EN: "Name and email are required.", KU: "Nav û e-peyam pêwîst in.", CKB: "ناو و ئیمەیل پێویستن." },
  res_err_invalid_email: { TR: "Geçerli bir e-posta adresi girin.", DE: "Bitte geben Sie eine gültige E-Mail-Adresse ein.", EN: "Please enter a valid email address.", KU: "Ji kerema xwe e-peyameke derbasdar binivîsin.", CKB: "تکایە ئیمەیلێکی دروست بنووسە." },
  res_err_guest_count: { TR: "Kişi sayısı geçersiz.", DE: "Ungültige Personenzahl.", EN: "Invalid guest count.", KU: "Hejmara mêvanan ne derbasdar e.", CKB: "ژمارەی میوان نادروستە." },
  res_err_field_too_long: { TR: "Girilen bilgilerden biri çok uzun.", DE: "Eine der eingegebenen Angaben ist zu lang.", EN: "One of the entered fields is too long.", KU: "Yek ji zanyariyên hatine nivîsandin pir dirêj e.", CKB: "یەکێک لە زانیاریە داخڵکراوەکان زۆر درێژە." },
  res_err_invalid_date: { TR: "Geçersiz seyahat tarihi.", DE: "Ungültiges Reisedatum.", EN: "Invalid travel date.", KU: "Dîroka rêwîtiyê ne derbasdar e.", CKB: "بەرواری گەشت نادروستە." },
  res_err_past_date: { TR: "Seyahat tarihi geçmişte olamaz.", DE: "Das Reisedatum darf nicht in der Vergangenheit liegen.", EN: "Travel date cannot be in the past.", KU: "Dîroka rêwîtiyê nikare di paşerojê de be.", CKB: "بەرواری گەشت ناتوانێت لە ڕابردوودا بێت." },
  res_err_package_not_found: { TR: "Paket bulunamadı.", DE: "Paket nicht gefunden.", EN: "Package not found.", KU: "Pakêt nehat dîtin.", CKB: "پاکێج نەدۆزرایەوە." },
  res_err_package_inactive: { TR: "Bu paket şu anda rezervasyona açık değil.", DE: "Dieses Paket ist derzeit nicht für Buchungen verfügbar.", EN: "This package is not currently open for reservations.", KU: "Ev pakêt niha ji bo rezervasyonê vekirî nine.", CKB: "ئەم پاکێجە ئێستا بۆ ڕیزێرڤکردن کراوە نییە." },
  res_err_package_full: { TR: "Bu paket için yeterli kontenjan kalmadı.", DE: "Für dieses Paket ist keine ausreichende Kapazität mehr verfügbar.", EN: "There is not enough remaining capacity for this package.", KU: "Ji bo vê pakêtê kapasîteya têrê nemaye.", CKB: "بۆ ئەم پاکێجە توانای پێویست نەماوە." },
  res_err_bundle_not_found: { TR: "Rota (bundle) bulunamadı.", DE: "Route nicht gefunden.", EN: "Bundle not found.", KU: "Rota (bundle) nehat dîtin.", CKB: "ڕووتەکە نەدۆزرایەوە." },
  res_err_bundle_inactive: { TR: "Bu rota şu anda rezervasyona açık değil.", DE: "Diese Route ist derzeit nicht für Buchungen verfügbar.", EN: "This bundle is not currently open for reservations.", KU: "Ev rota niha ji bo rezervasyonê vekirî nine.", CKB: "ئەم ڕووتە ئێستا بۆ ڕیزێرڤکردن کراوە نییە." },
  rez_success_title: { TR: "Talebiniz alındı", DE: "Ihre Anfrage ist eingegangen", EN: "Your request has been received", KU: "Daxwaza we hat wergirtin", CKB: "داواکاریت وەرگیرا" },
  rez_success_body_1: {
    TR: "paketi için rezervasyon talebiniz kaydedildi.",
    DE: "— Ihre Buchungsanfrage für dieses Paket wurde gespeichert.",
    EN: "— your reservation request for this package has been saved.",
    KU: "— daxwaza we ya rezervasyonê ji bo vê pakêtê hat tomarkirin.",
    CKB: "— داواکاری ڕیزێرڤی تۆ بۆ ئەم پاکێجە تۆمار کرا.",
  },
  rez_success_body_2: {
    TR: "Ödeme adımı için ekibimiz sizinle e-posta üzerinden iletişime geçecek.",
    DE: "Für den Zahlungsschritt wird sich unser Team per E-Mail bei Ihnen melden.",
    EN: "Our team will contact you by email for the payment step.",
    KU: "Ji bo gava dayîna pere, tîma me dê bi e-peyamê bi we re têkilî daynin.",
    CKB: "تیمەکەمان بۆ هەنگاوی پارەدان لە ڕێگەی ئیمەیلەوە پەیوەندیت پێوە دەکات.",
  },
  rez_back_home: { TR: "Ana Sayfaya Dön", DE: "Zur Startseite", EN: "Back to Home", KU: "Vegere Serûpelê", CKB: "گەڕانەوە بۆ سەرەکی" },
  legal_last_updated: { TR: "Son güncelleme", DE: "Letzte Aktualisierung", EN: "Last updated", KU: "Rojanekirina dawî", CKB: "دوایین نوێکردنەوە" },

  // 404 page
  nf_eyebrow: { TR: "404 — Sayfa Bulunamadı", DE: "404 — Seite nicht gefunden", EN: "404 — Page Not Found", KU: "404 — Rûpel Nehat Dîtin", CKB: "404 — پەڕە نەدۆزرایەوە" },
  nf_title: {
    TR: "Aradığınız sayfa bu coğrafyada yok",
    DE: "Diese Seite gibt es in dieser Landschaft nicht",
    EN: "The page you're looking for doesn't exist in this landscape",
    KU: "Rûpela ku hûn lê digerin li vê axê tune ye",
    CKB: "ئەو پەڕەیەی بەدوایدا دەگەڕێیت لەم خاکەدا نییە",
  },
  nf_body: {
    TR: "Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Aşağıdaki duraklardan yolculuğunuza devam edebilirsiniz.",
    DE: "Der Link wurde möglicherweise geändert oder die Seite entfernt. Über die folgenden Stationen können Sie Ihre Reise fortsetzen.",
    EN: "The link may have changed or the page may have been removed. You can continue your journey from the stops below.",
    KU: "Dibe ku girêdan hatibe guhertin an rûpel hatibe rakirin. Hûn dikarin bi xalên jêrîn rêwîtiya xwe berdewam bikin.",
    CKB: "بەستەرەکە لەوانەیە گۆڕابێت یان پەڕەکە لابراوبێت. دەتوانیت لە خاڵە خوارەوەکانەوە گەشتەکەت بەردەوام بکەیت.",
  },
  nf_home: { TR: "Ana Sayfa", DE: "Startseite", EN: "Home", KU: "Serûpel", CKB: "سەرەکی" },
  nf_destinations: { TR: "Destinasyonlar", DE: "Destinationen", EN: "Destinations", KU: "Cihên Gerê", CKB: "شوێنەکان" },
  nf_bundles: { TR: "Paketler", DE: "Pakete", EN: "Packages", KU: "Pakêt", CKB: "پاکێجەکان" },

  // Beklenmeyen hata sayfası (error.tsx / global-error.tsx)
  err_eyebrow: { TR: "Beklenmeyen Hata", DE: "Unerwarteter Fehler", EN: "Unexpected Error", KU: "Xeletiyek Neçaverêkirî", CKB: "هەڵەیەکی چاوەڕواننەکراو" },
  err_title: {
    TR: "Bir şeyler ters gitti",
    DE: "Etwas ist schiefgelaufen",
    EN: "Something went wrong",
    KU: "Tiştek çewt çû",
    CKB: "شتێک هەڵە بوو",
  },
  err_body: {
    TR: "Beklenmedik bir sorun oluştu, ekibimiz bilgilendirildi. Lütfen tekrar deneyin ya da ana sayfaya dönün.",
    DE: "Ein unerwartetes Problem ist aufgetreten, unser Team wurde informiert. Bitte versuchen Sie es erneut oder kehren Sie zur Startseite zurück.",
    EN: "An unexpected problem occurred and our team has been notified. Please try again or return to the homepage.",
    KU: "Pirsgirêkek neçaverêkirî çêbû, tîma me hate agahdarkirin. Ji kerema xwe dîsa biceribînin an vegerin serûpelê.",
    CKB: "کێشەیەکی چاوەڕواننەکراو ڕوویدا، تیمەکەمان ئاگادار کراوەتەوە. تکایە دووبارە هەوڵبدەرەوە یان بگەڕێوە بۆ سەرەکی.",
  },
  err_retry: { TR: "Tekrar Dene", DE: "Erneut versuchen", EN: "Try Again", KU: "Dîsa Biceribîne", CKB: "دووبارە هەوڵبدەرەوە" },
  err_home: { TR: "Ana Sayfaya Dön", DE: "Zur Startseite", EN: "Back to Home", KU: "Vegere Serûpelê", CKB: "گەڕانەوە بۆ سەرەکی" },

  // Match Weekends — dinamik içerik
  mw_fixtures_title: { TR: "Maç Fikstürü", DE: "Spielplan", EN: "Match Fixtures", KU: "Bernameya Maçan", CKB: "خشتەی یاریەکان" },
  mw_fixtures_sub: {
    TR: "Yaklaşan maç haftaları — güzergahınızı bu tarihlere göre kuruyoruz.",
    DE: "Kommende Spielwochen — wir bauen Ihre Route um diese Termine.",
    EN: "Upcoming match weeks — we build your route around these dates.",
    KU: "Hefteyên maçan ên tên — em rêya we li gorî van dîrokan amade dikin.",
    CKB: "هەفتەی یاری داهاتوو — ڕێگاکەت لەسەر بنەمای ئەم بەروارانە ئامادە دەکەین.",
  },
  mw_news_title: { TR: "Haberler & Kutlamalar", DE: "News & Feiern", EN: "News & Celebrations", KU: "Nûçe & Pîrozbahî", CKB: "هەواڵ و ئاهەنگ" },
  mw_venue_home: { TR: "İç saha", DE: "Heimspiel", EN: "Home", KU: "Malê", CKB: "ماڵەوە" },
  mw_venue_away: { TR: "Deplasman", DE: "Auswärts", EN: "Away", KU: "Derve", CKB: "دەرەوە" },
  mw_mailto_subject_experience: { TR: "Deneyim Talebi", DE: "Erlebnisanfrage", EN: "Experience Request", KU: "Daxwaza Ezmûnê", CKB: "داواکاری ئەزموون" },
  mw_mailto_subject_itinerary: { TR: "Kişisel Güzergah Talebi", DE: "Anfrage für individuelle Route", EN: "Personal Itinerary Request", KU: "Daxwaza Rêwîtiya Kesane", CKB: "داواکاری ڕێڕەوی کەسی" },

  // Site-wide meta
  meta_site_desc: {
    TR: "Doğu Anadolu ve Mezopotamya'nın kadim toprakları için kültürel turizm platformu — küratörlü destinasyonlar, bündel paketler ve maç haftası deneyimleri.",
    DE: "Kulturtourismus-Plattform für die uralten Landschaften Ostanatoliens und Mesopotamiens — kuratierte Destinationen, Bündel-Pakete und Match-Wochenenden.",
    EN: "A cultural tourism platform for the ancient lands of Eastern Anatolia and Mesopotamia — curated destinations, bundled packages, and match weekend experiences.",
    KU: "Ji bo axên kevnar ên Anatolya Rojhilat û Mezopotamyayê platforma geriyana çandî — cihên hilbijartî, pakêtên girêdayî û ezmûnên hefteya maçan.",
    CKB: "پلاتفۆرمی گەشتیاری کەلتووری بۆ خاکە کۆنەکانی ئەناتۆلیای ڕۆژهەڵات و مێزۆپۆتامیا — شوێنی هەڵبژێردراو، پاکێجی کۆکراوە و ئەزموونی هەفتەی یاری.",
  },
  meta_dest_title: { TR: "Destinasyonlar", DE: "Destinationen", EN: "Destinations", KU: "Cihên Gerê", CKB: "شوێنەکان" },
  meta_bundles_title: { TR: "Bündel Paketler", DE: "Bündel-Pakete", EN: "Bundle Packages", KU: "Pakêt", CKB: "پاکێجی کۆکراوە" },
  meta_mw_title: {
    TR: "Match Weekends — Bölge Takımlarıyla Kültürel Bir Yolculuk",
    DE: "Match Weekends — Eine kulturelle Reise mit den Teams der Region",
    EN: "Match Weekends — A Cultural Journey with the Region's Teams",
    KU: "Match Weekends — Rêwîtiyek Çandî bi Tîmên Herêmê re",
    CKB: "Match Weekends — گەشتێکی کەلتووری لەگەڵ تیمەکانی ناوچە",
  },
  meta_mw_desc: {
    TR: "Amedspor, Vanspor FK, Batman Petrol Spor, Mardin 1969 Spor ve Iğdır FK maç haftaları — Passolig danışmanlığından kişiselleştirilmiş şehir güzergahına, küratörlü bir deneyim.",
    DE: "Spielwochen von Amedspor, Vanspor FK, Batman Petrol Spor, Mardin 1969 Spor und Iğdır FK — von der Passolig-Beratung bis zur persönlichen Stadtroute, ein kuratiertes Erlebnis.",
    EN: "Match weeks with Amedspor, Vanspor FK, Batman Petrol Spor, Mardin 1969 Spor, and Iğdır FK — a curated experience from Passolig consulting to a personalized city route.",
    KU: "Hefteyên maçan ên Amedspor, Vanspor FK, Batman Petrol Spor, Mardin 1969 Spor û Îgdir FK — ji şêwirmendiya Passolig heta rêya bajêr a taybet, ezmûnek hilbijartî.",
    CKB: "هەفتەی یاری ئامەدسپۆر، ڤانسپۆر ئێف کە، بەتمان پترۆل سپۆر، مێردین ١٩٦٩ سپۆر و ئاگری ئێف کە — لە ڕاوێژکاری پاسۆلیگەوە بۆ ڕێگای شاری تایبەتکراو، ئەزموونێکی هەڵبژێردراو.",
  },
} satisfies Record<string, Entry>;

export type DictKey = keyof typeof DICT;

export function t(key: DictKey, lang: Lang): string {
  const entry = DICT[key] as Entry | undefined;
  return (entry && entry[lang]) || entry?.TR || key;
}

/** For values that aren't proper nouns (e.g. filter chip labels like "Tümü"),
 *  translate if we have an entry, otherwise show the original label untouched. */
export function chip(label: string, lang: Lang): string {
  const key = `filter_${label}` as DictKey;
  return DICT[key] ? t(key, lang) : label;
}
