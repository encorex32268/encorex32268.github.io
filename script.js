// ============================================================
// LiHan Chen Portfolio — 3-Column Interactive Showcase
// ============================================================

const translations = {
  zh: {
    profileTitle: "Android 開發者 · KMP 工程師",
    profileBio: "「我的使命是開發 App 直到世界不再需要它們為止。」",
    launcherHint: "點擊 App 查看截圖與介紹",
    overviewLabel: "專案簡介",
    techLabel: "技術棧",
    stageHint: "點擊圖片可放大檢視",
    githubBtnText: "GitHub",
  },
  en: {
    profileTitle: "Android Developer · KMP Engineer",
    profileBio:
      '"My mission is to develop apps until this world no longer needs them."',
    launcherHint: "Tap an app to preview screenshots",
    overviewLabel: "Overview",
    techLabel: "Tech Stack",
    stageHint: "Click image to zoom",
    githubBtnText: "GitHub",
  },
  ja: {
    profileTitle: "Android 開発者 · KMP エンジニア",
    profileBio:
      "「この世界にアプリが必要なくなるまで、開発し続けることが私の使命です。」",
    launcherHint: "アプリをタップして画面を表示",
    overviewLabel: "プロジェクト概要",
    techLabel: "技術スタック",
    stageHint: "画像クリックで拡大表示",
    githubBtnText: "GitHub",
  },
};

const projects = [
  {
    id: "kardo",
    name: "Kardo",
    shortName: "Kardo",
    icon: "app_icons/Kardo.png",
    github: "https://github.com/encorex32268/Kardo-public",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "桌面小工具一秒切換載具與會員條碼",
      en: "Home screen widget for e-invoice & membership barcodes",
      ja: "ホーム画面ウィジェットでバーコードを瞬時に切替",
    },
    highlight: {
      zh: "Jetpack Glance · 離線優先",
      en: "Jetpack Glance · Offline-First",
      ja: "Jetpack Glance · オフライン対応",
    },
    tech: [
      "Jetpack Compose",
      "Jetpack Glance",
      "Multi-Module",
      "Clean Architecture",
      "MVI",
      "Room",
      "Koin",
      "ZXing",
    ],
    screenshots: [
      {
        src: "app_screen/Kardo_1.png",
        label: { zh: "小工具預覽", en: "Widget Preview", ja: "ウィジェットプレビュー" },
      },
      {
        src: "app_screen/Kardo_2.png",
        label: { zh: "條碼清單", en: "Barcode List", ja: "バーコード一覧" },
      },
      {
        src: "app_screen/Kardo_3.png",
        label: { zh: "新增條碼", en: "Add Barcode", ja: "新規作成" },
      },
      {
        src: "app_screen/Kardo_4.png",
        label: { zh: "載具識別", en: "Auto Carrier", ja: "自動判定" },
      },
      {
        src: "app_screen/Kardo_5.png",
        label: { zh: "高亮掃描", en: "Scan Preview", ja: "スキャン画面" },
      },
      {
        src: "app_screen/Kardo_6.png",
        label: { zh: "桌面小工具", en: "Home Widget", ja: "ホームウィジェット" },
      },
    ],
    desc: {
      zh: "專注於台灣電子發票載具（Code 39）與會員條碼（Code 128）的離線優先 Android App。採用 Tactile Neo-Pop 設計系統與 Jetpack Glance 桌面小工具，免開 App 即可在桌面一秒切換通路並點擊高亮掃描；底層以 Multi-Module Clean Architecture、MVI、Room、DataStore、Koin 與 ZXing 打造。",
      en: "An offline-first Android app and Jetpack Glance home screen widget for switching Taiwan e-invoice carrier (Code 39) and membership barcodes (Code 128) right from the home screen. Features a Tactile Neo-Pop design system, automatic format detection, and high-brightness scan preview, built with Multi-Module Clean Architecture, MVI, Room, DataStore, Koin, and ZXing.",
      ja: "台湾の電子発票キャリア（Code 39）と会員バーコード（Code 128）に特化したオフラインファーストの Android アプリ。Tactile Neo-Pop デザインと Jetpack Glance ホーム画面ウィジェットにより、アプリを開かずにワンタップでバーコードを切替・高輝度表示可能。Multi-Module Clean Architecture、MVI、Room、DataStore、Koin、ZXing で構築しています。",
    },
  },
  {
    id: "triply",
    name: "Triply",
    shortName: "Triply",
    icon: "app_icons/Triply.png",
    github: "https://github.com/encorex32268/Triply",
    platform: {
      zh: "Android · iOS (KMP)",
      en: "Android · iOS (KMP)",
      ja: "Android · iOS (KMP)",
    },
    tagline: {
      zh: "AI 與手動規劃的跨平台旅遊行程 App",
      en: "Cross-platform AI & manual trip planner",
      ja: "AI＆手動対応のクロスプラットフォーム旅行計画",
    },
    highlight: {
      zh: "Multi-Module KMP · AI 行程規劃",
      en: "Multi-Module KMP · AI Trip Planner",
      ja: "マルチモジュール KMP · AI 旅行計画",
    },
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Multi-Module",
      "Clean Architecture",
      "MVI",
      "Ktor",
      "Koin",
    ],
    screenshots: [
      {
        src: "app_screen/Triply_1.jpg",
        label: { zh: "歡迎頁", en: "Intro", ja: "イントロ" },
      },
      {
        src: "app_screen/Triply_2.png",
        label: { zh: "行程列表", en: "Trip List", ja: "旅行一覧" },
      },
      {
        src: "app_screen/Triply_3.png",
        label: { zh: "建立模式", en: "Create Mode", ja: "作成モード" },
      },
      {
        src: "app_screen/Triply_4.png",
        label: { zh: "AI 行程規劃", en: "AI Planner", ja: "AI プランナー" },
      },
      {
        src: "app_screen/Triply_5.png",
        label: { zh: "手動規劃", en: "Manual Planner", ja: "手動プランナー" },
      },
    ],
    desc: {
      zh: "採用 Multi-Module Kotlin Multiplatform 與 Compose Multiplatform 打造的 Android / iOS 跨平台旅遊行程規劃 App。支援 AI 智慧規劃與手動排程，結合 Clean Architecture、MVI、Ktor Client、Koin 與 Gradle Convention Plugins，並串接 Spring Boot 後端 API。",
      en: "A cross-platform trip-planning app for Android and iOS with AI and manual itinerary planning, built with Multi-Module Kotlin Multiplatform (KMP), Compose Multiplatform, Clean Architecture, MVI, Ktor Client, Koin, and Gradle Convention Plugins.",
      ja: "Multi-Module Kotlin Multiplatform と Compose Multiplatform で構築した Android / iOS 対応の旅行計画アプリ。AI 提案と手動プランニングの両方に対応し、Clean Architecture、MVI、Ktor、Koin、Gradle Convention Plugins を採用しています。",
    },
  },
  {
    id: "localvault",
    name: "LocalVault",
    shortName: "LocalVault",
    icon: "app_icons/LocalVault.png",
    github: "https://github.com/encorex32268/LocalVault",
    playStore: "https://play.google.com/store/apps/details?id=com.lihan.localvault",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "零網路權限離線密碼保險庫",
      en: "100% offline zero-network password vault",
      ja: "完全オフラインの暗号化パスワード管理",
    },
    highlight: {
      zh: "零網路權限 · AES-256-GCM",
      en: "Zero Network · AES-256-GCM",
      ja: "通信権限なし · AES-256-GCM",
    },
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Clean Architecture",
      "MVI",
      "AES-256-GCM",
      "Biometric",
    ],
    screenshots: [
      {
        src: "app_screen/LocalVault_1.webp",
        label: { zh: "主頁列表", en: "Vault Home", ja: "ホーム" },
      },
      {
        src: "app_screen/LocalVault_2.webp",
        label: { zh: "展開詳情", en: "Expanded Entry", ja: "詳細表示" },
      },
      {
        src: "app_screen/LocalVault_3.webp",
        label: { zh: "新增憑證", en: "Create Entry", ja: "新規作成" },
      },
    ],
    desc: {
      zh: "100% 離線、零網路權限的 Android 密碼與憑證管理工具。採用硬體級 AES-256-GCM 加密、生物辨識解鎖、加密附件與本地備份，以 Kotlin、Jetpack Compose 與 Clean Architecture (MVI) 打造。",
      en: "100% offline, zero-network Android password and credential manager with hardware-backed AES-256-GCM encryption, biometric unlock, encrypted attachments, and local backup, built with Kotlin, Jetpack Compose, and Clean Architecture (MVI).",
      ja: "インターネット権限を一切持たない完全オフラインの Android パスワード管理アプリ。ハードウェア保護の AES-256-GCM 暗号化、生体認証、暗号化添付ファイルとローカルバックアップを備えています。",
    },
  },
  {
    id: "qrnest",
    name: "QRNest",
    shortName: "QRNest",
    icon: "app_icons/QRNest.png",
    github: "https://github.com/encorex32268/QRNest",
    platform: {
      zh: "Android · iOS (KMP)",
      en: "Android · iOS (KMP)",
      ja: "Android · iOS (KMP)",
    },
    tagline: {
      zh: "跨平台 QR Code 掃描與產生器",
      en: "Cross-platform QR scanner & generator",
      ja: "クロスプラットフォーム QR スキャン＆生成",
    },
    highlight: {
      zh: "Compose Multiplatform",
      en: "Compose Multiplatform",
      ja: "Compose Multiplatform",
    },
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Clean Architecture",
      "MVI",
      "Room",
      "Koin",
    ],
    screenshots: [
      {
        src: "app_screen/QRNest_1.webp",
        label: { zh: "即時掃描", en: "Scanner", ja: "スキャン" },
      },
      {
        src: "app_screen/QRNest_2.webp",
        label: { zh: "產生 QR", en: "Create QR", ja: "QR 生成" },
      },
      {
        src: "app_screen/QRNest_3.webp",
        label: { zh: "歷史紀錄", en: "History", ja: "履歴" },
      },
      {
        src: "app_screen/QRNest_4.webp",
        label: { zh: "預覽儲存", en: "Preview", ja: "プレビュー" },
      },
    ],
    desc: {
      zh: "使用 Kotlin Multiplatform 與 Compose Multiplatform 開發的雙平台 QR Code 掃描、產生與歷史管理 App，同時支援 Android 與 iOS，結合 Clean Architecture、MVI、Room 與 Koin。",
      en: "A Kotlin Multiplatform & Compose Multiplatform QR code scanner, generator, and history manager for Android and iOS, built with Clean Architecture, MVI, Room, and Koin.",
      ja: "Kotlin Multiplatform と Compose Multiplatform で構築した Android / iOS 両対応の QR コードスキャナー・生成・履歴管理アプリ。Clean Architecture、MVI、Room、Koin を採用しています。",
    },
  },
  {
    id: "koalacha",
    name: "Koalacha",
    shortName: "Koalacha",
    icon: "app_icons/Koalacha_Gongcha.png",
    github: "https://github.com/encorex32268/Koalacha-Gongcha",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "手搖飲線上點餐與數位會員",
      en: "Beverage ordering & digital membership",
      ja: "ドリンク注文＆デジタル会員アプリ",
    },
    highlight: {
      zh: "Multi-Module · Offline-First",
      en: "Multi-Module · Offline-First",
      ja: "マルチモジュール · オフライン対応",
    },
    tech: [
      "Jetpack Compose",
      "Multi-Module",
      "Clean Architecture",
      "MVI",
      "Firebase",
      "Room",
      "Koin",
    ],
    screenshots: [
      {
        src: "app_screen/Koalacha_Gongcha_0.webp",
        label: { zh: "登入", en: "Login", ja: "ログイン" },
      },
      {
        src: "app_screen/Koalacha_Gongcha_1.webp",
        label: { zh: "飲品菜單", en: "Menu", ja: "メニュー" },
      },
      {
        src: "app_screen/Koalacha_Gongcha_2.webp",
        label: { zh: "飲品客製", en: "Customize", ja: "カスタム" },
      },
      {
        src: "app_screen/Koalacha_Gongcha_3.webp",
        label: { zh: "選擇門市", en: "Stores", ja: "店舗選択" },
      },
      {
        src: "app_screen/Koalacha_Gongcha_4.webp",
        label: { zh: "購物車", en: "Cart", ja: "カート" },
      },
      {
        src: "app_screen/Koalacha_Gongcha_5.webp",
        label: { zh: "歷史訂單", en: "Orders", ja: "注文履歴" },
      },
    ],
    desc: {
      zh: "採用 Multi-Module Clean Architecture 與 MVI 打造的手搖飲點餐與會員 App。結合 Firebase Auth / Firestore 與 Room 實作 Offline-First 差量同步，包含客製化冰塊甜度加料、即時購物車與會員 QR Code。",
      en: "A modern beverage ordering and digital membership Android app built with Multi-Module Clean Architecture, MVI, Firebase (Auth & Firestore), and Room for Offline-First sync, custom drink options, and member QR codes.",
      ja: "マルチモジュール構成の Clean Architecture と MVI で構築したドリンク注文＆会員アプリ。Firebase と Room によるオフラインファースト同期、細かなカスタマイズ注文、会員 QR コードを備えています。",
    },
  },
  {
    id: "smartstep",
    name: "SmartStep",
    shortName: "SmartStep",
    icon: "app_icons/SmartStep.png",
    github: "https://github.com/encorex32268/SmartStep",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "整合 Gemini AI 教練的計步器",
      en: "Pedometer with Gemini AI coaching",
      ja: "Gemini AI コーチ搭載の歩数計",
    },
    highlight: {
      zh: "Gemini AI · 背景即時追蹤",
      en: "Gemini AI · Foreground Tracking",
      ja: "Gemini AI · バックグラウンド計測",
    },
    tech: [
      "Jetpack Compose",
      "Gemini AI",
      "Clean Architecture",
      "MVI",
      "Room",
      "Koin",
      "Foreground Service",
    ],
    screenshots: [
      {
        src: "app_screen/SmartStep_1.webp",
        label: { zh: "計步儀表板", en: "Dashboard", ja: "ダッシュボード" },
      },
      {
        src: "app_screen/SmartStep_2.webp",
        label: { zh: "AI 教練", en: "AI Coach", ja: "AI コーチ" },
      },
      {
        src: "app_screen/SmartStep_3.webp",
        label: { zh: "週報分析", en: "Weekly Report", ja: "週間レポート" },
      },
    ],
    desc: {
      zh: "結合 Google Gemini AI 健走教練的現代化 Android 計步 App。支援 Foreground Service 背景即時記步、每週步行數據圖表與個人化建議，採用 Clean Architecture、MVI、Room 與 Koin。",
      en: "A modern Android pedometer featuring Google Gemini AI coaching, real-time step tracking via Foreground Service, and weekly analytics charts, built with Clean Architecture, MVI, Room, and Koin.",
      ja: "Google Gemini AI ウォーキングコーチを統合した Android 歩数計アプリ。フォアグラウンドサービスによるリアルタイム計測と週間分析チャートを Clean Architecture と MVI で実装しています。",
    },
  },
  {
    id: "vibeplayer",
    name: "VibePlayer",
    shortName: "VibePlayer",
    icon: "app_icons/VibePlayer.webp",
    github: "https://github.com/encorex32268/VibePlayer",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "現代化離線 Android 音樂播放器",
      en: "Modern offline Android music player",
      ja: "モダンなオフライン音楽プレーヤー",
    },
    highlight: {
      zh: "100% 離線 · Media3 ExoPlayer",
      en: "100% Offline · Media3 ExoPlayer",
      ja: "完全オフライン · Media3 ExoPlayer",
    },
    tech: [
      "Jetpack Compose",
      "Clean Architecture",
      "MVI",
      "Media3 ExoPlayer",
      "Room",
      "Koin",
    ],
    screenshots: [
      {
        src: "app_screen/VibePlayer_1.webp",
        label: { zh: "歌曲清單", en: "Track List", ja: "曲リスト" },
      },
      {
        src: "app_screen/VibePlayer_2.webp",
        label: { zh: "播放畫面", en: "Now Playing", ja: "再生画面" },
      },
      {
        src: "app_screen/VibePlayer_3.webp",
        label: { zh: "播放清單", en: "Playlist", ja: "プレイリスト" },
      },
    ],
    desc: {
      zh: "採用 Clean Architecture 與 MVI 架構打造的離線音樂播放器，結合 Jetpack Compose 聲明式 UI、Media3 ExoPlayer 音訊引擎、背景播放服務、Room 本地資料庫與 Koin 依賴注入。",
      en: "A modern offline Android music player built with Clean Architecture, MVI, Jetpack Compose, Media3 ExoPlayer, Room database, and Koin dependency injection with playlist management and background playback.",
      ja: "Clean Architecture と MVI で構築したオフライン音楽プレーヤー。Jetpack Compose、Media3 ExoPlayer、Room、Koin を組み合わせ、プレイリスト管理とバックグラウンド再生に対応しています。",
    },
  },
  {
    id: "moneymanager",
    name: "MoneyManager",
    shortName: "MoneyManager",
    icon: "app_icons/MonenyManager.webp",
    github: "https://github.com/encorex32268/MoneyManagerKMP",
    playStore: "https://play.google.com/store/apps/details?id=com.lihan.moneymanager",
    platform: {
      zh: "Android · iOS (KMP)",
      en: "Android · iOS (KMP)",
      ja: "Android · iOS (KMP)",
    },
    tagline: {
      zh: "跨平台收支記帳與分類統計",
      en: "Cross-platform expense tracker",
      ja: "クロスプラットフォーム家計簿",
    },
    highlight: {
      zh: "Android & iOS 共用程式碼",
      en: "Shared Android & iOS",
      ja: "Android・iOS 共通コード",
    },
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "SQLDelight",
      "Ktor",
      "MVI",
    ],
    screenshots: [
      {
        src: "app_screen/MoneyManager_1.webp",
        label: { zh: "收支明細", en: "Transactions", ja: "収支一覧" },
      },
      {
        src: "app_screen/MoneyManager_2.webp",
        label: { zh: "分類統計", en: "Breakdown", ja: "カテゴリ分析" },
      },
      {
        src: "app_screen/MoneyManager_3.webp",
        label: { zh: "快速記帳", en: "Add Expense", ja: "支出入力" },
      },
      {
        src: "app_screen/MoneyManager_4.webp",
        label: { zh: "自訂分類", en: "Categories", ja: "カテゴリ編集" },
      },
      {
        src: "app_screen/MoneyManager_5.webp",
        label: { zh: "趨勢圖表", en: "Trends", ja: "推移グラフ" },
      },
    ],
    desc: {
      zh: "基於 Kotlin Multiplatform (KMP) 與 Compose Multiplatform 打造的跨平台記帳管理工具。同時支援 Android 與 iOS，提供日常收支紀錄、分類圖表與清楚的資產統計。",
      en: "A cross-platform personal finance and expense tracker built with Kotlin Multiplatform and Compose Multiplatform, supporting both Android and iOS with category analytics and clean reporting.",
      ja: "Kotlin Multiplatform（KMP）と Compose Multiplatform で開発した家計簿アプリ。Android と iOS の両方をサポートし、収支記録とカテゴリ別統計を提供します。",
    },
  },
  {
    id: "lazypizza",
    name: "LazyPizza",
    shortName: "LazyPizza",
    icon: "app_icons/LazyPizza.png",
    github: "https://github.com/encorex32268/LazyPizza",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "比薩外送訂購與客製化配料",
      en: "Pizza delivery & customization app",
      ja: "ピザ注文＆トッピングカスタム",
    },
    highlight: {
      zh: "客製化 UI 與結帳流程",
      en: "Custom UI & Checkout Flow",
      ja: "カスタム UI & 注文フロー",
    },
    tech: ["Kotlin", "Jetpack Compose", "Coroutines", "StateFlow", "Room", "MVVM"],
    screenshots: [
      {
        src: "app_screen/LazyPizza_1.webp",
        label: { zh: "餐點菜單", en: "Menu", ja: "メニュー" },
      },
      {
        src: "app_screen/LazyPizza_2.webp",
        label: { zh: "購物車", en: "Cart", ja: "カート" },
      },
      {
        src: "app_screen/LazyPizza_3.webp",
        label: { zh: "配料客製", en: "Toppings", ja: "トッピング" },
      },
      {
        src: "app_screen/LazyPizza_4.webp",
        label: { zh: "歷史訂單", en: "Orders", ja: "注文履歴" },
      },
    ],
    desc: {
      zh: "使用 Kotlin 與 Jetpack Compose 打造的比薩外送訂購 App。著重於商品瀏覽、配料與尺寸客製化、流暢的狀態管理與完整結帳流程設計。",
      en: "An Android pizza delivery app built with Kotlin and Jetpack Compose, demonstrating clean state management, custom UI components for product discovery, topping customization, and checkout flows.",
      ja: "Kotlin と Jetpack Compose で制作したピザ注文アプリ。商品一覧、トッピングやサイズのカスタマイズ、滑らかな状態管理とチェックアウト体験に注力しています。",
    },
  },
  {
    id: "japanese",
    name: "日本語五十音",
    shortName: "日本語五十音",
    icon: "app_icons/日本語五十音.png",
    playStore: "https://play.google.com/store/apps/details?id=chen.example.lee.jppractice",
    platform: {
      zh: "Android App",
      en: "Android App",
      ja: "Android アプリ",
    },
    tagline: {
      zh: "日語平片假名學習與發音練習",
      en: "Japanese Kana learning & review",
      ja: "日本語五十音の学習・復習アプリ",
    },
    highlight: {
      zh: "Clean Architecture · 本地化學習",
      en: "Clean Architecture · Localized",
      ja: "Clean Architecture · 学習支援",
    },
    tech: ["Kotlin", "Jetpack Compose", "Coroutines", "Clean Architecture", "MVVM", "Room"],
    screenshots: [
      {
        src: "app_screen/JPractice_1.webp?v=2",
        label: { zh: "五十音表", en: "Kana Chart", ja: "五十音表" },
      },
      {
        src: "app_screen/JPractice_2.webp?v=2",
        label: { zh: "練習設定", en: "Quiz Setup", ja: "練習設定" },
      },
      {
        src: "app_screen/JPractice_3.webp?v=2",
        label: { zh: "測驗練習", en: "Quiz", ja: "クイズ" },
      },
      {
        src: "app_screen/JPractice_4.webp?v=2",
        label: { zh: "單字庫", en: "Vocabulary", ja: "単語帳" },
      },
    ],
    desc: {
      zh: "專為日語初學者設計的五十音學習與複習 App。提供平假名、片假名對照與發音練習，介面簡潔直覺，採用 Clean Architecture 與 Jetpack Compose 實作。",
      en: "A localized Japanese Kana learning and review app built with Kotlin and Jetpack Compose, offering Hiragana/Katakana charts, pronunciation practice, and clean state management.",
      ja: "日本語初学者のための五十音学習・復習アプリ。平仮名・片仮名の対照表や発音練習をシンプルで直感的な UI で提供します。",
    },
  },
];

// ============================================================
// Locale / Region Auto-Detection
// Japan -> ja | Chinese-speaking regions -> zh | Others -> en
// ============================================================

const ZH_TIMEZONES = new Set([
  "Asia/Taipei",
  "Asia/Hong_Kong",
  "Asia/Macau",
  "Asia/Shanghai",
  "Asia/Chongqing",
  "Asia/Harbin",
  "Asia/Urumqi",
]);

function detectDefaultLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];

  const primary = (candidates[0] || "").toLowerCase();
  if (primary === "ja" || primary.startsWith("ja-") || primary.endsWith("-jp")) {
    return "ja";
  }
  if (
    primary === "zh" ||
    primary.startsWith("zh-") ||
    primary.endsWith("-tw") ||
    primary.endsWith("-hk") ||
    primary.endsWith("-mo") ||
    primary.endsWith("-cn")
  ) {
    return "zh";
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Tokyo") return "ja";
    if (ZH_TIMEZONES.has(tz)) return "zh";
  } catch {}

  return "en";
}

// ============================================================
// State
// ============================================================

let currentLang = detectDefaultLanguage();
let activeProjectIndex = 0;
let activeShotIndex = 0;

// ============================================================
// DOM References
// ============================================================

const appGrid = document.getElementById("appGrid");
const showcaseIcon = document.getElementById("showcaseIcon");
const showcasePlatform = document.getElementById("showcasePlatform");
const showcaseTagline = document.getElementById("showcaseTagline");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseGithub = document.getElementById("showcaseGithub");
const showcaseTech = document.getElementById("showcaseTech");
const showcaseScreenshot = document.getElementById("showcaseScreenshot");
const showcaseDesc = document.getElementById("showcaseDesc");
const showcaseHighlight = document.getElementById("showcaseHighlight");
const showcasePlayStore = document.getElementById("showcasePlayStore");
const pagerCount = document.getElementById("pagerCount");
const prevAppBtn = document.getElementById("prevAppBtn");
const nextAppBtn = document.getElementById("nextAppBtn");
const prevShotBtn = document.getElementById("prevShotBtn");
const nextShotBtn = document.getElementById("nextShotBtn");
const shotThumbs = document.getElementById("shotThumbs");
const screenshotTrigger = document.getElementById("screenshotTrigger");

// ============================================================
// Theme Toggle (per modern-web-guidance dark-mode-toggle)
// ============================================================

const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const themeToggleBtn = document.getElementById("themeToggle");
const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getStoredScheme() {
  try {
    const value = localStorage.getItem("color-scheme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyScheme(storedValue) {
  colorSchemeMeta.content = storedValue ?? "light dark";
}

function toggleTheme() {
  const systemScheme = darkMediaQuery.matches ? "dark" : "light";
  const renderedScheme = getStoredScheme() ?? systemScheme;
  const targetScheme = renderedScheme === "dark" ? "light" : "dark";

  if (targetScheme !== systemScheme) {
    try {
      localStorage.setItem("color-scheme", targetScheme);
    } catch {}
    applyScheme(targetScheme);
  } else {
    try {
      localStorage.removeItem("color-scheme");
    } catch {}
    applyScheme(null);
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", toggleTheme);
}

window.addEventListener("storage", (e) => {
  if (e.key === "color-scheme") {
    applyScheme(getStoredScheme());
  }
});

// ============================================================
// Phone Status Bar & Clock Widget
// ============================================================

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const timeStr = `${hh}:${mm}`;

  const statusTime = document.getElementById("statusTime");
  if (statusTime) statusTime.textContent = timeStr;

  const widgetTime = document.getElementById("widgetTime");
  if (widgetTime) widgetTime.textContent = timeStr;

  const widgetDate = document.getElementById("widgetDate");
  if (widgetDate) {
    const month = now.getMonth() + 1;
    const day = now.getDate();
    if (currentLang === "en") {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const weeks = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      widgetDate.textContent = `${weeks[now.getDay()]}, ${months[now.getMonth()]} ${day}`;
    } else if (currentLang === "ja") {
      const weeks = ["日", "月", "火", "水", "木", "金", "土"];
      widgetDate.textContent = `${month}月${day}日（${weeks[now.getDay()]}）`;
    } else {
      const weeks = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];
      widgetDate.textContent = `${month}月${day}日 ${weeks[now.getDay()]}`;
    }
  }
}

// ============================================================
// Render Phone Launcher Grid
// ============================================================

function renderAppGrid() {
  appGrid.innerHTML = "";
  projects.forEach((project, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "app-item" + (index === activeProjectIndex ? " active" : "");
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(index === activeProjectIndex));
    btn.dataset.index = String(index);

    btn.innerHTML = `
      <span class="app-icon-frame">
        <img src="${project.icon}" alt="${project.name}" class="app-icon-img" loading="lazy">
      </span>
      <span class="app-name">${project.shortName}</span>
    `;

    btn.addEventListener("click", () => selectProject(index));
    appGrid.appendChild(btn);
  });
}

// ============================================================
// Render Center Screenshot Stage & Right Details Column
// ============================================================

function selectProject(index, keepShotIndex = false) {
  const total = projects.length;
  activeProjectIndex = ((index % total) + total) % total;
  if (!keepShotIndex) activeShotIndex = 0;

  const project = projects[activeProjectIndex];

  appGrid.querySelectorAll(".app-item").forEach((el, idx) => {
    const isActive = idx === activeProjectIndex;
    el.classList.toggle("active", isActive);
    el.setAttribute("aria-selected", String(isActive));
  });

  showcaseIcon.src = project.icon;
  showcaseIcon.alt = project.name;
  showcasePlatform.textContent = project.platform[currentLang];
  showcaseTagline.textContent = project.tagline[currentLang];
  showcaseTitle.textContent = project.name;
  if (showcaseGithub) {
    if (project.github) {
      showcaseGithub.href = project.github;
      showcaseGithub.classList.remove("hidden");
    } else {
      showcaseGithub.removeAttribute("href");
      showcaseGithub.classList.add("hidden");
    }
  }
  pagerCount.textContent = `${activeProjectIndex + 1} / ${total}`;

  showcaseTech.innerHTML = project.tech
    .map((tag) => `<span class="tech-tag">${tag}</span>`)
    .join("");

  showcaseDesc.textContent = project.desc[currentLang];
  showcaseHighlight.textContent = project.highlight[currentLang];

  if (showcasePlayStore) {
    if (project.playStore) {
      showcasePlayStore.href = project.playStore;
      showcasePlayStore.classList.remove("hidden");
    } else {
      showcasePlayStore.removeAttribute("href");
      showcasePlayStore.classList.add("hidden");
    }
  }

  renderScreenshots(project);
}

function renderScreenshots(project) {
  const shots = project.screenshots;
  if (activeShotIndex >= shots.length) activeShotIndex = 0;
  const activeShot = shots[activeShotIndex];

  showcaseScreenshot.classList.add("is-switching");
  const nextSrc = activeShot.src;
  const nextAlt = `${project.name} — ${activeShot.label[currentLang]}`;

  showcaseScreenshot.onload = () => {
    showcaseScreenshot.classList.remove("is-switching");
  };
  showcaseScreenshot.src = nextSrc;
  showcaseScreenshot.alt = nextAlt;
  if (showcaseScreenshot.complete) {
    showcaseScreenshot.classList.remove("is-switching");
  }

  const hasMultiple = shots.length > 1;
  prevShotBtn.classList.toggle("hidden", !hasMultiple);
  nextShotBtn.classList.toggle("hidden", !hasMultiple);

  shotThumbs.innerHTML = "";
  if (hasMultiple) {
    shots.forEach((shot, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "shot-thumb-btn" + (idx === activeShotIndex ? " active" : "");
      tab.setAttribute("aria-selected", String(idx === activeShotIndex));
      tab.textContent = shot.label[currentLang];
      tab.addEventListener("click", () => {
        activeShotIndex = idx;
        renderScreenshots(project);
      });
      shotThumbs.appendChild(tab);
    });
  }
}

prevAppBtn.addEventListener("click", () => selectProject(activeProjectIndex - 1));
nextAppBtn.addEventListener("click", () => selectProject(activeProjectIndex + 1));

prevShotBtn.addEventListener("click", () => {
  const shots = projects[activeProjectIndex].screenshots;
  activeShotIndex = (activeShotIndex - 1 + shots.length) % shots.length;
  renderScreenshots(projects[activeProjectIndex]);
});

nextShotBtn.addEventListener("click", () => {
  const shots = projects[activeProjectIndex].screenshots;
  activeShotIndex = (activeShotIndex + 1) % shots.length;
  renderScreenshots(projects[activeProjectIndex]);
});

document.addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowLeft") {
    selectProject(activeProjectIndex - 1);
  } else if (e.key === "ArrowRight") {
    selectProject(activeProjectIndex + 1);
  }
});

// ============================================================
// Language Switcher
// ============================================================

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;

  const htmlLangMap = { zh: "zh-TW", en: "en", ja: "ja" };
  document.documentElement.lang = htmlLangMap[lang];

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const t = translations[lang];
  const textBindings = [
    "profileTitle",
    "profileBio",
    "launcherHint",
    "overviewLabel",
    "techLabel",
    "stageHint",
    "githubBtnText",
  ];

  textBindings.forEach((id) => {
    const el = document.getElementById(id);
    if (el && t[id]) el.textContent = t[id];
  });

  updateClock();
  selectProject(activeProjectIndex, true);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

// ============================================================
// Native Dialogs + Light-Dismiss Fallback (Safari)
// ============================================================

function attachClosedByFallback(dialog) {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!isInside) dialog.close();
  });
}

const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");

if (lightboxModal) {
  attachClosedByFallback(lightboxModal);
  if (screenshotTrigger) {
    screenshotTrigger.addEventListener("click", () => {
      const project = projects[activeProjectIndex];
      const shot = project.screenshots[activeShotIndex];
      lightboxImg.src = shot.src;
      lightboxImg.alt = `${project.name} — ${shot.label[currentLang]}`;
      lightboxCaption.textContent = `${project.name} · ${shot.label[currentLang]}`;
      lightboxModal.showModal();
    });
  }
  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener("click", () => lightboxModal.close());
  }
}

// ============================================================
// Init
// ============================================================

renderAppGrid();
setLanguage(currentLang);
setInterval(updateClock, 30000);
