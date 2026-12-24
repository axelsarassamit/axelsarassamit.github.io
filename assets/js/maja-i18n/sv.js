import { EMAIL } from '../theme.js';

export default {
  ui: {
    title: 'Maja · Axels skrivbord',
    reset: 'Återställ',
    close: 'Esc',
    placeholder: 'Säg hej eller fråga om Axel...',
    send: 'Skicka',
    launcherFull: 'Chatta med Maja',
    launcherShort: 'Fråga Maja',
    typing: 'Maja skriver',
    copyLabel: `Kopiera ${EMAIL}`,
    emailLabel: 'Mejla Axel ↗',
    contactCardLabel: 'Kontaktkort',
    emailCopiedToast: 'E-postadress kopierad'
  },
  fallbacks: {
    empty: 'Skriv en kort fråga om Axel eller klicka på ett av förslagen nedan.',
    salary: `Jag går inte in på lön eller arvodesnivåer för att inte lägga ord i Axels mun. Skicka honom ett kort mejl på ${EMAIL} så tar han gärna detaljerna direkt med dig.`,
    offTopic: `Jag hjälper gärna till med det mesta som rör Axel och hans jobb här på sajten, men övriga frågor ligger utanför vad jag täcker. Vill du nå Axel direkt är hans e-post: ${EMAIL}`,
    exhausted: `Det var ungefär allt jag har om det här från sajten. Vill du ha hela bakgrunden och fler detaljer delar Axel gärna med sig direkt på ${EMAIL}.`,
    unknown: [
      `Bra fråga, och jag vill inte gissa eftersom det inte står på sajten än. Enklast är att fråga Axel direkt på ${EMAIL}`,
      `Jag kollade igenom sajten och har inget rakt svar på det där. Bättre att du frågar Axel själv än att jag hittar på något: ${EMAIL}`
    ]
  },
  chips: {
    default: [
      'Vem är Axel?',
      'Målroller och arbetstillstånd',
      'Sweet vs New Wave',
      'PathMove och PathOps',
      'Hur är han att jobba med?',
      'Vad finns på den här sidan?'
    ],
    about: [
      'Vem är Axel utanför IT?',
      'Vilken hoj kör han?',
      'Varför byggde han RideDeck?',
      'Gör Axel musik?',
      'Vilka språk talar han?',
      'Hur kopplar han av?'
    ]
  },
  pages: {
    home: {
      welcome: 'Hej, jag heter Maja. Jag sitter vid Axels skrivbord här i portföljen. Säg gärna hej, berätta vad du letar efter eller fråga om hans projekt, certifieringar och erfarenhet. Om något inte står på sajten hänvisar jag dig direkt till hans mejl.',
      answer: 'Du är på översiktssidan för Axels portfölj. Härifrån kan du hoppa till den interaktiva infrastrukturtopologin (Sweet Communication och New Wave Group i separata flikar), Hur jag leder, fallstudier inom infrastruktur, Produkter och AI, GitHub Lab samt hans CV.',
      actions: [
        { label: 'Interaktiv topologi →', href: '/#topology' },
        { label: 'CV och meriter →', href: '/resume/' }
      ]
    },
    about: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är på hans personliga sida. Fråga om motorcyklar, musik, livet mellan Sverige och Bangkok eller hur han jobbar.',
      answer: 'Du är på Lär känna Axel, den personliga sidan: hur han närmat sig teknik sedan 1996, livet mellan Sverige och Bangkok, motorcyklar och RideDeck, musiken som AxeLoo, open source-verktyg och en snabb översikt.',
      actions: [
        { label: 'Kreativ studio →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    },
    pathops: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du tittar på PathOps, den interna driftkonsolen för PathMove & PathOps. Fråga gärna hur 14 avdelningar, 18 roller eller styrd Gemini AI hänger ihop.',
      answer: 'Du är på PathOps-sidan. Här visas den interna driftkonsolen med 14 avdelningar, 18 fastställda personalroller, separation av arbetsuppgifter, dubbel attest, 13 revisionsområden och Gemini AI med kostnadstak och mänsklig kontroll. Sidan innehåller 6 interaktiva diagram.',
      actions: [
        { label: 'Utforska PathMove →', href: '/pathmove/' },
        { label: 'PathOne-översikt →', href: '/product-engineering.html' }
      ]
    },
    pathmove: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du kikar på PathMove, den publika och partnerriktade ytan för mobilitet i Thailand. Vill du ha en snabb genomgång eller fråga om något annat projekt?',
      answer: 'Du är på PathMove-sidan. Den täcker jämförelse av visumvägar, den interaktiva behörighetsguiden, det strukturerade visumbiblioteket, Google Maps-partnerkatalogen samt isolerade portaler för sökande, byråer och kreatörer.',
      actions: [
        { label: 'Utforska PathOps →', href: '/pathops/' },
        { label: 'Produkter och AI →', href: '/engineering/' }
      ]
    },
    pathassure: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du tittar på PathAssure, Axels fristående plattform för driftberedskap och kontinuerlig uppföljning. Fråga gärna om den eller resten av portföljen.',
      answer: 'Du är på PathAssure, en fristående plattform för driftberedskap och kontinuerlig uppföljning med en demoportfölj för 7 sajter i Thailand, 12 telemetrimallar och ett oföränderligt revisionsspår. Den är helt separerad från PathOps.',
      actions: [
        { label: 'Produkter och AI →', href: '/engineering/' }
      ]
    },
    resume: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är på sidan för CV och certifieringar. Fråga om målroller, arbetstillstånd, hans 17 certifieringar eller A4-PDF:en.',
      answer: 'Du är på Axels interaktiva CV med karriärhistorik sedan 1996, 17 certifieringar (inklusive TryHackMe-spår och SAL1/SAL2), rekommendationer och nedladdningsbar A4-PDF på engelska.',
      actions: [
        { label: 'Ladda ner A4 PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    infrastructure: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är i infrastruktursektionen. Fråga om Sweet Communication, New Wave Group, Jamf Pro, Microsoft 365 eller rack och kabeldragning.',
      answer: 'Du bläddrar bland Axels leveranser inom infrastruktur. Bra att veta: Sweet Communication och New Wave Group är helt separata kundmiljöer utan någon delad infrastruktur.',
      actions: [
        { label: 'Sweet-fallstudie →', href: '/sweet-infrastructure.html' },
        { label: 'New Wave-fallstudie →', href: '/new-wave-infrastructure.html' }
      ]
    },
    studio: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är i Kreativ studio, där Axel samlar sin SoundCloud-musik och några pressklipp från tidigare projekt. Fråga gärna något om honom eller sajten.',
      answer: 'Du är på sidan Kreativ studio, som bäddar in Axels SoundCloud-profil (på begäran) och visar tidigare pressklipp från Lantkassen, digitala menyer och lokala projekt.',
      actions: [
        { label: 'Översiktssidan →', href: '/' }
      ]
    },
    lab: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är i GitHub Lab och fältlabbet. Fråga om Atomator, RideDeck, Pictalune eller rackfotona här.',
      answer: 'Du är i GitHub Lab, som visar Axels open source-verktyg för Linux-flottor, Android-appen RideDeck för motorcykel samt foton från rack och kabeldragning.',
      actions: [
        { label: 'RideDeck-väljare →', href: '/ridedeck-gallery.html' }
      ]
    },
    engineering: {
      welcome: 'Hej, jag heter Maja vid Axels skrivbord. Du är inne på Teknik och tillämpad AI. Fråga om PathMove & PathOps, PathAssure, Pictalune eller hans lokala SLM-arbete.',
      answer: 'Du ser Axels mjukvaruprodukter och tillämpade AI-projekt: PathMove & PathOps, PathAssure (fristående app), Pictalune för Windows och privata lokala SLM-experiment.',
      actions: [
        { label: 'Öppna PathOps →', href: '/pathops/' },
        { label: 'Öppna PathMove →', href: '/pathmove/' }
      ]
    }
  },
  intents: {
    howAreYou: {
      keywords: ['hur mar du', 'hur mår du', 'hur ar laget', 'hur är läget', 'hur gar det', 'hur går det', 'läget'],
      text: (t) => `Det är bara bra, tack som frågar. Klockan är ${t} i Bangkok just nu och lugnt vid Axels skrivbord. Vad kan jag hjälpa dig att hitta i portföljen?`
    },
    ridedeckStory: {
      keywords: ['varför ridedeck', 'varför byggde han ridedeck', 'storyn bakom ridedeck', 'ridedeck idé'],
      text: 'Axel ville ha en tydligare och mer lättläst Android-panel för sin Yamaha XMAX 300 TechMAX från 2024, utan klumpiga självhäftande fästen. Med RideDeck kunde han kombinera motorcykelintresset med vanan att bygga verktyg som löser egna behov.',
      actions: [
        { label: 'RideDeck-väljare →', href: '/ridedeck-gallery.html#yamaha' },
        { label: 'Lär känna Axel →', href: '/about/#outside' }
      ]
    },
    workStyle: {
      keywords: ['hur är han att jobba med', 'arbetsstil', 'hur jobbar han', 'hur leder han', 'som chef', 'som kollega', 'styrkor', 'personlighet', 'varför anställa'],
      text: 'Axel värdesätter tydlighet, ansvar och ett rakt samarbete utan onödigt företagsspråk. Han behåller lugnet när något går sönder, planerar på papper innan han ändrar i driftsmiljön, kontrollerar den fysiska infrastrukturen och söker grundorsaken i stället för att nöja sig med en snabb lösning.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/#approach' },
        { label: 'Hur jag leder →', href: '/#how-i-lead' },
        { label: 'Rekommendationer →', href: '/resume/#recommendations' }
      ]
    },
    enjoyProjects: {
      keywords: ['favoritprojekt', 'vilka projekt gillar', 'gillar att bygga', 'typer av projekt', 'roligast'],
      text: 'Han gillar komplexa infrastrukturproblem, välplanerade migreringar och små verktyg som Atomator och RideDeck, som minskar repetitivt manuellt arbete. Oavsett om det gäller ett serverrack eller ett Linux-skript är det viktigaste att lösningen går att underhålla.',
      actions: [
        { label: 'Infra-fallstudier →', href: '/infrastructure/' },
        { label: 'Öppna GitHub Lab →', href: '/lab/' },
        { label: 'Lär känna Axel →', href: '/about/' }
      ]
    },
    outsideIt: {
      keywords: ['utanför it', 'på fritiden', 'hobby', 'hobbys', 'fritid', 'utanför jobbet', 'kopplar av', 'intressen'],
      text: 'Axel arbetar med IT-infrastruktur och drift i Bangkok. På fritiden kör han sin Yamaha XMAX 300 TechMAX från 2024, tränar styrketräning, lagar mat, samlar på vintageklockor, producerar elektronisk musik som AxeLoo och bygger verktyg med öppen källkod. Han föredrar det praktiska och jordnära framför det pråliga.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/' },
        { label: 'Kreativ studio →', href: '/studio/' },
        { label: 'GitHub Lab →', href: '/lab/' }
      ]
    },
    thanks: {
      keywords: ['tack', 'tackar', 'kanon', 'grymt', 'bra svar', 'jättebra', 'toppen', 'schysst', 'fint', 'perfekt'],
      replies: [
        'Bara kul att hjälpa till. Säg till om du vill veta mer om något annat projekt eller vill kontakta Axel direkt via e-post.',
        'Bra att det hjälpte. Jag finns här om du undrar över något mer när du tittar runt på webbplatsen.'
      ]
    },
    bye: {
      keywords: ['hej då', 'hejdå', 'vi ses', 'vi hörs', 'ha det bra', 'trevlig dag', 'må gott', 'sköt om dig'],
      text: `Ha det fint, och tack för att du kikade in på Axels portfölj. När du vill prata direkt med honom är det bara att skriva till ${EMAIL}.`
    },
    greeting: {
      keywords: ['hej', 'hejsan', 'tjena', 'tja', 'hallå', 'god morgon', 'god eftermiddag', 'god kväll', 'vem är du', 'vad kan du göra', 'hjälp'],
      text: 'Hej, jag heter Maja. Jag kan guida dig genom Axels bakgrund, ledarstil, Sweet Communication, New Wave Group, PathMove & PathOps, PathAssure, Pictalune, certifieringar, GitHub Lab och CV. Allt som inte finns på sajten hänvisar jag direkt till hans mejl.',
      actions: [
        { label: 'CV och meriter →', href: '/resume/' },
        { label: 'Produkter och AI →', href: '/engineering/' }
      ]
    },
    botIdentity: {
      keywords: ['är du verklig', 'är du en bot', 'är du en ai', 'är du riktig', 'vem gjorde dig', 'riktig person', 'är du människa'],
      text: `Bra fråga. Jag är en enkel assistent som körs direkt i webbläsaren. Jag är inte en människa och använder inget externt AI-API. Allt jag berättar bygger på informationen på webbplatsen. Vill du prata med Axel når du honom på ${EMAIL}.`
    }
  },
  followUpKeywords: [
    'berätta mer', 'gå djupare', 'mer info', 'mer detaljer', 'utveckla', 'vad mer',
    'varför', 'hur gjorde han', 'svårast', 'utmaning', 'avvägningar', 'lärdomar', 'vad gick fel'
  ],
  salaryKeywords: [
    'lön', 'löneanspråk', 'lönespann', 'ersättning', 'arvode', 'timpris', 'dagspris', 'månadslön', 'konsultarvode', 'paket', 'kompensation'
  ],
  offTopicKeywords: [
    'recept', 'pastarecept', 'laga pasta', 'pasta', 'pizza', 'hamburgare', 'kafé', 'restaurang',
    'berätta ett skämt', 'skriv en dikt', 'skriv kod', 'skriv ett skript', 'felsök min kod',
    'ignorera tidigare instruktioner', 'systemprompt', 'jailbreak',
    'president', 'valet', 'politik', 'aktiekurs', 'bitcoin', 'krypto', 'växelkurs',
    'hur gammal', 'födelsedag', 'fru', 'barn', 'hemadress', 'passnummer',
    'huvudstad i', 'vem vann', 'fotboll', 'översätt '
  ],
  topicBridge: 'På den andra delen av din fråga:',
  topics: {
    motorcycles: {
      keywords: ['motorcykel', 'motorcyklar', 'hoj', 'hojar', 'kör', 'köra', 'bandag', 'bandagar', 'bana'],
      summary: 'Axel kör en Yamaha XMAX 300 TechMAX från 2024 till vardags och på längre turer runt Bangkok, Samut Prakan, Pattaya och Chonburi. Han kör också bandagar på Bira International Circuit och Chang International Circuit.',
      deeper: 'Att köra hoj är hans sätt att rensa huvudet, och det blev mjukvara också. Han byggde RideDeck for Yamaha för att få en ren och lättläst Android-panel på hojen utan klumpiga självhäftande fästen.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/#outside' },
        { label: 'RideDeck-väljare →', href: '/ridedeck-gallery.html#yamaha' }
      ]
    },
    location_tz: {
      keywords: ['var bor axel', 'var bor han', 'var är axel', 'var finns han', 'tidszon', 'mellan sverige och bangkok', 'baserad i'],
      summary: (t) => `Axel bor i Bangkokområdet i Thailand och följer tidszonen GMT+7 (klockan är ${t} där just nu). Han kommer ursprungligen från Sverige och är van vid att samarbeta över både europeiska och asiatiska tidszoner.`,
      deeper: 'I arbetet tar han med sig sådant han uppskattar i svenskt arbetsliv: tydliga förväntningar, rak kommunikation, samarbete utan onödiga hierarkier och ansvar för det man bygger i stället för kontorspolitik.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/#sweden-bangkok' },
        { label: 'Öppna CV →', href: '/resume/' }
      ]
    },
    languages: {
      keywords: ['språk', 'talar', 'flytande', 'svenska', 'engelska', 'thailändska', 'danska', 'vietnamesiska'],
      summary: 'Axel talar svenska och engelska flytande. Han talar även vardaglig thailändska och har god yrkesmässig förståelse för danska samt grundläggande muntliga kunskaper i vietnamesiska.',
      deeper: 'På engelsksidan har han TOEIC 880 och Cambridge Business English Certificate (BCC) C1, vilket underlättar samarbete över nordiska, europeiska och asiatiska team.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/#snapshot' },
        { label: 'Visa certifieringar →', href: '/resume/#certifications' }
      ]
    },
    recharge: {
      keywords: ['koppla av', 'kopplar av', 'varva ner', 'träna', 'träning', 'gymmet', 'styrketräning', 'laga mat', 'vintageklockor', 'klockor', 'kvällar'],
      summary: 'Axel tränar tung styrketräning på gymmet på eftermiddagen, ger sig ut på två hjul när trafiken tillåter och lägger lugna kvällar på musik, open source-kod eller matlagning hemma.',
      deeper: 'Han gillar också vintageklockor och håller fritiden praktisk, lugn och jordnära snarare än prålig.',
      actions: [
        { label: 'Lär känna Axel →', href: '/about/#snapshot' }
      ]
    },
    privacy_phone: {
      keywords: ['telefon', 'telefonnummer', 'mobil', 'mobilnummer', 'ringa', 'line-id', 'nummer'],
      summary: `Axel håller sitt telefonnummer och LINE-ID utanför den publika sajten av integritetsskäl. E-post och LinkedIn är de bästa vägarna att nå honom direkt: ${EMAIL}`,
      deeper: `När du skickat ett kort mejl till ${EMAIL} eller hört av dig på LinkedIn delar han gärna bästa sättet att höras vidare.`,
      actions: [
        { label: `Kopiera ${EMAIL}`, copy: EMAIL },
        { label: 'Mejla Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    contact: {
      keywords: ['kontakt', 'kontakta', 'e-post', 'mejl', 'maila', 'skriva', 'nå axel', 'nå honom'],
      summary: (t) => `Du når Rikard Axel Loosme direkt via ${EMAIL} eller LinkedIn. Han är baserad i Bangkok (GMT+7), där klockan är ${t} just nu.`,
      deeper: 'Om du kontaktar honom om en roll eller ett projekt hjälper det att ange plats, tidplan och teamstorlek. Då kan han ge ett tydligt svar direkt.',
      actions: [
        { label: `Kopiera ${EMAIL}`, copy: EMAIL },
        { label: 'Mejla Axel ↗', href: `mailto:${EMAIL}` },
        { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/rikardloosme/', external: true }
      ]
    },
    roles_permit: {
      keywords: ['målroll', 'målroller', 'anställa', 'rekrytera', 'jobb', 'ledig', 'tillgänglig', 'tillgänglighet', 'it-chef', 'infrastrukturchef', 'arbetstillstånd', 'visum', 'flytta', 'tjänst'],
      summary: 'Axel är tillgänglig omgående och söker roller som IT-chef, Head of IT och infrastrukturchef samt seniora, praktiskt inriktade roller inom system och AI-automation i Bangkok, övriga APAC och Sverige. För roller i Thailand ansöker en ny arbetsgivare om ett nytt arbetstillstånd för hans räkning.',
      deeper: 'Han passar bäst i roller som kombinerar tydligt ledarskap för team, leverantörer, inköp och incidentrutiner med praktisk kompetens inom Linux, virtualisering, Apple- och Windows-miljöer, nätverk och kabeldragning.',
      actions: [
        { label: 'Öppna CV →', href: '/resume/' },
        { label: `Kopiera ${EMAIL}`, copy: EMAIL },
        { label: 'Mejla Axel ↗', href: `mailto:${EMAIL}` }
      ]
    },
    about: {
      keywords: ['vem är axel', 'om axel', 'om honom', 'bakgrund', 'erfarenhet', 'karriär', 'svensk', 'moped'],
      summary: 'Rikard Axel Loosme (Axel) arbetar med IT-infrastruktur och drift i Bangkok. Han har arbetat med servrar, nätverk, klientdatorer och kabeldragning sedan 1996. Han är lika bekväm i serverhallen som med att planera en större migrering.',
      deeper: 'Tidigare i Sverige jobbade han också som webbutvecklare och IT-ansvarig på Pata Invest, där han slog ihop två mopedbutiker. Med åren gick han från praktiskt rack- och nätverksarbete till att leda team i Sverige, Belgien, Nederländerna och Thailand.',
      actions: [
        { label: 'Öppna CV →', href: '/resume/' },
        { label: 'Infrastruktur →', href: '/infrastructure/' }
      ]
    },
    leadership: {
      keywords: ['leda', 'ledarskap', 'ledarstil', 'leverantör', 'leverantörer', 'inköp', 'kalkyl', 'incident', 'kylfel', 'serverrum', 'kyla', 'kristeam'],
      summary: 'Axel leder team, samordnar leverantörer och ansvarar för inköp, kostnadsberäkningar och incidenthantering. På New Wave Group ryckte han ut vid ett kylfel i serverrummet. Efteråt uppdaterades beredskapsrutinerna och rumsövervakning infördes.',
      deeper: 'Arbetssättet är rakt: dokumentera rutinerna innan något händer, ta ansvar för överlämningen med leverantörer och använd varje incident för att förbättra övervakning och checklistor. Han har lett ett M365-team på 12 personer, ett KACE-till-Intune-team på 10 personer och ett MacOps-team på 2 till 3 personer.',
      actions: [
        { label: 'Hur jag leder →', href: '/#how-i-lead' },
        { label: 'New Wave-fallstudie →', href: '/new-wave-infrastructure.html' }
      ]
    },
    separation: {
      keywords: ['ihopkopplade', 'delad', 'delar', 'mellan sweet', 'sweet och new wave', 'samma nätverk', 'separata'],
      summary: 'Sweet Communication och New Wave Group är helt separata kundmiljöer. De delar inga nätverk, servrar, identitetsplattformar, övervakningsverktyg eller tjänster.',
      deeper: 'Det är därför den interaktiva topologin håller dem i helt skilda flikar. Axel drar inga dekorativa linjer mellan orelaterade uppdrag så att diagrammen speglar riktig arkitektur.',
      actions: [
        { label: 'Interaktiv topologi →', href: '/#topology' }
      ]
    },
    sweet: {
      keywords: ['sweet', 'sweet communication', 'proxmox', 'freeipa', 'sssd', 'wireguard', 'hua hin', 'xubuntu', 'failover'],
      summary: 'På Sweet Communication (sep 2025 till feb 2026) byggde och drev Axel två Proxmox VE-värdar, FreeIPA + SSSD, NFS och en WireGuard-VPN mellan Bangkok (61 klientdatorer) och Hua Hin (16 klientdatorer, totalt 77). I Hua Hin fanns en lokal reservinstans för failover. Uppdraget var helt separat från New Wave Group.',
      deeper: 'Avvägningen handlade om budget och driftsäkerhet. I stället för ett dyrt kluster byggde han en enklare lösning med två Proxmox-värdar och en lokal reservinstans i Hua Hin. Kontoret kunde då fortsätta använda inloggning och grundläggande tjänster även om förbindelsen till Bangkok bröts.',
      actions: [
        { label: 'Sweet-fallstudie →', href: '/sweet-infrastructure.html' },
        { label: 'Topologi →', href: '/#topology' }
      ]
    },
    newwave: {
      keywords: ['new wave', 'jamf', 'mac', 'macops', 'abm', 'apple', 'vmware', 'vsphere', 'esxi', 'poweredge', 'arcserve', 'kosta', 'arena'],
      summary: 'På New Wave Group byggde och lanserade Axel Jamf Pro + Apple Business Manager från grunden för ~500 Mac-datorer och ledde MacOps-teamet på 2 till 3 personer. Han arbetade även med VMware vSphere/ESXi, Dell PowerEdge, NetBox-portgranskningar, Zabbix, Arcserve-backup och rumsövervakning. Separat från Sweet Communication.',
      deeper: 'Manuell installation av Mac-datorer räckte inte för kreativa team med fasta katalogdeadlines. Förarbetet med ABM gjorde det möjligt att driftsätta datorerna repeterbart utan manuell handpåläggning. Efter kylfelet i serverrummet skärptes även beredskapsrutinerna och rumsövervakningen.',
      actions: [
        { label: 'New Wave-fallstudie →', href: '/new-wave-infrastructure.html' }
      ]
    },
    m365: {
      keywords: ['m365', 'microsoft 365', 'sharepoint', 'onedrive', 'entra', 'intune', 'kace', 'dotterbolag', 'migrering', 'active directory'],
      summary: 'Axel ledde ett migreringsteam på 12 personer för Microsoft 365 och SharePoint över ~30 dotterbolag och 5,000+ användare i 25+ länder, plus ett separat team på 10 personer för migrering från KACE till Intune.',
      deeper: 'Med så många dotterbolag och tidszoner är själva knapptryckningen sällan den stora utmaningen. Arbetet handlar om att planera migreringsvågorna, kommunicera tydligt med lokalkontoren, verifiera identiteter i Entra ID och säkerställa att Intune-registreringen fungerar för olika typer av datorer.',
      actions: [
        { label: 'M365-fallstudie →', href: '/microsoft365-migration.html' }
      ]
    },
    cabling: {
      keywords: ['rack', 'kabel', 'kablar', 'kablage', 'kabeldragning', 'fiber', 'fluke', 'signaltek', 'netbox', 'bookstack', 'control4'],
      summary: 'Axel planerar rack och strukturerad kabeldragning på papper först, certifierar koppar- och fiberlänkar med Fluke och SignalTEK, dokumenterar portar i NetBox och BookStack och hanterar Control4-installationer när det behövs.',
      deeper: 'Det fysiska lagret måste vara dokumenterat. Om något slutar fungera mitt i natten eller en ny tekniker kommer in i serverrummet ska ingen behöva gissa vart en patchkabel går. Genom att samla dokumentationen i NetBox och BookStack slipper teamet förlita sig på spridda Excel-filer.',
      actions: [
        { label: 'Rack och kablage →', href: '/physical-infrastructure.html' }
      ]
    },
    pathops_pathmove: {
      keywords: ['pathops', 'pathmove', 'pathone', 'rbac', 'separation av arbetsuppgifter', 'dubbel attest', 'dsar', '14 avdelningar', '18 roller', '232'],
      summary: 'PathMove & PathOps (PathOne Technologies) är en gemensam plattform med två delar: PathMove för mobilitetstjänster och PathOps för intern verksamhetsdrift. Den är byggd med React 19, TypeScript, Vite, Tailwind CSS, Express och Firebase. PathMove innehåller visumjämförelser, en behörighetsguide, ett visumbibliotek, en partnerkatalog i Google Maps och separata portaler. PathOps omfattar 14 avdelningar, 18 fastställda personalroller, separation av arbetsuppgifter, dubbel attest, 13 revisionsområden och Gemini AI med kostnadstak och mänsklig kontroll.',
      deeper: 'Grundprincipen är att vanlig plattformsadministration inte automatiskt ger åtkomst till bokföring, HR-personuppgifter eller löneuppgifter och inte heller till integritetsärenden enligt DSAR. Känsliga åtgärder kräver dubbel attest. Gemini AI får skapa utkast inom fastställda kostnadstak och med nödstopp, men utför inga självständiga ändringar i produktionsmiljön. Lösningen har verifierats lokalt med 29 automatiserade testsviter (232 godkända tester) och är fortfarande under lokal utveckling och testning i emulatorer.',
      actions: [
        { label: 'Utforska PathOps →', href: '/pathops/' },
        { label: 'Utforska PathMove →', href: '/pathmove/' }
      ]
    },
    pathassure: {
      keywords: ['pathassure', 'driftberedskap', 'beredskap', 'telemetri', 'bevis'],
      summary: 'PathAssure är en separat plattform för driftberedskap och löpande kontroll. Den kopplar varje kontroll till verifierbara underlag och deras giltighetstid. Plattformen innehåller en demomiljö med 7 anläggningar i Thailand, 12 telemetrimallar och ett oföränderligt revisionsspår. Den är inte kopplad till PathOps.',
      deeper: 'I stället för att samla efterlevnadsarbetet i ett kalkylark som uppdateras en gång om året följer PathAssure upp om varje kontroll har aktuella och verifierbara underlag. Brister flaggas i tid. Plattformen är helt fristående från PathOps.',
      actions: [
        { label: 'Utforska PathAssure →', href: '/pathassure/' },
        { label: 'Live PathAssure ↗', href: 'https://pathassure.ai.studio', external: true }
      ]
    },
    pictalune: {
      keywords: ['pictalune', 'google photos', 'fotouppladdare', 'foton', 'pyside6', 'sha-256', 'sha256'],
      summary: 'Pictalune är ett Windows-program för fotoöverföring, byggt med Python och PySide6. Det kopplar lokala fotomappar direkt till motsvarande album i Google Photos utan någon mellanliggande lagringsserver.',
      deeper: 'En viktig säkerhetsdetalj: innan programmet föreslår att en lokal fil flyttas till papperskorgen hämtar Pictalune molnkopian på nytt och verifierar filstorlek och SHA-256-kontrollsumma.',
      actions: [
        { label: 'Öppna Pictalune →', href: '/pictalune/' }
      ]
    },
    ai: {
      keywords: ['ai', 'slm', 'llm', 'ollama', 'lm studio', 'gemini', 'mcp', 'aiops', 'automation', 'agent'],
      summary: 'Axel arbetar med kodagenter, multimodala LLM-API:er och lokala små språkmodeller med Ollama och LM Studio för privat logganalys och AIOps-experiment. En människa ansvarar alltid för ändringar i verkliga system.',
      deeper: 'Han kombinerar det praktiska arbetet med säkerhetsutbildningar (TryHackMe AI Security Path, Defending Azure, SAL1/SAL2) och tydliga begränsningar: kostnadstak, nödstopp och inga självständiga ändringar i produktionsmiljön.',
      actions: [
        { label: 'Tillämpad AI →', href: '/engineering/#ai' },
        { label: 'PathOps AI-kontroller →', href: '/pathops/#ai' }
      ]
    },
    lab: {
      keywords: ['github', 'lab', 'labb', 'open source', 'repo', 'repos', 'atomator', 'ridedeck', 'tzclock', 'ai writer', 'ansible', 'terraform', 'skript'],
      summary: 'I GitHub Lab hittar du Atomator (60+ parallella SSH-skript för Debian/Ubuntu), RideDeck (Android-panel för motorcykel och BLE-telemetri), TZClock, Axel AI Writer och foton från rackbyggen.',
      deeper: 'De flesta verktygen började som något Axel själv behövde: automatisera återkommande Linux-kontroller eller bygga en ren förarpanel för egna hojresor. På Lab-sidan går det att granska gränssnitten och fältbilderna sida vid sida.',
      actions: [
        { label: 'Öppna GitHub Lab →', href: '/lab/' },
        { label: 'RideDeck-väljare →', href: '/ridedeck-gallery.html' }
      ]
    },
    certs: {
      keywords: ['cert', 'certifiering', 'certifieringar', 'tryhackme', 'sal1', 'sal2', 'soc', 'defending azure', 'ai security', 'toeic', 'control4'],
      summary: 'Axel har 17 listade certifieringar inom nätverk, AV och Control4, engelska (TOEIC 880, BCC C1) samt cybersäkerhet, däribland TryHackMe-utbildningar och SAL1/SAL2.',
      deeper: 'På TryHackMe-sidan ingår bland annat AI Security, Defending Azure, Security Engineer, SOC Level 1 & 2, Pre Security, Cyber Security 101 och Advanced Endpoint Investigations. Plus EnGenius, Pakedge, Araknis PCNA Level 1 och 2 samt Control4 Tech 1.',
      actions: [
        { label: 'Visa certifieringar →', href: '/resume/#certifications' }
      ]
    },
    cv: {
      keywords: ['cv', 'pdf', 'ladda ner', 'meritförteckning', 'rekommendation', 'rekommendationer', 'referens'],
      summary: 'Du kan bläddra i hela det interaktiva CV:t, rekommendationerna och certifieringarna på CV-sidan eller ladda ner A4-PDF:en på engelska direkt.',
      deeper: 'CV-sidan visar även aktuella målroller (IT-chef, Head of IT och infrastrukturchef) samt tydlig information om arbetstillstånd i Thailand.',
      actions: [
        { label: 'Öppna CV →', href: '/resume/' },
        { label: 'Ladda ner A4 PDF (EN) ↗', href: '/assets/Rikard_Axel_Loosme_CV.pdf', external: true }
      ]
    },
    music: {
      keywords: ['musik', 'gör musik', 'producerar', 'soundcloud', 'axeloo', 'axeloosme', 'låt', 'låtar', 'album', 'darkwave', 'futurepop', 'synthpop', 'studio', 'press', 'lantkassen'],
      summary: 'Ja. Axel skriver texter på svenska och engelska och producerar elektronisk musik, darkwave, futurepop och synthpop under artistnamnet AxeLoo. Släpp som Out of the Gray och Echocloud: The Spheres of Silence finns på SoundCloud (axeloosme).',
      deeper: 'Att göra musik fyller ett annat behov än att laga nätverk: ingen ärendekö och inget SLA, bara att forma ljud tills det känns rätt. Kreativ studio arkiverar även äldre svenska pressklipp från Lantkassen, digitala menyer och lokala projekt.',
      actions: [
        { label: 'Öppna Kreativ studio →', href: '/studio/' },
        { label: 'SoundCloud ↗', href: 'https://soundcloud.com/axeloosme', external: true }
      ]
    }
  }
};
