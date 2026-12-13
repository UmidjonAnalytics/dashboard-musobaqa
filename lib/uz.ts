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
      "Dunyoning eng kuchli 140 shaxmatchisi 2026-yilda qanday o'ynadi? Bu yerda 12 201 ta haqiqiy turnir o'yini bor: 1-yanvardan 30-noyabrgacha, 269 ta musobaqadan. Har bir o'yinda FIDE reytingidagi eng kuchli 100 erkak yoki eng kuchli 40 ayoldan kamida bittasi qatnashgan.",
    download: "Ma'lumotlarni yuklab olish (ZIP, 5,8 MB)",
    filesTitle: "ZIP ichida nima bor",
    files: [
      ["chess-2026.xlsx", "Uchala jadval bitta Excel faylda. Shu fayldan boshlang."],
      ["games", "12 201 qator. Har bir qator -- bitta o'yin."],
      [
        "player_games",
        "16 522 qator. Har bir qator -- bitta kuchli o'yinchining bitta o'yini. O'yinchilarni solishtirish uchun eng qulay jadval.",
      ],
      ["top_players", "140 qator. 100 erkak va 40 ayol: reyting, o'rin, davlat, tug'ilgan yil."],
      ["csv/", "Xuddi shu jadvallar CSV formatida."],
    ],
    links:
      "Jadvallarni bog'lash: player_games.fide_id \u2192 top_players.fide_id, player_games.game_id \u2192 games.game_id.",
    columnsGames: "games ustunlari",
    columnsPlayerGames: "player_games ustunlari",
    columnsPlayers: "top_players ustunlari",
    colName: "Ustun",
    colMeaning: "Ma'nosi",
    games: [
      ["game_id", "O'yin kodi (kalit)."],
      ["date", "O'yin sanasi."],
      ["event, stage, round", "Musobaqa nomi, bosqichi yoki guruhi, tur raqami."],
      ["speed", "O'yin tezligi: Classical (klassik), Rapid (tezkor), Blitz, Bullet. Vaqt nazorati va soat bo'yicha aniqlangan."],
      ["variant", "Standard -- oddiy shaxmat. Chess960 -- donalar boshlang'ich joyi aralashtirilgan shaxmat."],
      ["white_fide_id, black_fide_id", "O'yinchilarning FIDE raqami."],
      ["white_player, black_player", "Oq va qora donalar bilan o'ynagan o'yinchilar."],
      ["white_title, black_title", "Unvon: GM, IM, FM, WGM va boshqalar. Bo'sh -- unvoni ko'rsatilmagan."],
      ["white_elo, black_elo", "O'yin paytidagi reyting."],
      ["white_group, black_group", "Top 100 men, Top 40 women yoki Other (ro'yxatda yo'q raqib)."],
      ["result, winner", "Hisob (1-0, 0-1, 1/2-1/2) va g'olib: White, Black yoki Draw (durang)."],
      ["checkmate", "Yes -- o'yin taxtada mot bilan tugagan."],
      ["eco, opening_name, opening_family", "Debyut kodi, to'liq nomi va oilasi (masalan, Sicilian Defense)."],
      ["white_first_move, black_first_move", "Oqlar va qoralarning birinchi yurishi."],
      ["moves", "Yurishlar soni (oq + qora = 1 yurish)."],
      ["white_castling, black_castling", "Rokirovka: Kingside (qisqa), Queenside (uzun), None (qilinmagan)."],
      ["captures, checks_given", "O'yinda olingan donalar va berilgan shohlar soni."],
      ["white_avg_loss, black_avg_loss", "O'yin aniqligi: har yurishda o'rtacha yo'qotish (100 = bitta piyoda). Qancha kichik bo'lsa, shuncha aniq o'ynalgan."],
      ["white_mistakes, black_mistakes", "Kompyuter topgan xatolar soni."],
      ["white_blunders, black_blunders", "Kompyuter topgan qo'pol xatolar soni."],
      ["white_clock_left_sec, black_clock_left_sec", "O'yin oxirida soatda qolgan vaqt (soniya)."],
      ["game_url", "O'yinni Lichess saytida ko'rish havolasi."],
    ],
    playerGames: [
      ["game_id", "games jadvali bilan bog'lanish kaliti."],
      ["fide_id, player", "Kuchli o'yinchi. fide_id -- top_players bilan bog'lanish kaliti."],
      ["date, speed, variant", "O'yin sanasi, tezligi va turi."],
      ["color", "O'yinchi qaysi rangda o'ynagan: White yoki Black."],
      ["elo, opponent_elo", "O'yinchi va raqibning reytingi."],
      ["opponent, opponent_title, opponent_group", "Raqib, uning unvoni va guruhi."],
      ["outcome, score", "O'yinchi uchun natija: Win = 1, Draw = 0,5, Loss = 0."],
      ["opening_family, moves", "Debyut oilasi va yurishlar soni."],
      ["avg_loss, mistakes, blunders", "O'yinchining shu o'yindagi aniqligi va xatolari."],
      ["clock_left_sec", "O'yinchining o'yin oxirida qolgan vaqti (soniya)."],
    ],
    players: [
      ["fide_id, player", "FIDE raqami (kalit) va ismi."],
      ["group, rank", "Top 100 men yoki Top 40 women va shu ro'yxatdagi o'rni."],
      ["title", "Unvoni."],
      ["federation, country", "FIDE federatsiyasi kodi va davlat nomi."],
      ["rating", "Klassik shaxmat reytingi (FIDE, 2026-yil dekabr)."],
      ["birth_year", "Tug'ilgan yili."],
      ["games_2026", "Ushbu ma'lumotlardagi o'yinlari soni."],
    ],
    notesTitle: "Bilib qo'ying",
    notes: [
      "Dekabr o'yinlari yo'q: manbada ular hali e'lon qilinmagan. Faqat Lichess translyatsiya qilgan musobaqalar kirgan, shuning uchun ayrim o'yinlar yetishmasligi mumkin.",
      "Kuchli o'yinchilar ro'yxati 2026-yil dekabr reytingidan olingan. Yil boshida ularning o'rni boshqacha bo'lgan.",
      "games jadvalida ikki kuchli o'yinchi uchrashsa, player_games jadvalida bu o'yin ikki marta chiqadi. O'yinlar sonini games bo'yicha sanang.",
      "1 012 ta o'yinda kompyuter tahlili yo'q (shu jumladan barcha Chess960 o'yinlari): avg_loss, mistakes va blunders ustunlari bo'sh. Bo'sh katak nol degani emas.",
      "Uch o'yinchining birorta ham o'yini yo'q: Radjabov, Morozevich va Onischuk.",
    ],
    ideasTitle: "G'oyalar",
    ideas: [
      "O'zbekistonlik olti o'yinchi (Sindarov, Abdusattorov, Yakubboev, Kasimdzhanov, Vokhidov, Khamdamova) yilni qanday o'tkazdi?",
      "Kim eng aniq o'ynaydi va kim ko'p xato qiladi? Bu reytingga mos keladimi?",
      "Klassik, tezkor va blitsda xatolar soni qanchalik farq qiladi?",
      "Oqlar bilan o'ynash qanchalik ustunlik beradi? Erkaklar va ayollarda bu bir xilmi?",
      "Qaysi debyutlar durangga, qaysilari g'alabaga olib boradi?",
      "Vaqt kam qolganda qo'pol xatolar ko'payadimi?",
      "Qaysi davlatlar eng kuchli o'yinchilarga ega va ularning yoshi qanday?",
    ],
    sourceTitle: "Manba",
    source:
      "O'yinlar: Lichess translyatsiyalari (database.lichess.org), CC BY-SA 4.0 litsenziyasi; saralangan va qayta ishlangan, jadvallar ham shu litsenziya asosida tarqatiladi. Reyting: FIDE (ratings.fide.com), 2026-yil dekabr.",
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
        "Dunyoning eng kuchli 100 erkak va 40 ayol shaxmatchisi 2026-yilda o'ynagan 12 201 ta o'yin asosida dashboard yasang. Excel, Power BI yoki boshqa dastur: hammasi bitta reytingda, uchta sovrinli o'rin.",
    },
  } as Record<
    number,
    { name: string; short: string; title: string; period: string; about: string }
  >,

  // Bosh sahifa: musobaqani tanlash.
  choose: {
    title: "Musobaqani tanlang",
    // 1-musobaqa alohida, eski saytda turadi: bu yerda faqat havolasi bor.
    first: {
      name: "1-musobaqa",
      short: "Biznes",
      period: "2026-yil 4-aprelda yakunlangan",
      about:
        "Birinchi Dashboard Challenge: savdo, bank, shifoxona, ishlab chiqarish va boshqa biznes sohalari bo'yicha Excel va Power BI dashboardlari.",
      enter: "Saytini ochish",
      newTab: "Eski sayt yangi oynada ochiladi",
    },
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
