// ============================================================================
// Saytdagi BARCHA o'zbekcha matnlar shu faylda.
// So'zlarni o'zgartirmoqchi bo'lsangiz, faqat shu faylni tahrirlang.
// Kodning boshqa qismiga tegish shart emas.
// ============================================================================

export const uz = {
  siteTitle: "Dashboard Musobaqasi",
  tagline: "Shaxmat ma'lumotlari asosida dashboard musobaqasi",
  dates: "14–27-dekabr, 2026",

  nav: {
    home: "Bosh sahifa",
    data: "Ma'lumotlar",
    works: "Ishlar",
    upload: "Yuklash",
    vote: "Ovoz berish",
    results: "Natijalar",
    feedback: "Menga bildirilgan fikrlar",
    login: "Kirish",
    logout: "Chiqish",
  },

  home: {
    welcomeBack: "Xush kelibsiz",
    notLoggedIn: "Siz tizimga kirmagansiz.",
    loginHint:
      "Sinf guruhlaridan birining a'zosi bo'lsangiz, quyidagi tugma orqali kiring. Kirmasdan ham saytni ko'rishingiz mumkin.",
    eligible: "Siz dashboard yuklashingiz va ovoz berishingiz mumkin.",
    notEligible:
      "Hisobingiz topildi, lekin siz hozircha hech qanday tasdiqlangan sinf guruhida emassiz. Agar bu xato bo'lsa, o'qituvchingizga murojaat qiling.",
  },

  login: {
    title: "Telegram orqali kirish",
    preparing: "Tayyorlanmoqda...",
    step1: "1-qadam: quyidagi tugmani bosing. Telegram ilovasi ochiladi.",
    step2: "2-qadam: bot yuborgan xabardagi \"Ha, tasdiqlayman\" tugmasini bosing.",
    openTelegram: "Telegramda ochish",
    waiting: "Tasdiqlashingizni kutyapmiz...",
    cancelled: "Kirish bekor qilindi.",
    expired: "Kirish havolasi eskirdi. Qaytadan urinib ko'ring.",
    retry: "Qaytadan urinish",
  },

  bot: {
    askConfirm: "Saytga kirishni tasdiqlaysizmi?",
    confirmYes: "Ha, tasdiqlayman",
    confirmNo: "Bekor qilish",
    confirmed: "Tasdiqlandi. Endi brauzeringizga qayting.",
    cancelled: "Kirish bekor qilindi.",
    toastConfirmed: "Tasdiqlandi!",
    toastCancelled: "Bekor qilindi.",
    toastExpired: "Bu havola endi amal qilmaydi.",
    linkExpired: "Bu kirish havolasi eskirgan. Saytga qaytib, qaytadan urinib ko'ring.",
    noToken: "Saytdagi \"Telegram orqali kirish\" tugmasi orqali kiring.",
  },

  upload: {
    title: "Dashboard yuklash",
    competition: "Dashboard qaysi dasturda yasalgan?",
    competitionHint: "Musobaqa bitta: barcha ishlar dasturidan qat'i nazar birga baholanadi.",
    excel: "Excel",
    powerbi: "Power BI",
    other: "Boshqa dastur",
    dashTitle: "Ishingiz nomi",
    dashTitleHint: "Bu nom ovoz beruvchilarga ko'rinadi. Ismingizni yozmang.",
    description: "Qisqacha izoh (ixtiyoriy)",
    file: "Dashboard fayli",
    fileHintExcel: "Ruxsat etilgan: .xlsx, .xlsm, .xls -- eng ko'pi 50 MB",
    fileHintPowerbi: "Ruxsat etilgan: .pbix -- eng ko'pi 50 MB",
    fileHintOther:
      "Loyiha fayli yoki uning PDF eksporti. Ruxsat etilgan: .pdf, .zip, .twbx, .pptx, .xlsx, .xlsm, .pbix -- eng ko'pi 50 MB",
    link: "Onlayn havola (ixtiyoriy)",
    linkHint:
      "Tableau Public, Looker Studio, Google Sheets va hokazo. Havola hamma uchun ochiq bo'lishi va https:// bilan boshlanishi kerak.",
    linkPlaceholder: "https://...",
    linkInvalid: "Havola noto'g'ri. U https:// bilan boshlanishi kerak.",
    images: "Rasmlar (1 tadan 4 tagacha)",
    imagesHint: "Bittasini asosiy rasm sifatida belgilang. Asosiy rasm ro'yxatlarda ko'rinadi.",
    addImage: "Rasm qo'shish",
    addLink: "Havola qo'shish",
    removeImage: "O'chirish",
    mainImage: "Asosiy rasm",
    imageUrlPlaceholder: "Rasm yoki GIF havolasi",
    submit: "Yuborish",
    submitting: "Yuborilmoqda...",
    uploadingFile: "Dashboard fayli yuklanmoqda...",
    uploadingImages: "Rasmlar yuklanmoqda...",
    saving: "Saqlanmoqda...",
    success: "Ishingiz muvaffaqiyatli yuborildi!",
    successHint: "Ovoz berish bosqichi boshlanganda ishingiz ro'yxatda paydo bo'ladi.",
  },

  uploadError: {
    notLoggedIn: "Avval Telegram orqali kiring.",
    notEligible: "Siz dashboard yuklay olmaysiz.",
    notUploadPhase: "Hozir yuklash bosqichi emas.",
    alreadySubmitted: "Siz allaqachon ish yuborgansiz. Har bir ishtirokchi faqat bitta ish yuborishi mumkin.",
    noFile: "Dashboard faylini tanlang.",
    badExtension: "Fayl turi mos emas.",
    fileTooBig: "Fayl juda katta (eng ko'pi 50 MB).",
    imageTooBig: "Rasm juda katta (eng ko'pi 5 MB).",
    noTitle: "Ishingiz nomini yozing.",
    noImages: "Kamida bitta rasm qo'shing.",
    tooManyImages: "Eng ko'pi 4 ta rasm.",
    noMain: "Bitta asosiy rasmni belgilang.",
    generic: "Xatolik yuz berdi. Qaytadan urinib ko'ring.",
  },

  phase: {
    before: "Yuklash bosqichi hali boshlanmagan.",
    uploadOpen: "Yuklash bosqichi ochiq.",
    votingOpen: "Ovoz berish bosqichi ochiq. Yuklash yopilgan.",
    after: "Musobaqa yakunlandi. G'oliblar e'lon qilindi!",
    testingBanner: "SINOV REJIMI: bosqich qo'lda o'rnatilgan.",
  },

  phaseShort: {
    before: "Tez orada",
    upload: "Yuklash ochiq",
    voting: "Ovoz berish",
    after: "Yakunlandi",
    testing: "SINOV",
  },

  works: {
    title: "Yuborilgan ishlar",
    subtitle: "Barcha ishlarni ko'rish uchun hisob kerak emas.",
    empty: "Hozircha ish yo'q.",
    count: "ta ish",
    open: "Batafsil",
    download: "Faylni yuklab olish",
    votingSoon: "Ovoz berish 28-dekabrda boshlanadi.",
    archived: "Bu ish yakunlangan musobaqadan:",
    anonymousNote: "Mualliflar ismlari ovoz berish yakunlanguncha yashirin.",
  },

  work: {
    notFound: "Bunday ish topilmadi.",
    back: "Barcha ishlar",
    description: "Izoh",
    screenshots: "Rasmlar",
  },

  vote: {
    title: "Ovoz berish",
    subtitle: "Har bir ishni uchta mezon bo'yicha 1 dan 5 gacha baholang.",
    design: "Dizayn",
    diagrams: "Diagrammalardan foydalanish",
    problem: "Muammoni yechish",
    suggestion: "Taklifingiz",
    suggestionHint: "Kamida 20 ta belgi. Bu maydon majburiy.",
    suggestionCount: "belgi",
    submit: "Ovoz berish",
    submitting: "Yuborilmoqda...",
    voted: "Ovoz berildi",
    notVoted: "Ovoz berilmagan",
    ownWork: "Bu sizning ishingiz",
    thanks: "Ovozingiz qabul qilindi. Rahmat!",
    yourScore: "Sizning bahoyingiz",
    remaining: "ta ish qoldi",
    allDone: "Barcha ishlarga ovoz berdingiz. Rahmat!",
    listNote: "Ishlar sizga tasodifiy tartibda ko'rsatilyapti.",
    loginFirst: "Ovoz berish uchun Telegram orqali kiring.",
    notVotingPhase: "Hozir ovoz berish bosqichi emas.",
  },

  voteError: {
    tooShort: "Taklif kamida 20 ta belgidan iborat bo'lishi kerak.",
    alreadyVoted: "Siz bu ishga allaqachon ovoz bergansiz.",
    ownWork: "O'z ishingizga ovoz bera olmaysiz.",
    notVotingPhase: "Hozir ovoz berish bosqichi emas.",
    badScores: "Har bir mezonni 1 dan 5 gacha baholang.",
    generic: "Xatolik yuz berdi. Qaytadan urinib ko'ring.",
  },

  results: {
    title: "Natijalar",
    subtitle: "Ballar ovoz berish davomida yangilanib boradi.",
    rank: "O'rin",
    work: "Ish",
    score: "Ball",
    votes: "Ovozlar",
    noVotes: "Ovoz yo'q",
    empty: "Hozircha natija yo'q.",
    countNote: "Ovozlar soni ballning yonida ko'rsatilgan.",
    oneBoard: "Barcha ishlar bitta reytingda: Excel, Power BI va boshqa dasturlar birga.",
    prizeZone: "Sovrinli o'rin",
  },

  platform: {
    livePreview: "Jonli ko'rish",
    liveNote: "Bu hisobot Power BI xizmatidan olingan. Uni shu yerda ochib ko'rishingiz mumkin.",
    openInNewTab: "Yangi oynada ochish",
    noScreenshot: "Power BI hisoboti",
    other: "Boshqa",
    onlineVersion: "Onlayn versiya",
    onlineNote: "Muallif bu ishning onlayn versiyasiga havola qoldirgan. U yangi oynada ochiladi.",
    openOnline: "Onlayn ko'rish",
  },

  embed: {
    label: "Power BI embed kodi",
    hint: "Power BI xizmatida hisobotni oching: File -> Embed report -> Publish to web (public). Ko'chirilgan kodni shu yerga joylashtiring.",
    placeholder: "<iframe title=... src=\"https://app.powerbi.com/view?r=...\"></iframe>",
    accepted: "Embed havolasi qabul qilindi.",
    invalid: "Bu Power BI havolasiga o'xshamaydi. Faqat powerbi.com havolalari qabul qilinadi.",
    required: "Power BI uchun embed kodi majburiy.",
    imagesOptional: "Power BI uchun rasm ixtiyoriy -- embed asosiy ko'rinish bo'ladi.",
  },

  winner: {
    title: "G'oliblar",
    subtitle: "Musobaqa yakunlandi. Ovoz berish natijalari bo'yicha sovrinli o'rinlar:",
    badge: "G'OLIB",
    place: "-o'rin",
    prize: "Sovrin",
    score: "O'rtacha ball",
    votes: "ta ovoz asosida",
    viewWork: "Ishni ko'rish",
    none: "G'olib aniqlanmadi -- hech kimga ovoz berilmagan.",
    congrats: "Tabriklaymiz!",
    allResults: "Barcha natijalar",
  },

  feedback: {
    title: "Ishingiz bo'yicha fikrlar",
    subtitle: "Ovoz berganlar sizning ishingiz haqida quyidagilarni yozishdi.",
    anonymous: "Fikr bildirganlarning ismlari ko'rsatilmaydi.",
    onlyYours: "Bu sahifada faqat o'z ishingizga bildirilgan fikrlar ko'rinadi.",
    noSubmission: "Siz musobaqaga ish yubormagansiz.",
    noVotes: "Bu ishga hech kim ovoz bermagan.",
    yourScore: "Yakuniy ball",
    votesGiven: "ta ovoz",
    rank: "O'rin",
    ofTotal: "tadan",
    criteria: "Mezonlar bo'yicha o'rtacha",
    reviewsTitle: "Yozma fikrlar",
    reviewNumber: "Fikr",
    gaveScore: "Bergan bahosi",
    loginFirst: "Fikrlarni ko'rish uchun Telegram orqali kiring.",
    notYet: "Fikrlar ovoz berish yakunlangach ko'rinadi.",
    thanksNote: "Bu fikrlar keyingi ishingizni yaxshilash uchun. Tanqidni shaxsiy qabul qilmang -- har bir izoh sizga o'sish imkoniyati.",
  },

  // Sovrinlar. Tartib muhim: birinchi qator -- 1-o'rin, ikkinchi -- 2-o'rin...
  prizes: {
    title: "Sovrinlar",
    subtitle: "G'oliblar ishtirokchilar ovozi bilan aniqlanadi.",
    list: [
      "Microsoft 365 (Office) akkaunti va portfoliopro.uz'da bepul shaxsiy portfolio sayti",
      "portfoliopro.uz'da bepul shaxsiy portfolio sayti",
      "portfoliopro.uz'da bepul shaxsiy portfolio sayti",
    ],
  },

  schedule: {
    title: "Jadval",
    note: "Barcha vaqtlar Toshkent vaqti bo'yicha.",
    rows: [
      ["14-dekabr, 00:00", "Ish yuklash boshlanadi"],
      ["27-dekabr, 23:59", "Ish yuklash yopiladi"],
      ["28, 29, 30-dekabr", "Ovoz berish"],
      ["31-dekabr", "G'oliblar e'lon qilinadi"],
    ],
  },

  rules: {
    title: "Qoidalar",
    list: [
      "Musobaqa bitta. Excel, Power BI yoki boshqa istalgan dasturda yasalgan ishlar birga baholanadi.",
      "Har bir ishtirokchi faqat bitta ish yuboradi.",
      "Dashboard shu sahifadagi shaxmat ma'lumotlari asosida yasalishi shart.",
      "Ish nomiga va rasmlarga ismingizni yozmang: ovoz berish yakunlanguncha mualliflar yashirin.",
      "Ishlar uch mezon bo'yicha 1 dan 5 gacha baholanadi: dizayn, diagrammalardan foydalanish, muammoni yechish.",
      "O'z ishingizga ovoz bera olmaysiz.",
    ],
  },

  data: {
    title: "Musobaqa ma'lumotlari",
    intro:
      "Bu yilgi mavzu -- shaxmat. Ma'lumotlar haqiqiy: Lichess.org saytida 2026-yil noyabr oyida o'ynalgan 130 000 ta reytingli o'yin.",
    download: "Ma'lumotlarni yuklab olish (ZIP, 6,7 MB)",
    filesTitle: "ZIP ichida ikkita jadval bor",
    files: [
      ["games.csv", "130 000 qator. Har bir qator -- bitta o'yin."],
      [
        "openings.csv",
        "2 096 qator. Debyutlar ma'lumotnomasi. games.csv bilan opening_name ustuni orqali bog'lanadi.",
      ],
    ],
    columnsGames: "games.csv ustunlari",
    columnsOpenings: "openings.csv ustunlari",
    colName: "Ustun",
    colMeaning: "Ma'nosi",
    games: [
      ["game_id", "O'yinning Lichess'dagi kodi. lichess.org/<game_id> manzilida o'yinni ko'rish mumkin."],
      ["date, time_utc", "O'yin boshlangan sana va vaqt (UTC). Toshkent vaqti uchun 5 soat qo'shing."],
      ["speed", "O'yin tezligi: UltraBullet, Bullet, Blitz, Rapid, Classical, Correspondence."],
      ["pairing", "Regular game -- oddiy o'yin; Arena tournament va Swiss tournament -- turnir o'yini."],
      ["time_control", "Vaqt nazorati: asosiy vaqt (soniya) + har yurishga qo'shimcha (soniya). Masalan 300+3."],
      ["base_minutes, increment_seconds", "time_control ning bo'laklari: asosiy vaqt daqiqada, qo'shimcha soniyada."],
      ["white_player, black_player", "Oq va qora donalar bilan o'ynagan o'yinchilar (Lichess taxalluslari)."],
      ["white_elo, black_elo", "O'yin boshidagi reytinglar."],
      ["white_rating_change, black_rating_change", "O'yindan keyin reyting qanchaga o'zgargani."],
      ["white_title, black_title", "Unvon: GM, IM, FM, CM, NM, WGM... BOT -- kompyuter dasturi. Bo'sh -- unvonsiz."],
      ["result", "Hisob: 1-0 (oqlar yutdi), 0-1 (qoralar yutdi), 1/2-1/2 (durang), * (tugallanmagan)."],
      ["winner", "G'olib: White, Black, Draw yoki Unfinished."],
      ["termination", "Lichess bo'yicha tugash sababi: Normal, Time forfeit, Abandoned va boshqalar."],
      ["ending", "O'yin qanday tugagani: Checkmate (mot), Resignation (taslim), Time forfeit (vaqt tugadi), Draw (durang), Abandoned (tashlab ketilgan)."],
      ["eco", "Debyutning xalqaro kodi (A00-E99)."],
      ["opening_name", "Debyut nomi. openings.csv bilan bog'lanish kaliti."],
      ["white_first_move, black_first_move", "Oqlar va qoralarning birinchi yurishi."],
      ["moves", "To'liq yurishlar soni (oq + qora = 1 yurish)."],
      ["plies", "Yarim yurishlar soni (har bir tomonning har bir yurishi alohida)."],
      ["white_castling, black_castling", "Rokirovka: Kingside (qisqa), Queenside (uzun), None (qilinmagan)."],
      ["captures", "O'yinda nechta dona olingan."],
      ["checks", "Nechta shoh berilgan."],
      ["promotions", "Nechta piyoda boshqa donaga aylangan."],
      ["computer_analysed", "Yes -- o'yin Lichess'da kompyuter tahlilidan o'tgan."],
    ],
    openings: [
      ["opening_name", "Debyutning to'liq nomi (kalit)."],
      ["opening_family", "Debyut oilasi. Masalan: Sicilian Defense."],
      ["variation", "Variant nomi. Asosiy yo'l bo'lsa -- Main line."],
      ["eco", "Debyutning xalqaro kodi."],
      ["eco_group", "ECO guruhi: A, B, C, D yoki E."],
      ["eco_group_name", "Guruh nomi: Flank openings, Semi-open games, Open games, Closed and semi-closed games, Indian defences."],
    ],
    notesTitle: "Bilib qo'ying",
    notes: [
      "Bu tanlanma: o'yinlar noyabr oyining 21 kunidagi 25 ta vaqt oralig'idan olingan. Shuning uchun kunlik yoki soatlik o'yinlar soni Lichess'dagi haqiqiy faollikni ko'rsatmaydi -- ulushlar va o'rtacha qiymatlar bilan ishlang.",
      "Ma'lumotlar tozalanmagan holatda: 547 ta o'yinda birorta ham yurish qilinmagan (Abandoned), ularda debyut nomi yo'q. Ular bilan nima qilishni o'zingiz hal qiling.",
      "Excel'da CSV faylni Data -> From Text/CSV orqali oching, shunda sana va raqamlar to'g'ri o'qiladi.",
    ],
    ideasTitle: "G'oyalar",
    ideas: [
      "Oqlar haqiqatan ham ko'proq yutadimi? Bu reyting darajasiga bog'liqmi?",
      "Qaysi debyutlar eng mashhur, qaysilari eng ko'p g'alaba keltiradi?",
      "Reyting farqi natijani qanchalik oldindan aytib beradi?",
      "Tezkor o'yinlarda vaqt tugashi bilan yutqazish qanchalik ko'p uchraydi?",
      "Rokirovka qilganlar ko'proq yutadimi?",
      "Unvonli o'yinchilar va botlar qanday o'ynaydi?",
    ],
    sourceTitle: "Manba",
    source:
      "Lichess ochiq ma'lumotlar bazasi (database.lichess.org), Creative Commons CC0 litsenziyasi -- erkin foydalanish mumkin.",
  },

  // Musobaqalar nomlari. Raqam -- musobaqa tartib raqami (lib/seasons.ts).
  seasons: {
    2: {
      name: "2-musobaqa",
      short: "Ona va bola",
      title: "Ona va chaqaloq salomatligi dashboardlari",
      period: "27-avgust \u2013 13-sentabr, 2026",
      about:
        "Ishtirokchilar tug'ilish, ona va chaqaloq salomatligi haqidagi ma'lumotlar asosida dashboard yasashdi. Excel va Power BI ishlari alohida reytingda baholangan, har birida bittadan g'olib bor.",
    },
    3: {
      name: "3-musobaqa",
      short: "Shaxmat",
      title: "Shaxmat o'yinlari dashboardlari",
      period: "14\u201331-dekabr, 2026",
      about:
        "130 000 ta haqiqiy shaxmat o'yini asosida dashboard yasang. Excel, Power BI yoki boshqa dastur: hammasi bitta reytingda, uchta sovrinli o'rin.",
    },
  } as Record<
    number,
    { name: string; short: string; title: string; period: string; about: string }
  >,

  // Bosh sahifa: musobaqani tanlash.
  choose: {
    title: "Musobaqani tanlang",
    enter: "Musobaqaga kirish",
    all: "Barcha musobaqalar",
    finished: "Yakunlangan",
    works: "ta ish",
    winners: "ta g'olib",
    prizes: "ta sovrin",
  },

  // 2-musobaqa sahifalari.
  past: {
    winnersSplit: "Har bir yo'nalishning g'olibi:",
    worksSubtitle: "Musobaqaga yuborilgan barcha ishlar.",
    resultsSubtitle: "Musobaqaning yakuniy ballari.",
    seeResults: "Natijalar",
    seeWorks: "Ishlarni ko'rish",
    allWorks: "Barcha ishlar",
  },
} as const;
