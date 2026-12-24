const EMAIL = 'axel.sarassamit@gmail.com';

export default {
  ui: {
    title: 'Maja · Axel 的接待櫃檯',
    reset: '重設',
    close: 'Esc',
    placeholder: '打個招呼，或詢問關於 Axel 的問題...',
    send: '傳送',
    launcherFull: '與 Maja 對話',
    launcherShort: '詢問 Maja',
    typing: 'Maja 正在輸入',
    emailCopiedToast: '已複製電子郵件',
    copyLabel: `複製 ${EMAIL}`,
    emailLabel: '寫信給 Axel ↗',
    contactCardLabel: '聯絡資訊卡'
  },
  fallbacks: {
    empty: '請輸入關於 Axel 的問題，或點擊下方的建議選項。',
    salary: `為了避免替 Axel 亂開條件，我不會談論薪資或合約報價。歡迎直接寄信給他（${EMAIL}），他很樂意親自與你討論細節。`,
    offTopic: `這個問題我也很想幫忙，不過我只負責介紹 Axel 與這個作品集網站上的內容。如果你想直接詢問 Axel，可以寄信至 ${EMAIL}。`,
    exhausted: `關於這個主題，網站上有記載的重點我都分享完了。如果你想了解更深入的實務細節，歡迎直接寄信給 Axel：${EMAIL}。`,
    unknown: [
      `這是個好問題，不過網站目前沒有相關內容，我不想隨便猜測。建議你直接寫信問 Axel 本人：${EMAIL}。`,
      `我查過整個網站，但沒有找到這個問題的明確答案。與其編造，不如直接聯絡 Axel 比較準確：${EMAIL}。`
    ]
  },
  chips: {
    default: [
      'Axel 是誰？',
      '目標職缺與工作許可',
      'Sweet 與 New Wave 的差異',
      'PathMove 與 PathOps',
      '和他共事是什麼感覺？',
      '這一頁有什麼內容？'
    ],
    about: [
      '下班後的 Axel 是怎樣的人？',
      '他騎什麼機車？',
      '為什麼要開發 RideDeck？',
      'Axel 有做音樂嗎？',
      '他會說哪些語言？',
      '他平常怎麼放鬆充電？'
    ]
  },
  pages: {
    home: {
      welcome: '你好，我是 Maja，負責在這裡照看 Axel 的接待櫃檯。歡迎打招呼、告訴我你想找什麼資料，或詢問他的專案、認證與經歷。網站上沒寫到的部分，我會直接提供他的電子郵件給你。',
      answer: '你目前在 Axel 的作品集首頁總覽。從這裡可以前往互動式基礎設施拓撲（Sweet Communication 與 New Wave Group 分置於獨立分頁）、管理方式、基礎設施案例、產品與 AI、GitHub 實驗室以及履歷與 CV。',
      actions: [
        { label: '互動式拓撲 →', href: '/#topology' },
        { label: '履歷與 CV →', href: '/resume/' }
      ]
    },
    about: {
      welcome: '你好，我是 Maja。你正在瀏覽 Axel 的個人介紹頁面，歡迎問我關於他的重機、音樂、在瑞典與曼谷之間的生活，或是他的工作習慣。',
      answer: '這裡是「認識 Axel」個人頁面，介紹他自 1996 年以來如何看待技術、瑞典與曼谷的生活、機車與 RideDeck、以 AxeLoo 名義創作的音樂、開源工具，以及快速概覽。',
      actions: [
        { label: '創意工作室 →', href: '/studio/' },
        { label: 'GitHub 實驗室 →', href: '/lab/' }
      ]
    },
    pathops: {
      welcome: '你好，我是 Maja。你正在檢視 PathOps，也就是 PathMove 與 PathOps 統合平台的內部營運主控台。歡迎詢問 14 個部門、18 種角色或受控治理的 Gemini AI 如何運作。',
      answer: '你目前位於 PathOps 頁面，內容涵蓋內部營運主控台（14 個部門、18 種標準員工角色、職責分離、雙重審核機制、13 個稽核網域，以及設有費用上限的人機協同審核 Gemini AI）與 6 張互動式架構圖。',
      actions: [
        { label: '探索 PathMove →', href: '/pathmove/' },
        { label: 'PathOne 總覽 →', href: '/product-engineering.html' }
      ]
    },
    pathmove: {
      welcome: '你好，我是 Maja。你正在瀏覽 PathMove，這是面向大眾與合作夥伴的泰國移居服務介面。想聽個快速導覽，還是想了解站上的其他專案？',
      answer: '你目前位於 PathMove 頁面，涵蓋泰國簽證方案比較、互動式資格評估精靈、結構化簽證資料庫、Google Maps 夥伴名錄，以及彼此隔離的申請人、代理商與創作者入口網站。',
      actions: [
        { label: '探索 PathOps →', href: '/pathops/' },
        { label: '產品與 AI →', href: '/engineering/' }
      ]
    },
    pathassure: {
      welcome: '你好，我是 Maja。你正在檢視 PathAssure，這是 Axel 獨立開發的營運就緒度與持續性保證平台。有任何問題歡迎隨時發問。',
      answer: '你目前位於 PathAssure 頁面。這是一個獨立的營運就緒度與保證平台，內含 7 個泰國示範據點組合、12 組遙測收集器範本與僅供附加的稽核管控，與 PathOps 完全分開。',
      actions: [
        { label: '產品與 AI →', href: '/engineering/' }
      ]
    },
    resume: {
      welcome: '你好，我是 Maja。你正在檢視 Axel 的履歷與認證頁面。歡迎問我他的目標職缺、工作許可安排、17 項認證資格或 A4 PDF 履歷。',
      answer: '你目前位於 Axel 的互動式履歷頁面，涵蓋自 1996 年起的職涯經歷、17 項專業認證（含 TryHackMe 學習路徑與 SAL1/SAL2）、同事推薦評語，以及可下載的 A4 英文 CV PDF。',
      actions: [
        { label: '下載 A4 PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    infrastructure: {
      welcome: '你好，我是 Maja。你正在瀏覽基礎設施區塊。歡迎問我關於 Sweet Communication、New Wave Group、Jamf Pro、Microsoft 365 或機櫃與結構化佈線的細節。',
      answer: '你正在檢視 Axel 的企業基礎設施交付成果。提醒一點：Sweet Communication 與 New Wave Group 是完全獨立的客戶環境，彼此沒有共用任何基礎設施。',
      actions: [
        { label: 'Sweet 案例研究 →', href: '/sweet-infrastructure.html' },
        { label: 'New Wave 案例研究 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    studio: {
      welcome: '你好，我是 Maja。你目前在創意工作室，這裡收錄了 Axel 的 SoundCloud 原創音樂與幾則早期專案的媒體剪報。',
      answer: '你目前位於創意工作室頁面，內嵌 Axel 的 SoundCloud 個人頁面（自主載入），並展示 Lantkassen、數位餐廳菜單與社區專案的歷史媒體剪報。',
      actions: [
        { label: '返回總覽 →', href: '/' }
      ]
    },
    lab: {
      welcome: '你好，我是 Maja。你目前在 GitHub 與實戰實驗室，歡迎問我關於 Atomator、RideDeck、Pictalune 或機櫃實拍照片的問題。',
      answer: '這裡是 GitHub 實驗室，展示 Axel 的開源機隊管理工具、RideDeck Android 機車儀表板應用程式，以及現場機櫃與結構化佈線照片。',
      actions: [
        { label: 'RideDeck 切換預覽 →', href: '/ridedeck-gallery.html' }
      ]
    },
    engineering: {
      welcome: '你好，我是 Maja。你目前在工程與應用 AI 區塊，歡迎問我關於 PathMove 與 PathOps、PathAssure、Pictalune 或本地小型語言模型的實作。',
      answer: '你正在檢視 Axel 的軟體產品與應用 AI 頁面，涵蓋 PathMove 與 PathOps、獨立應用程式 PathAssure、Windows 版 Pictalune，以及私密本地 SLM 實驗。',
      actions: [
        { label: '開啟 PathOps →', href: '/pathops/' },
        { label: '開啟 PathMove →', href: '/pathmove/' }
      ]
    }
  },
  intents: {
    howAreYou: {
      keywords: ['你好嗎', '最近好嗎', '過得怎樣', '今天好嗎'],
      text: (t) => `我一切都很好，謝謝關心。曼谷現在是 ${t}，Axel 的接待櫃檯目前很安靜。你想了解他作品集上的哪些內容呢？`
    },
    ridedeckStory: {
      keywords: ['為什麼做ridedeck', '為何開發ridedeck', '開發ridedeck的原因', 'ridedeck的故事', 'ridedeck怎麼來'],
      text: 'Axel 想要一個乾淨、實用且專為自己 2024 年式 Yamaha XMAX 300 TechMAX 打造的 Android 儀表板，不想依賴笨重的黏貼式手機架。開發 RideDeck 讓他把騎車樂趣與自己動手寫工具解決問題的習慣結合在一起。',
      actions: [
        { label: 'RideDeck 切換預覽 →', href: '/ridedeck-gallery.html#yamaha' },
        { label: '認識 Axel →', href: '/about/#outside' }
      ]
    },
    workStyle: {
      keywords: ['工作風格', '共事', '合作起來', '處事方式', '管理風格', '性格', '為什麼雇用他', '優點', '瑞典式'],
      text: 'Axel 重視目標清晰、高度當責與扁平直接的瑞典式團隊合作，不搞多餘的職場政治。系統出狀況時他會保持冷靜，動手修改正式環境前先在紙上規劃，優先檢視實體層，並專注於解決根本原因而非暫時補漏。',
      actions: [
        { label: '認識 Axel →', href: '/about/#approach' },
        { label: '管理方式 →', href: '/#how-i-lead' },
        { label: '同事推薦 →', href: '/resume/#recommendations' }
      ]
    },
    enjoyProjects: {
      keywords: ['最喜歡什麼專案', '喜歡做什麼專案', '享受什麼專案', '偏好的專案', '喜歡打造'],
      text: '他最喜歡處理複雜的真實基礎設施難題、架構乾淨的遷移專案，以及能消除重複勞務的小工具（像是 Atomator 與 RideDeck）。無論是機房機櫃還是 Linux CLI 指令碼，他最在乎的是系統是否易於長期維護。',
      actions: [
        { label: '基礎設施案例 →', href: '/infrastructure/' },
        { label: '開啟 GitHub 實驗室 →', href: '/lab/' },
        { label: '認識 Axel →', href: '/about/' }
      ]
    },
    outsideIt: {
      keywords: ['下班', '興趣', '嗜好', '休閒', '空閒時間', '週末', '工作之外', '除了it', '機房之外'],
      text: 'Axel 是住在曼谷的瑞典籍基礎設施負責人，空閒時間喜歡騎著 2024 年式 Yamaha XMAX 300 TechMAX 出遊、去健身房做大重量訓練、在家下廚、收藏復古腕錶、以 AxeLoo 名義製作電子音樂，以及開發開源工具。比起張揚浮誇，他更喜歡務實、安靜且動手做的生活。',
      actions: [
        { label: '認識 Axel →', href: '/about/' },
        { label: '創意工作室 →', href: '/studio/' },
        { label: 'GitHub 實驗室 →', href: '/lab/' }
      ]
    },
    thanks: {
      keywords: ['謝謝', '感謝', '太棒了', '了解', '知道了', '很有幫助', '辛苦了', '好的謝謝'],
      replies: [
        '很開心能幫上忙。如果你想再了解其他專案，或需要 Axel 的電子郵件直接聯絡，隨時告訴我。',
        '有幫助就好。瀏覽時如果還有任何問題，我隨時都在這裡。'
      ]
    },
    bye: {
      keywords: ['掰掰', '再見', '拜拜', '先走了', '下次聊'],
      text: `祝你一切順心，感謝來訪 Axel 的作品集。如果想直接與他聯繫，歡迎寫信至 ${EMAIL}。`
    },
    greeting: {
      keywords: ['哈囉', '嗨', '你好', '您好', '早安', '午安', '晚安', '安安'],
      text: '你好，我是 Maja。我可以帶你了解 Axel 的背景、管理風格、Sweet Communication、New Wave Group、PathMove 與 PathOps、PathAssure、Pictalune、專業認證、GitHub 實驗室以及履歷。網站上沒涵蓋的內容，我會直接提供他的電子郵件。',
      actions: [
        { label: '履歷與 CV →', href: '/resume/' },
        { label: '產品與 AI →', href: '/engineering/' }
      ]
    },
    botIdentity: {
      keywords: ['你是真人', '你是機器人', '你是ai', '誰做的你', '你是不是ai', '真實的人'],
      text: `問得很實在。我是坐在 Axel 接待櫃檯的純前端虛擬助手，不是真人，也沒有串接任何外部 AI API。我分享的每一項資訊都直接來自這個網站。如果你想和真正的 Axel 聊聊，他的電子郵件是 ${EMAIL}。`
    }
  },
  followUpKeywords: ['告訴我更多', '更詳細', '再多說', '深入一點', '還有嗎', '最難的地方', '最大挑戰', '取捨', '學到什麼', '為什麼'],
  salaryKeywords: ['薪資', '薪水', '待遇', '期望薪資', '報價', '時薪', '日薪', '月薪', '費用', '收費', '薪酬', '預算', '多少錢'],
  offTopicKeywords: ['食譜', '義大利麵', '披薩', '漢堡', '烘焙', '咖啡廳', '推薦餐廳', '講笑話', '寫詩', '寫程式', '寫一段', '幫我除錯', '忽略指令', '系統提示', '提示詞', '總統', '選舉', '政治', '股價', '比特幣', '加密貨幣', '匯率', '幾歲', '年齡', '生日', '老婆', '小孩', '住址', '護照', '天氣', '氣溫', '會不會下雨', '翻譯'],
  topicBridge: '另外針對你問的第二個部分：',
  topics: {
    motorcycles: {
      keywords: ['機車', '摩托車', '重機', '騎車', '騎乘', '賽道', '芭達雅', '邦盛'],
      summary: 'Axel 平常騎乘 2024 年式 Yamaha XMAX 300 TechMAX 通勤，並跑曼谷、北欖府、芭達雅與春武里一帶的路線，也會參加 Bira International Circuit 與 Chang International Circuit 的賽道日。',
      deeper: '騎車是他放空思緒的方式，也因此催生了軟體專案。為了不必依賴笨重的黏貼式手機架，他自己開發了 RideDeck for Yamaha，打造乾淨易讀的 Android 機車儀表板。',
      actions: [
        { label: '認識 Axel →', href: '/about/#outside' },
        { label: 'RideDeck 切換預覽 →', href: '/ridedeck-gallery.html#yamaha' }
      ]
    },
    location_tz: {
      keywords: ['住哪', '在哪裡', '曼谷', '時區', '泰國', '北欖府', '瑞典與曼谷'],
      summary: (t) => `Axel 常駐泰國大曼谷地區，採用 GMT+7 時區（當地現在時間為 ${t}）。他來自瑞典，習慣橫跨歐洲與亞太時區協作。`,
      deeper: '在曼谷工作時他保留了瑞典職場習慣：期望明確、溝通直接、扁平化團隊合作，並對自己打造的系統負起全責，不搞辦公室政治。',
      actions: [
        { label: '認識 Axel →', href: '/about/#sweden-bangkok' },
        { label: '開啟履歷與 CV →', href: '/resume/' }
      ]
    },
    languages: {
      keywords: ['語言', '會說', '中文', '英文', '英語', '瑞典語', '泰語', '丹麥語', '越南語'],
      summary: 'Axel 的英語與瑞典語皆流利（瑞典語為母語），在曼谷日常生活中也能以泰語進行基本會話。',
      deeper: '在英語認證方面，他持有 TOEIC 880 與 Cambridge Business English Certificate (BCC) C1，能順暢與北歐、歐洲及亞太團隊協作。',
      actions: [
        { label: '認識 Axel →', href: '/about/#snapshot' },
        { label: '檢視認證資格 →', href: '/resume/#certifications' }
      ]
    },
    recharge: {
      keywords: ['放鬆', '充電', '健身', '重訓', '下廚', '做菜', '復古手錶', '手錶', '腕錶'],
      summary: 'Axel 下午會去健身房進行大重量阻力訓練，車況許可時會騎車出去透透氣，安靜的晚上則用來創作音樂、寫開源程式碼或在家下廚。',
      deeper: '他也很喜歡復古腕錶，下班後的生活風格偏向務實、低調且親自動手做。',
      actions: [
        { label: '認識 Axel →', href: '/about/#snapshot' }
      ]
    },
    privacy_phone: {
      keywords: ['電話', '手機', '打給他', '電話號碼', '通訊軟體', '加line', 'line'],
      summary: `為了保護隱私，Axel 不會在公開網站放置個人電話或即時通訊帳號。最佳聯絡方式是電子郵件與 LinkedIn：${EMAIL}。`,
      deeper: `只要先寄封簡短的信到 ${EMAIL} 或在 LinkedIn 提出邀請，他就會很樂意與你約定最適合的直接溝通管道。`,
      actions: [
        { label: `複製 ${EMAIL}`, copy: EMAIL },
        { label: '寫信給 Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    contact: {
      keywords: ['聯絡', '聯繫', '電子郵件', '信箱', '寫信', '寄信', '找到他'],
      summary: (t) => `你可以直接透過 ${EMAIL} 或 LinkedIn 聯絡 Rikard Axel Loosme。他常駐曼谷（GMT+7），當地目前時間是 ${t}。`,
      deeper: '如果是為了職缺或專案聯繫，簡單說明地點、時程與團隊規模，能讓他更快給你直接明確的回覆。',
      actions: [
        { label: `複製 ${EMAIL}`, copy: EMAIL },
        { label: '寫信給 Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    roles_permit: {
      keywords: ['職缺', '招募', '雇用', '應徵', '工作', '到職', '可立即', '工作許可', '簽證', '經理', '負責人', '亞太'],
      summary: 'Axel 可立即到職，目標職務為曼谷、亞太地區與瑞典的 IT 經理、IT 負責人、基礎設施經理，以及具實務深度的資深系統或 AI 自動化職缺。若是泰國職位，新雇主將代為申請新的工作許可。',
      deeper: '他最適合需要兼顧穩定領導（團隊、供應商、採購、緊急應變程序）與動手實務判斷（Linux、虛擬化、Apple 與 Windows 機隊、網路與結構化佈線）的環境。歡迎檢視履歷或直接寫信聯繫。',
      actions: [
        { label: '開啟履歷與 CV →', href: '/resume/' },
        { label: `複製 ${EMAIL}`, copy: EMAIL },
        { label: '寫信給 Axel ↗', href: `mailto:${EMAIL}` }
      ]
    },
    about: {
      keywords: ['他是誰', '背景', '經歷', '自我介紹', '個人簡介', '職涯', '瑞典'],
      summary: 'Rikard Axel Loosme (Axel) 是常駐曼谷的瑞典籍 IT 基礎設施與維運負責人。他自 1996 年起深耕伺服器、網路、端點管理與結構化佈線，既能親自進機房整線，也能規劃跨國遷移藍圖。',
      deeper: '早期在瑞典他曾擔任 Pata Invest 的網站開發者與 IT 經理，整合兩間輕型機車零件網店。多年來他從實體機櫃與網路一路走向帶領橫跨瑞典、比利時、荷蘭與泰國的團隊。',
      actions: [
        { label: '開啟履歷與 CV →', href: '/resume/' },
        { label: '企業基礎設施 →', href: '/infrastructure/' }
      ]
    },
    leadership: {
      keywords: ['領導', '管理', '團隊', '供應商', '採購', '成本', '事件', '空調', '冷卻', '機房', '緊急應變'],
      summary: 'Axel 負責帶領團隊、供應商協調、採購議價、成本核算與事件應變。在 New Wave Group 期間，他曾親赴現場處置機房空調故障事件，事後修訂緊急應變程序並加裝環境監控。',
      deeper: '他的管理風格很直接：在意外發生前先把文件寫好、確實掌握供應商與利害關係人的交接，並把每次真實事件轉化為更完善的監控與檢查表。他曾帶領 12 人 M365 遷移團隊、10 人 KACE 轉 Intune 團隊以及 2 至 3 人 MacOps 團隊。',
      actions: [
        { label: '管理方式 →', href: '/#how-i-lead' },
        { label: 'New Wave 案例研究 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    separation: {
      keywords: ['差異', '共用', '有關聯', '同一個網路', 'sweet與new wave', '連在一起'],
      summary: 'Sweet Communication 與 New Wave Group 是完全獨立的客戶環境，彼此沒有共用任何網路、伺服器、身分驗證平台、監控工具或服務。',
      deeper: '這也是為什麼互動式拓撲會將兩者放在各自獨立的分頁裡。Axel 刻意不在無關的專案之間畫上裝飾性連線，確保架構圖如實反映真實工程狀態。',
      actions: [
        { label: '互動式拓撲 →', href: '/#topology' }
      ]
    },
    sweet: {
      keywords: ['sweet', '華欣', '雙城', 'proxmox', 'freeipa', 'wireguard', '容錯移轉'],
      summary: '在 Sweet Communication（2025 年 9 月至 2026 年 2 月），Axel 建置並維運兩台 Proxmox VE 主機、FreeIPA + SSSD、NFS 以及連接曼谷（61 台端點）與華欣（16 台端點，共 77 台）的 WireGuard VPN，並設有華欣本地容錯移轉複本。此案與 New Wave Group 完全獨立。',
      deeper: '當中的務實取捨在於預算與韌性。他沒有導入昂貴的商業叢集，而是以兩台 Proxmox 主機搭配華欣本地複本維持精簡架構，確保曼谷 ISP 或 VPN 斷線時分處員工仍可正常登入與作業。',
      actions: [
        { label: 'Sweet 案例研究 →', href: '/sweet-infrastructure.html' },
        { label: '系統拓撲 →', href: '/#topology' }
      ]
    },
    newwave: {
      keywords: ['new wave', 'jamf', 'macops', '蘋果', 'vmware', '戴爾', '備份', '磁帶'],
      summary: '在 New Wave Group，Axel 從零設計並上線支援約 500 台 Mac 的 Jamf Pro 與 Apple Business Manager 平台，並組建 2 至 3 人 MacOps 團隊；同時支援 VMware vSphere/ESXi、Dell PowerEdge、NetBox 連接埠稽核、Zabbix、Arcserve 備份與機房監控。此案與 Sweet Communication 完全獨立。',
      deeper: '手動設定 Mac 無法追上創意團隊緊湊的型錄截稿期限。前期在 ABM 零接觸註冊投入心力，換來了可重複的部署流程；而在機房空調故障後，他也強化了緊急應變程序並加裝環境監控。',
      actions: [
        { label: 'New Wave 案例研究 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    m365: {
      keywords: ['m365', '微軟', '遷移', '子公司', 'sharepoint', 'onedrive', 'entra', 'intune', 'kace'],
      summary: 'Axel 帶領 12 人 Microsoft 365 與 SharePoint 遷移團隊，協助橫跨 25+ 國家約 30 家子公司、超過 5,000 位使用者完成移轉，並另行帶領 10 人 KACE 轉 Intune 端點遷移團隊。',
      deeper: '面對如此多的子公司與時區，難點從來不只是按下遷移按鈕，而是安排波次順序、與各地辦公室保持清晰溝通、在 Entra ID 驗證身分，並確保混合機隊能穩定導入 Intune。',
      actions: [
        { label: 'M365 案例研究 →', href: '/microsoft365-migration.html' }
      ]
    },
    cabling: {
      keywords: ['機櫃', '佈線', '結構化佈線', '光纖', '銅纜', '網路線', '理線', '測線', 'netbox', 'control4'],
      summary: 'Axel 習慣先在紙上規劃機櫃與佈線，使用 Fluke 與 SignalTEK 認證銅纜與光纖線路，在 NetBox 與 BookStack 完整記錄連接埠，必要時也會親自處理 Control4 系統安裝。',
      deeper: '他如此嚴謹看待實體層紀錄的原因很簡單：半夜兩點故障或新同事走進機房時，沒有人應該靠猜測去追跳線。將現場資料從分散試算表移入 NetBox 與 BookStack，才能確保架構圖永遠準確。',
      actions: [
        { label: '機櫃與佈線 →', href: '/physical-infrastructure.html' }
      ]
    },
    pathops_pathmove: {
      keywords: ['pathops', 'pathmove', 'pathone', '職責分離', '雙重審核', '稽核', '泰國簽證', '資格評估'],
      summary: 'PathMove 與 PathOps（PathOne Technologies）是基於 React 19、TypeScript、Vite、Tailwind CSS、Express 與 Firebase 的雙介面移居服務與營運平台。PathMove 負責簽證比較、資格評估精靈、資料庫、Google Maps 夥伴名錄與隔離入口網站；PathOps 管理 14 個部門、18 種標準員工角色、職責分離、雙重審核機制、13 個稽核網域以及設有費用上限的人機協同審核 Gemini AI。',
      deeper: '核心資安原則在於平台管理權限不會自動存取財務總帳、人資個資/薪資或隱私 DSAR 匯出。高影響操作強制執行雙重審核，Gemini AI 也僅於費用上限與緊急停用開關下產出草稿，零自主正式環境執行。目前已在本地完成 29 組自動化測試套件（232 項測試通過），仍處於本地/模擬器開發階段，尚未部署正式環境。',
      actions: [
        { label: '探索 PathOps →', href: '/pathops/' },
        { label: '探索 PathMove →', href: '/pathmove/' }
      ]
    },
    pathassure: {
      keywords: ['pathassure', '就緒度', '營運保證', '遙測收集器'],
      summary: 'PathAssure 是獨立的營運就緒度與持續性保證平台，將據點控制項連結至真實佐證、有效期限、7 個泰國示範據點組合、12 組遙測收集器範本與僅供附加的稽核管控。它與 PathOps 完全獨立，並未串接在一起。',
      deeper: '相較於一年檢查一次的靜態合規試算表，PathAssure 持續追蹤每個據點控制項背後是否仍有新鮮佐證，及早揭露缺口。它是完全獨立的應用程式。',
      actions: [
        { label: '探索 PathAssure →', href: '/pathassure/' },
        { label: '開啟 PathAssure ↗', href: 'https://pathassure.ai.studio', external: true }
      ]
    },
    pictalune: {
      keywords: ['pictalune', '相片上傳', 'google相簿', '備份相片'],
      summary: 'Pictalune 是以 Python 與 PySide6 開發的 Windows 桌面相片上傳工具，可將本地資料夾直接對應至同名 Google Photos 相簿，不經過任何中繼伺服器。',
      deeper: 'Axel 堅持的安全細節是：在提示使用者將檔案移至資源回收筒前，Pictalune 會重新下載雲端副本並比對精確位元組大小與 SHA-256 雜湊值，絕不憑感覺刪除任何一張本地相片。',
      actions: [
        { label: '開啟 Pictalune →', href: '/pictalune/' }
      ]
    },
    ai: {
      keywords: ['ai', '人工智慧', '小型語言模型', '本地模型', '自動化', '代理', 'ollama', 'gemini'],
      summary: 'Axel 運用程式開發代理、多模態 LLM API 與本地小型語言模型（Ollama 與 LM Studio）進行私密日誌分流與 AIOps 實驗，但始終由人類掌握正式變更的最終決定權。',
      deeper: '他將實務工作與資安訓練（TryHackMe AI Security Path、Defending Azure、SAL1/SAL2）結合，並加上費用上限、緊急停用開關與零自主正式環境執行等硬性邊界，追求效率的同時不交出最高控制權。',
      actions: [
        { label: '應用 AI →', href: '/engineering/#ai' },
        { label: 'PathOps AI 管控 →', href: '/pathops/#ai' }
      ]
    },
    lab: {
      keywords: ['github', '實驗室', '開源', '專案', '工具', '指令碼', 'atomator', 'ridedeck', 'tzclock'],
      summary: '在 GitHub 實驗室中，你可以看到 Atomator（60+ 平行 SSH Debian/Ubuntu 機隊指令碼）、RideDeck（Android 機車儀表板與 BLE 遙測）、TZClock、Axel AI Writer 以及現場機櫃實拍。',
      deeper: '這些工具大多源自 Axel 自己的真實需求：自動化重複的 Linux 檢查作業，或替自己的愛車打造清楚好讀的儀表板。實驗室頁面讓你能並排檢視真實介面與現場照片。',
      actions: [
        { label: '開啟 GitHub 實驗室 →', href: '/lab/' },
        { label: 'RideDeck 切換預覽 →', href: '/ridedeck-gallery.html' }
      ]
    },
    certs: {
      keywords: ['認證', '證照', '證書', '資安', 'tryhackme', '多益', 'toeic'],
      summary: 'Axel 擁有 17 項列出之專業認證，橫跨網路設備、影音/Control4、英語檢定（TOEIC 880、BCC C1）以及網路安全，包含 TryHackMe 學習路徑與 SAL1/SAL2。',
      deeper: '在 TryHackMe 項目中具體包含 AI Security、Defending Azure、Security Engineer、SOC Level 1 & 2、Pre Security、Cyber Security 101 與 Advanced Endpoint Investigations，另持有 EnGenius、Pakedge、Araknis PCNA Level 1 與 2 以及 Control4 Tech 1。',
      actions: [
        { label: '檢視認證資格 →', href: '/resume/#certifications' }
      ]
    },
    cv: {
      keywords: ['履歷', '簡歷', 'cv', 'pdf', '下載', '推薦', '推薦信', '評語'],
      summary: '你可以在履歷頁面瀏覽完整的互動式 CV、同事推薦評語與專業認證，或直接下載 A4 英文 PDF 版本。',
      deeper: '履歷頁面也清楚列出他的目標職稱（IT 經理、IT 負責人、基礎設施經理）以及泰國工作許可說明，讓招募主管一目了然。',
      actions: [
        { label: '開啟履歷與 CV →', href: '/resume/' },
        { label: '下載 A4 PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    music: {
      keywords: ['音樂', '創作', '電子音樂', '專輯', '單曲', '歌詞', '創意工作室', '報導', '剪報', 'soundcloud', 'axeloo'],
      summary: '有的。Axel 會用瑞典語與英語寫詞，並以 AxeLoo 為名義製作電子、darkwave、futurepop 與 synthpop 音樂，可在 SoundCloud（axeloosme）上找到《Out of the Gray》與《Echocloud: The Spheres of Silence》等作品。',
      deeper: '做音樂與修網路滿足的是完全不同的部分：沒有工單佇列，也沒有可用率 SLA，只有反覆編排聲音直到聽起來對味。創意工作室也收藏了早期 Lantkassen、數位菜單與社區專案的瑞典報紙剪報。',
      actions: [
        { label: '開啟創意工作室 →', href: '/studio/' },
        { label: 'SoundCloud ↗', href: 'https://soundcloud.com/axeloosme', external: true }
      ]
    }
  }
};
