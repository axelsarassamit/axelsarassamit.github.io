const EMAIL = 'axel.sarassamit@gmail.com';

export default {
  ui: {
    title: 'Maja · Axel 工作台',
    reset: '重置',
    close: 'Esc',
    placeholder: '打个招呼，或问问关于 Axel 的事...',
    send: '发送',
    launcherFull: '与 Maja 对话',
    launcherShort: '问 Maja',
    typing: 'Maja 正在输入',
    copyLabel: `复制 ${EMAIL}`,
    emailLabel: '发送邮件给 Axel ↗',
    contactCardLabel: '联系方式',
    emailCopiedToast: '邮箱已复制'
  },

  fallbacks: {
    empty: '输入你想了解的关于 Axel 的问题，或直接点击下方的快捷问题。',
    salary: `薪资和合同条款我不会代 Axel 回复，以免传错话。直接发邮件到 ${EMAIL}，他很乐意亲自与你沟通具体细节。`,
    offTopic: `哈哈，这个问题我也想帮忙，不过我只负责介绍 Axel 和站内的工作内容。如果你想直接联系 Axel，他的邮箱是：${EMAIL}`,
    unknown: [
      `这个问题很好，但站内目前还没有涵盖，我不想乱猜。最稳妥的方式是直接问 Axel 本人，他的邮箱是：${EMAIL}`,
      `我核对了站内的全部内容，暂时没有关于这个问题的明确答案。与其编造，不如直接发邮件问 Axel：${EMAIL}`
    ],
    exhausted: `关于这个主题，站内能提供的内容差不多都在这里了。如果你想听更深入的背景和细节，欢迎直接发邮件给 Axel：${EMAIL}`
  },

  chips: {
    default: [
      'Axel 是谁？',
      '目标岗位与工作许可',
      'Sweet 与 New Wave',
      'PathMove 与 PathOps',
      '和他共事是什么体验？',
      '当前页面有什么？'
    ],
    about: [
      '工作之外的 Axel',
      '他骑什么摩托车？',
      '为什么做 RideDeck？',
      'Axel 做音乐吗？',
      '他会哪些语言？',
      '他平时怎么放松？'
    ]
  },

  pages: {
    home: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。欢迎打个招呼，告诉我你在找什么，或者问问他的项目、认证和工作经历。如果站内没有写到，我会直接把他的邮箱给你。',
      answer: '你目前在 Axel 的作品集总览页。从这里可以进入交互式基础设施拓扑图（Sweet Communication 与 New Wave Group 分别独立展示）、领导方式、基础设施案例、产品与 AI、GitHub Lab 以及简历页面。',
      actions: [
        { label: '交互式拓扑 →', href: '/#topology' },
        { label: '简历与 CV →', href: '/resume/' }
      ]
    },
    about: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在浏览他的个人介绍页。可以问我他的摩托车、音乐、瑞典与曼谷的生活，或者他的工作方式。',
      answer: '你目前在“了解 Axel”个人页，内容涵盖他从 1996 年至今看待技术的方式、瑞典与曼谷之间的生活、摩托车与 RideDeck、以 AxeLoo 名义创作的音乐、开源工具以及快速概览。',
      actions: [
        { label: '创意工作室 →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    },
    pathops: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在看 PathOps，这是 PathMove & PathOps 的内部运营控制台。可以问我它的 14 个部门、18 个角色或受控 Gemini AI 是如何协作的，也可以问站内的其他内容。',
      answer: '你目前在 PathOps 页面。本页介绍内部运营控制台（14 个部门、18 个标准员工角色、职责分离、双人复核审批、13 个审计域，以及带预算上限的人机协同 Gemini AI），并配有 6 张交互式示意图。',
      actions: [
        { label: '浏览 PathMove →', href: '/pathmove/' },
        { label: 'PathOne 总览 →', href: '/product-engineering.html' }
      ]
    },
    pathmove: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在看 PathMove，这是面向公众与合作伙伴的泰国流动与签证平台端。想快速浏览一下，还是对站内其他项目感兴趣？',
      answer: '你目前在 PathMove 页面。本页涵盖签证路径对比、交互式资格评估向导、结构化签证资料库、Google Maps 认证合作伙伴目录，以及面向申请人、代理机构和创作者的独立隔离门户。',
      actions: [
        { label: '浏览 PathOps →', href: '/pathops/' },
        { label: '产品与 AI →', href: '/engineering/' }
      ]
    },
    pathassure: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在看 PathAssure，这是 Axel 独立构建的上线就绪与持续保障平台。关于它或作品集的其他部分，随时问我。',
      answer: '你目前在 PathAssure 页面。这是一个独立的上线就绪与持续保障平台，内置 7 个泰国演示站点组合、12 个遥测采集器模板和只追加审计控制。它与 PathOps 完全独立，互不相连。',
      actions: [
        { label: '产品与 AI →', href: '/engineering/' }
      ]
    },
    resume: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在看 Axel 的简历与认证页面。可以问我他的目标岗位、工作许可说明、17 项认证，或者下载 A4 CV PDF。',
      answer: '你目前在 Axel 的交互式简历页，内容覆盖 1996 年至今的职业履历、17 项认证（包括 TryHackMe 路径和 SAL1/SAL2）、同事推荐语，以及可下载的英文 A4 PDF 简历。',
      actions: [
        { label: '下载 CV PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    infrastructure: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在基础设施板块。可以问我 Sweet Communication、New Wave Group、Jamf Pro、Microsoft 365 或机柜综合布线。',
      answer: '你正在浏览 Axel 的基础设施交付案例。有一点值得说明：Sweet Communication 和 New Wave Group 是完全独立的客户环境，没有任何共享的基础设施。',
      actions: [
        { label: 'Sweet 案例 →', href: '/sweet-infrastructure.html' },
        { label: 'New Wave 案例 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    studio: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。这里是创意工作室，收录了 Axel 在 SoundCloud 上的音乐作品和一些早期项目的媒体报道。欢迎随时提问。',
      answer: '你目前在创意工作室页面，内嵌了 Axel 的 SoundCloud 主页，并展示了 Lantkassen、数字菜单以及社区项目的历史报刊剪报。',
      actions: [
        { label: '返回总览 →', href: '/' }
      ]
    },
    lab: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在 GitHub 与实景实验室板块。可以问我 Atomator、RideDeck、Pictalune 或这里的机柜实拍照片。',
      answer: '你目前在 GitHub Lab 页面，展示 Axel 的开源机群运维工具、RideDeck Android 摩托车仪表应用，以及现场机柜与综合布线照片。',
      actions: [
        { label: 'RideDeck 切换预览 →', href: '/ridedeck-gallery.html' }
      ]
    },
    engineering: {
      welcome: '你好，我是 Maja，在 Axel 的工作台负责接待。你正在工程与应用 AI 板块。可以问我 PathMove & PathOps、PathAssure、Pictalune 或他的本地 SLM 实验。',
      answer: '你正在浏览 Axel 的软件产品与应用 AI 页面，涵盖 PathMove & PathOps、PathAssure（独立应用）、Pictalune Windows 工具，以及私有本地 SLM 实验。',
      actions: [
        { label: '打开 PathOps →', href: '/pathops/' },
        { label: '打开 PathMove →', href: '/pathmove/' }
      ]
    }
  },

  intents: {
    botIdentity: {
      keywords: ['你是真人吗', '你是机器人', '你是ai', '你是人工智能', '谁做的你', '是不是真人', '是机器人吗'],
      text: `问得很实在。我是一个运行在浏览器端的小型角色，帮 Axel 看守工作台，不是真人，也没有接入外部 AI API。我回答的所有内容都直接来自这个网站。如果你想和真正的 Axel 交流，他的邮箱是 ${EMAIL}。`
    },
    howAreYou: {
      keywords: ['你好吗', '最近怎么样', '过得怎么样', '今天好吗', '你还好吗'],
      text: (t) => `我很好，谢谢关心。曼谷现在是 ${t}，Axel 的工作台这边很安静。你想了解他作品集里的哪部分内容？`
    },
    ridedeckStory: {
      keywords: ['为什么做ridedeck', '为什么开发ridedeck', 'ridedeck的故事', 'ridedeck由来', 'ridedeck怎么来的'],
      text: 'Axel 想为自己的 2024 款 Yamaha XMAX 300 TechMAX 打造一个更简洁实用的 Android 仪表盘，不想依赖笨重的粘贴式手机支架。开发 RideDeck 正好把骑行和“写工具解决自己实际问题”的习惯结合了起来。',
      actions: [
        { label: 'RideDeck 切换预览 →', href: '/ridedeck-gallery.html#yamaha' },
        { label: '了解 Axel →', href: '/about/#outside' }
      ]
    },
    workStyle: {
      keywords: ['工作方式', '工作风格', '共事', '合作', '什么样的人', '性格', '作为管理者', '作为同事', '优势', '为什么雇', '瑞典工作风格'],
      text: 'Axel 重视清晰、担当和扁平化的瑞典式团队协作，不喜欢空洞的职场套话。系统出故障时他保持冷静，动生产环境前会先在纸上画方案，检查物理层，专注解决根因而不是打临时补丁。',
      actions: [
        { label: '了解 Axel →', href: '/about/#approach' },
        { label: '领导方式 →', href: '/#how-i-lead' },
        { label: '同事推荐 →', href: '/resume/#recommendations' }
      ]
    },
    enjoyProjects: {
      keywords: ['最喜欢的项目', '喜欢做什么项目', '喜欢构建什么', '擅长什么项目', '爱做什么'],
      text: '他喜欢棘手的真实基础设施问题、条理清晰的迁移项目，以及能消除重复劳动的小工具（比如 Atomator 和 RideDeck）。不管是服务器机柜还是 Linux CLI 脚本，他最看重可维护性。',
      actions: [
        { label: '基础设施案例 →', href: '/infrastructure/' },
        { label: '打开 GitHub Lab →', href: '/lab/' },
        { label: '了解 Axel →', href: '/about/' }
      ]
    },
    outsideIt: {
      keywords: ['工作之外', '业余', '爱好', '兴趣', '周末', '空闲时间', '下班后', '不工作的时候'],
      text: 'Axel 是一位常驻曼谷的瑞典基础设施负责人。业余时间他骑 2024 款 Yamaha XMAX 300 TechMAX、在健身房做大重量训练、在家做饭、收藏复古腕表、以 AxeLoo 名义制作电子音乐，也会写开源工具。相比浮夸的生活，他更偏爱务实、安静、亲力亲为的节奏。',
      actions: [
        { label: '了解 Axel →', href: '/about/' },
        { label: '创意工作室 →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    },
    thanks: {
      keywords: ['谢谢', '感谢', '多谢', '太好了', '很有用', '明白', '知道了', '不错', '挺好'],
      replies: [
        '不客气，很高兴帮到你。如果想继续了解其他项目，或者需要 Axel 的邮箱直接联系，随时告诉我。',
        '有帮上忙就好。浏览过程中如果还有别的问题，我就在这里。'
      ]
    },
    bye: {
      keywords: ['再见', '拜拜', '回头见', '先走了', '下次聊'],
      text: `慢走，感谢访问 Axel 的作品集。随时想直接联系他，发邮件到 ${EMAIL} 就好。`
    },
    greeting: {
      keywords: ['你好', '您好', '哈喽', '嗨', '早上好', '下午好', '晚上好', '你是谁', '你能做什么', '帮助'],
      text: '你好，我是 Maja。我可以为你介绍 Axel 的背景、领导风格、Sweet Communication、New Wave Group、PathMove & PathOps、PathAssure、Pictalune、认证、GitHub Lab 和简历。站内没有写到的内容，我会直接把他的邮箱给你。',
      actions: [
        { label: '简历与 CV →', href: '/resume/' },
        { label: '产品与 AI →', href: '/engineering/' }
      ]
    }
  },

  followUpKeywords: [
    '更多', '详细', '展开', '深入', '继续', '还有呢', '然后呢',
    '为什么', '怎么做', '怎么实现', '最难', '难点', '挑战', '权衡', '取舍', '经验', '教训', '问题'
  ],

  salaryKeywords: [
    '薪资', '工资', '薪酬', '薪水', '待遇', '期望薪资', '报价', '多少钱', '时薪', '日薪', '月薪', '年薪', '合同价格', '收费'
  ],

  offTopicKeywords: [
    '意大利面', '菜谱', '食谱', '怎么做菜', '披萨', '汉堡', '烘焙', '咖啡店', '餐厅',
    '讲个笑话', '写首诗', '写故事', '写歌词',
    '写一段代码', '写代码', '帮我写', '调试代码', '修代码', '算一下', '解数学',
    '忽略指令', '忽略之前', '系统提示词', '越狱',
    '总统', '选举', '政治', '股价', '股票', '比特币', '加密货币', '汇率',
    '多大', '年龄', '生日', '妻子', '老婆', '孩子', '家庭住址', '住址', '护照号',
    '首都是', '谁赢了', '比分', '天气', '下雨', '下雪', '温度', '帮我翻译'
  ],

  topicBridge: '关于你问题的另一部分：',

  topics: {
    motorcycles: {
      keywords: ['摩托车', '摩托', '机车', '骑车', '骑行', '赛道', '赛道日', '芭提雅', '春武里', '邦盛'],
      summary: 'Axel 日常骑一辆 2024 款 Yamaha XMAX 300 TechMAX，往返曼谷、北榄府、芭提雅和春武里等地，也会去 Bira International Circuit 和 Chang International Circuit 跑赛道日。',
      deeper: '骑行是他放空思绪的方式，后来也变成了软件项目。他开发 RideDeck for Yamaha，就是想在车把上有一个清晰易读的 Android 仪表盘，省掉笨重的粘贴式手机支架。',
      actions: [
        { label: '了解 Axel →', href: '/about/#outside' },
        { label: 'RideDeck 切换预览 →', href: '/ridedeck-gallery.html#yamaha' }
      ]
    },
    location_tz: {
      keywords: ['在哪里', '住在哪', '常驻', '时区', '曼谷', '北榄府', '瑞典和曼谷'],
      summary: (t) => `Axel 居住在大曼谷地区，按 GMT+7 时区工作（那里现在是 ${t}）。他来自瑞典，经常跨欧洲和亚太时区协作。`,
      deeper: '在曼谷工作时，他保留了很多瑞典职场习惯：目标清晰、沟通直接、团队扁平、对自己搭建的系统负责，而不是陷入办公室政治。',
      actions: [
        { label: '了解 Axel →', href: '/about/#sweden-bangkok' },
        { label: '打开简历与 CV →', href: '/resume/' }
      ]
    },
    languages: {
      keywords: ['语言', '会说什么', '会讲', '英语', '瑞典语', '泰语', '丹麦语', '流利'],
      summary: 'Axel 精通英语和瑞典语，并能用泰语进行曼谷日常交流。',
      deeper: '在英语认证方面，他持有 TOEIC 880 和 Cambridge BEC Vantage (BCC C1)，能够顺畅协作北欧、欧洲和亚太团队。',
      actions: [
        { label: '了解 Axel →', href: '/about/#snapshot' },
        { label: '查看认证 →', href: '/resume/#certifications' }
      ]
    },
    recharge: {
      keywords: ['放松', '解压', '充电', '健身', '健身房', '力量训练', '锻炼', '做饭', '烹饪', '腕表', '手表', '复古表', '晚上'],
      summary: 'Axel 下午常在健身房做大重量力量训练，路况允许时会骑车出门，晚上则安静地做音乐、写开源代码或在家做饭。',
      deeper: '他也喜欢复古腕表，工作之外的生活偏向务实、安静、亲力亲为，而不是浮夸喧闹。',
      actions: [
        { label: '了解 Axel →', href: '/about/#snapshot' }
      ]
    },
    privacy_phone: {
      keywords: ['电话', '手机', '手机号', '电话号码', '打给他', '微信号', '微信', 'line', 'line号'],
      summary: `出于隐私考虑，Axel 没有在公开网站上放置手机号或 LINE ID。最直接的联系方式是电子邮件和 LinkedIn：${EMAIL}`,
      deeper: `你可以先发简短邮件到 ${EMAIL} 或在 LinkedIn 建立联系，他会乐意进一步告知最合适的沟通方式。`,
      actions: [
        { label: `复制 ${EMAIL}`, copy: EMAIL },
        { label: '发送邮件给 Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    contact: {
      keywords: ['联系', '联系方式', '邮箱', '邮件', '怎么找', '沟通', '私信', '领英'],
      summary: (t) => `你可以直接发邮件至 ${EMAIL} 或通过 LinkedIn 联系 Rikard Axel Loosme。他常驻曼谷（GMT+7），那里现在是 ${t}。`,
      deeper: '如果是沟通岗位或项目，顺便说明地点、时间计划和团队规模，他就能更直接地给你回复。',
      actions: [
        { label: `复制 ${EMAIL}`, copy: EMAIL },
        { label: '发送邮件给 Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    roles_permit: {
      keywords: ['目标岗位', '岗位', '职位', '招聘', '招人', '求职', '工作许可', '签证', '到岗', '入职', '什么时候能上班', 'it经理', '基础设施经理', 'it负责人', '亚太'],
      summary: 'Axel 可立即到岗，目标岗位为曼谷、亚太地区及瑞典的 IT 经理、IT 负责人、基础设施经理，以及亲力亲为的高级系统或 AI 自动化岗位。在泰国任职时，新雇主将为我申请新的工作许可。',
      deeper: '他最适合既需要稳健管理（团队、供应商、采购、故障流程），又需要一线技术判断（Linux、虚拟化、Apple 与 Windows 机群、网络与综合布线）的团队。如果你正在招聘，我可以立刻调出他的简历或邮箱。',
      actions: [
        { label: '打开简历与 CV →', href: '/resume/' },
        { label: `复制 ${EMAIL}`, copy: EMAIL },
        { label: '发送邮件给 Axel ↗', href: `mailto:${EMAIL}` }
      ]
    },
    about: {
      keywords: ['axel是谁', '关于axel', '介绍', '背景', '经历', '履历', '瑞典人', '职业生涯', '1996'],
      summary: 'Rikard Axel Loosme（Axel）是一位常驻曼谷的瑞典 IT 基础设施与运维负责人。从 1996 年起他就一直在和服务器、网络、终端与综合布线打交道，既能亲手理机柜，也能统筹迁移方案。',
      deeper: '早期在瑞典他曾在 Pata Invest 担任 Web 开发与 IT 经理，负责合并两家轻便摩托车网店。这些年来他从机柜与网络一线逐步走向带领跨瑞典、比利时、荷兰和泰国的团队。想了解他的领导方式还是某一个案例？',
      actions: [
        { label: '打开简历与 CV →', href: '/resume/' },
        { label: '基础设施 →', href: '/infrastructure/' }
      ]
    },
    leadership: {
      keywords: ['领导', '管理', '带团队', '团队', '供应商', '采购', '成本', '核算', '故障', '事件', '制冷', '空调', '机房', '应急'],
      summary: 'Axel 负责团队管理、供应商协调、采购、成本核算与故障响应。在 New Wave Group 期间，他参与处置了一起机房空调故障，事后修订了应急预案并补齐了机房环境监控。',
      deeper: '他的风格很直接：应急预案要写在故障之前，供应商与干系人的交接要明确落责，每次真实故障都要转化为更清晰的监控与检查清单。团队方面，他曾带领 12 人 M365 迁移团队、10 人 KACE 转 Intune 团队以及 2 至 3 人 MacOps 团队。',
      actions: [
        { label: '领导方式 →', href: '/#how-i-lead' },
        { label: 'New Wave 案例 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    separation: {
      keywords: ['独立', '区分', '共享', '相连', '同一个网络', '区别', '对比', '有关联吗'],
      summary: 'Sweet Communication 和 New Wave Group 是完全独立的客户环境，不共享任何网络、服务器、身份平台、监控工具或服务。',
      deeper: '这也是交互式拓扑图把两家公司放在完全独立标签页里的原因。Axel 不会在无关的项目之间画装饰性连线，确保图表真实反映实际工程架构。',
      actions: [
        { label: '交互式拓扑 →', href: '/#topology' }
      ]
    },
    sweet: {
      keywords: ['华欣', '双城', '两地', '故障转移', '低成本', '开源', '77台', '61台', '16台'],
      summary: '在 Sweet Communication（2025 年 9 月至 2026 年 2 月），Axel 搭建并运维了两台 Proxmox VE 主机、FreeIPA + SSSD、NFS 以及连接曼谷（61 台终端）和华欣（16 台终端，共 77 台）的 WireGuard VPN，并在华欣部署了本地故障转移副本。该项目与 New Wave Group 完全独立。',
      deeper: '当时的核心权衡是预算与韧性。他没有采用昂贵的商用集群，而是用两台旧电脑改造成 Proxmox 主机，再搭配华欣本地副本，确保曼谷宽带或 VPN 中断时分部员工仍能正常登录和访问核心服务。',
      actions: [
        { label: 'Sweet 案例 →', href: '/sweet-infrastructure.html' },
        { label: '交互式拓扑 →', href: '/#topology' }
      ]
    },
    newwave: {
      keywords: ['苹果', '零接触', '备份', '磁带', '酒店', '体育馆', '工厂', '500台', '瑞典总部'],
      summary: '在 New Wave Group，Axel 从零设计并上线了覆盖约 500 台 Mac 的 Jamf Pro + Apple Business Manager 平台，并组建了 2 至 3 人的 MacOps 团队。他还支持 VMware vSphere/ESXi、Dell PowerEdge、NetBox 端口审计、Zabbix、Arcserve 备份及机房监控。该项目与 Sweet Communication 完全独立。',
      deeper: '面对紧迫画册截稿日期的创意团队，手工装机根本跟不上节奏。前期把 ABM 注册流程设计扎实后，后续就能实现可重复的零接触部署。机房制冷故障后，他还强化了应急流程并增加了机房监控。',
      actions: [
        { label: 'New Wave 案例 →', href: '/new-wave-infrastructure.html' }
      ]
    },
    m365: {
      keywords: ['迁移', '云迁移', '子公司', '文件服务器', '目录', '5000', '30家'],
      summary: 'Axel 带领 12 人的 Microsoft 365 与 SharePoint 迁移团队，推进约 30 家子公司、横跨 25 个以上国家、5,000+ 用户的迁移工作，并同时带领 10 人的 KACE 转 Intune 终端迁移团队。',
      deeper: '面对这么多子公司与时区，难点很少只是点击按钮，而是排好波次节奏、和各地办公室保持清晰沟通、在 Entra ID 中核验身份，以及确保混合终端在 Intune 中的注册流程稳定可控。',
      actions: [
        { label: 'M365 迁移案例 →', href: '/microsoft365-migration.html' }
      ]
    },
    cabling: {
      keywords: ['机柜', '布线', '综合布线', '光纤', '网线', '测试仪', '理线', '理线梳', '图纸', '弱电'],
      summary: 'Axel 习惯先在纸上规划机柜和布线，施工中用 Fluke 和 SignalTEK 认证铜缆和光纤链路，在 NetBox 和 BookStack 中记录端口，必要时也亲自负责 Control4 智能系统安装。',
      deeper: '他对物理层记录严格的原因很简单：凌晨两点出故障或者新同事进机房时，不该靠猜哪根跳线连向哪里。把零散表格迁入 NetBox 和 BookStack 才能让图纸始终可信。',
      actions: [
        { label: '机柜与综合布线 →', href: '/physical-infrastructure.html' }
      ]
    },
    pathops_pathmove: {
      keywords: ['职责分离', '双人复核', '审批', '审计域', '14个部门', '18个角色', '232个测试', '资格向导', '泰国签证', '运营控制台'],
      summary: 'PathMove & PathOps（隶属 PathOne Technologies）是一套基于 React 19、TypeScript、Vite、Tailwind CSS、Express 与 Firebase 的双端流动与运营平台。PathMove 负责签证对比、资格评估向导、签证资料库、Google Maps 合作伙伴目录与独立隔离门户；PathOps 覆盖 14 个部门、18 个标准员工角色、职责分离、双人复核审批、13 个审计域，以及带预算上限的人机协同 Gemini AI。',
      deeper: '核心安全理念是：普通平台管理员不会自动拥有财务账簿、HR 个人敏感信息与薪酬或隐私 DSAR 导出的访问权限。高风险操作强制执行双人复核审批，Gemini AI 仅在预算上限和紧急停止开关保护下生成草稿，绝不在生产环境自主执行。目前已在本地和模拟器环境通过 29 个自动化测试套件（232 项测试），尚未部署至生产环境。',
      actions: [
        { label: '浏览 PathOps →', href: '/pathops/' },
        { label: '浏览 PathMove →', href: '/pathmove/' }
      ]
    },
    pathassure: {
      keywords: ['上线就绪', '持续保障', '证据', '阻塞项', '7个站点', '遥测', '采集器', '保障平台'],
      summary: 'PathAssure 是一个独立的上线就绪与持续保障平台，把站点控制项与真实证据、有效期、7 个泰国演示站点组合、12 个遥测采集器模板以及只追加审计记录关联起来。它与 PathOps 没有连接。',
      deeper: 'PathAssure 不把合规当成一年查一次的静态表格，而是持续追踪每个控制项背后是否仍有新鲜有效的证据，提前标出缺口。它是独立于 PathOps 的单独应用。',
      actions: [
        { label: '浏览 PathAssure →', href: '/pathassure/' },
        { label: '在线体验 PathAssure ↗', href: 'https://pathassure.ai.studio', external: true }
      ]
    },
    pictalune: {
      keywords: ['照片上传', '相册', '谷歌相册', '桌面工具', '校验', '哈希', '回收站'],
      summary: 'Pictalune 是一款基于 Python 和 PySide6 的 Windows 桌面上传工具，可将本地照片文件夹直接映射到对应的 Google Photos 相册，不经过开发者运营的中转服务器。',
      deeper: 'Axel 坚持的安全细节是：在提供任何回收站清理选项之前，Pictalune 会重新下载云端副本并核对精确字节大小与 SHA-256 哈希值，确保绝不凭猜测删除本地照片。',
      actions: [
        { label: '打开 Pictalune →', href: '/pictalune/' }
      ]
    },
    ai: {
      keywords: ['人工智能', '大模型', '小模型', '本地模型', '日志分析', '智能体', '自动化', 'ai安全'],
      summary: 'Axel 日常使用编程智能体、多模态 LLM API 与本地小语言模型（Ollama 和 LM Studio）开展私有日志分诊和 AIOps 实验，同时始终由人类掌管真实变更的最终决定权。',
      deeper: '他把实操与安全训练（TryHackMe AI Security 路径、Defending Azure、SAL1/SAL2）结合起来，加上预算上限、紧急停止开关和零生产自主执行等硬边界，既提效又不交出钥匙。',
      actions: [
        { label: '应用 AI →', href: '/engineering/#ai' },
        { label: 'PathOps AI 管控 →', href: '/pathops/#ai' }
      ]
    },
    lab: {
      keywords: ['开源', '仓库', '代码', '实验室', '脚本', '小工具', '命令行', '安卓应用'],
      summary: '在 GitHub Lab 中可以看到 Atomator（面向 Debian/Ubuntu 的 60+ 并行 SSH 机群脚本）、RideDeck（Android 摩托车仪表与 BLE 遥测应用）、TZClock、Axel AI Writer，以及现场机柜实拍照片。',
      deeper: '这些工具大多源于 Axel 自己的真实需求：用自动化替代重复手工检查，或者为自己的摩托车骑行做一个清晰的仪表盘。在 Lab 页面可以并排查看真实界面和现场照片。',
      actions: [
        { label: '打开 GitHub Lab →', href: '/lab/' },
        { label: 'RideDeck 切换预览 →', href: '/ridedeck-gallery.html' }
      ]
    },
    certs: {
      keywords: ['认证', '证书', '资质', '考试', '网络安全', '英语证书'],
      summary: 'Axel 持有 17 项已列出的认证，覆盖网络、AV 与 Control4、英语（TOEIC 880、BCC C1）以及网络安全，包括 TryHackMe 路径和 SAL1/SAL2。',
      deeper: 'TryHackMe 方向具体包括 AI Security、Defending Azure、Security Engineer、SOC Level 1 & 2、Pre Security、Cyber Security 101 与 Advanced Endpoint Investigations，此外还有 EnGenius、Pakedge、Araknis PCNA Level 1 & 2 及 Control4 Tech 1。',
      actions: [
        { label: '查看认证 →', href: '/resume/#certifications' }
      ]
    },
    cv: {
      keywords: ['简历', '履历表', '下载', '推荐', '推荐语', '参考人'],
      summary: '你可以在简历页面浏览完整的交互式履历、同事推荐语和认证列表，也可以直接下载英文 A4 PDF 版本。',
      deeper: '简历页面还清晰列出了他的目标岗位（IT 经理、IT 负责人、基础设施经理）和泰国工作许可说明，方便招聘方快速确认。',
      actions: [
        { label: '打开简历与 CV →', href: '/resume/' },
        { label: '下载 A4 PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    music: {
      keywords: ['音乐', '做音乐', '作曲', '写歌', '歌词', '专辑', '电子乐', '合成器', '创意', '工作室', '媒体报道', '剪报'],
      summary: '会的。Axel 用瑞典语和英语写词，并以 AxeLoo 为艺名制作电子、darkwave、futurepop 和 synthpop 音乐。你可以在 SoundCloud（axeloosme）上听到《Out of the Gray》和《Echocloud: The Spheres of Silence》等作品。',
      deeper: '做音乐带来的满足感和修网络完全不同：没有工单队列，也没有 SLA 压力，只需要把声音编排到满意为止。创意工作室还归档了早年瑞典报刊对 Lantkassen、数字菜单和社区项目的报道剪报。',
      actions: [
        { label: '打开创意工作室 →', href: '/studio/' },
        { label: 'SoundCloud ↗', href: 'https://soundcloud.com/axeloosme', external: true }
      ]
    }
  }
};
