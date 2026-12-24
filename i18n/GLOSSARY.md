# Portfolio i18n Glossary & Style Rules

Applies to all 4 localized versions (`sv`, `th`, `zh-Hans`, `zh-Hant`) built from canonical English (`en`).

## 1. Hard Punctuation, Voice & Security Rules (Zero Exceptions)

- **ZERO** em dashes (`U+2014`, including Chinese `——`) and **ZERO** en dashes (`U+2013`).
- **ZERO** double hyphens (`--`) in prose, headings, labels, or chatbot replies.
- **ZERO** exclamation marks (`!` and full-width `！`) anywhere in prose, headings, labels, or Maja replies.
- **ZERO** occurrences of `"Architected"` or `"Engineered"`.
- **ZERO** internal/redacted strings (no internal DB or project IDs, preview URLs, source filenames, route paths, internal collection/department IDs, internal phase/defect reports, phone numbers, or LINE IDs).
- **CV PDF is English-only:** keep links to `/assets/Rikard_Axel_Loosme_CV.pdf` and mark labels with `(EN)`.
- **Strict architectural separation:** `Sweet Communication` and `New Wave Group` are completely independent engagements; `PathAssure` is separate from `PathOps`.
- **Preserve placeholders verbatim:** keep `<0>...</0>`, `<1>...</1>`, `<br0/>`, and all numeric values (`1996`, `2026`, `~500`, `5,000+`, `77`, `61`, `16`, `14`, `18`, `13`, `29`, `232`, `17`) exact.

## 2. Never Translate (Keep Exact English / Original Name)

People & Brands:
`Rikard Axel Loosme`, `Axel`, `Maja`, `Sweet Communication`, `New Wave Group`, `LOBIC Solutions AB`, `Pata Invest`, `PathOne Technologies`, `PathMove`, `PathOps`, `PathAssure`, `Pictalune`, `Atomator`, `RideDeck`, `Calculus Pro`, `TZClock`, `Axel AI Writer`, `AxeLoo`, `Out of the Gray`, `Echocloud: The Spheres of Silence`, `Lantkassen`, `Yamaha XMAX 300 TechMAX`, `Bira International Circuit`, `Chang International Circuit`, `KANSO SPORTS`, `Virpi Andersson`, `Thomas Nord`, `SoundCloud`, `LinkedIn`, `GitHub`.

Tech, Protocols & Certifications:
`Proxmox VE`, `VMware vSphere`, `ESXi`, `Dell PowerEdge`, `FreeIPA`, `SSSD`, `NFS`, `ZFS`, `Ceph`, `WireGuard`, `Jamf Pro`, `Apple Business Manager`, `ABM`, `MacOps`, `Microsoft 365`, `M365`, `SharePoint`, `OneDrive`, `Entra ID`, `Active Directory`, `Intune`, `KACE`, `Palo Alto`, `Aruba`, `Meraki`, `Zabbix`, `NetBox`, `BookStack`, `Arcserve`, `SysAid`, `Control4`, `Pakedge`, `Araknis`, `EnGenius`, `Fluke`, `SignalTEK`, `Ansible`, `Semaphore`, `Terraform`, `Jenkins`, `React 19`, `TypeScript`, `Vite`, `Tailwind CSS`, `Express`, `Firebase`, `Firestore`, `Gemini`, `Ollama`, `LM Studio`, `Python`, `PySide6`, `Kotlin`, `Flutter`, `MapLibre`, `SHA-256`, `RBAC`, `SSRF`, `DSAR`, `TOEIC 880`, `BCC C1`, `BEC C1`, `TryHackMe`, `SAL1`, `SAL2`, `SEC0`, `SEC1`, `DWG-01`, `DWG-02`, `DWG-03`, `DWG-04`, `SEC-01`, `SEC-02`, `SEC-03`, `SEC-04`, `SEC-05`.

## 3. Core Phrases per Country / Locale

| English | Swedish (`sv-SE`) | Thai (`th-TH`) | Simplified Chinese (`zh-Hans`, Mainland/SG) | Traditional Chinese (`zh-Hant`, TW/HK) |
| :--- | :--- | :--- | :--- | :--- |
| IT Manager · Head of IT · Infrastructure Manager | IT-chef · Head of IT · Infrastrukturchef | ผู้จัดการฝ่ายไอที · หัวหน้าฝ่ายไอที · ผู้จัดการโครงสร้างพื้นฐาน | IT 经理 · IT 负责人 · 基础设施经理 | IT 經理 · IT 負責人 · 基礎設施經理 |
| No shortcuts. Fix the root cause. | Inga genvägar. Åtgärda rotorsaken. | ไม่ใช้ทางลัด แก้ปัญหาที่ต้นเหตุ | 不走捷径，直击根因。 | 不走捷徑，直擊根本原因。 |
| A new employer applies for a fresh work permit on my behalf. | En ny arbetsgivare ansöker om ett nytt arbetstillstånd för min räkning. | นายจ้างใหม่เป็นผู้ยื่นขอใบอนุญาตทำงานฉบับใหม่ให้ผม | 新雇主将为我申请新的工作许可。 | 新雇主將代為申請新的工作許可。 |
| Available Immediately | Tillgänglig omgående | พร้อมเริ่มงานทันที | 可立即到岗 | 可立即到職 |
| Download A4 PDF (EN) | Ladda ner A4 PDF (EN) | ดาวน์โหลด A4 PDF (EN) | 下载 A4 PDF (EN) | 下載 A4 PDF (EN) |
| Separation of duties | Separation av arbetsuppgifter | การแบ่งแยกหน้าที่ความรับผิดชอบ | 职责分离 | 職責分離 |
| Maker-checker dual approvals | Dubbel attest med två oberoende godkännanden | การอนุมัติแบบสองขั้นตอน | 双人复核审批 | 雙重審核機制 |
| Audit trail / audit domains | Revisionsspår / revisionsområden | บันทึกประวัติการตรวจสอบ / ขอบเขตการตรวจสอบ | 审计追踪 / 审计域 | 稽核軌跡 / 稽核網域 |
| Zero-touch deployment | Zero-touch-driftsättning | การติดตั้งแบบไร้การสัมผัส | 零接触部署 | 零接觸部署 |
| Structured cabling | Strukturerad kabeldragning | การเดินสายสัญญาณแบบมีโครงสร้าง | 综合布线 | 結構化佈線 |
| Human-in-the-loop | Mänsklig kontroll / manuellt godkännande | โดยมีมนุษย์ควบคุมในกระบวนการ | 人机协同审批 | 人機協同審核 |
| Root cause | Rotorsak | ต้นเหตุของปัญหา | 根因 | 根本原因 |
| Failover replica | Failover-replik | เซิร์ฟเวอร์สำรองพร้อมสลับทำงาน | 故障转移副本 | 容錯移轉複本 |

## 4. Country Register & Taiwan/HK Quality Rules

- **Swedish (`sv`):** Natural, idiomatic Swedish for an experienced IT-chef / infrastrukturchef. Direct, concise, factual and free of buzzwords or literal English calques. Prefer established Swedish IT terminology where it is clear; retain product names, protocols and standard technical terms in English. Use `å, ä, ö` correctly and `jag`/`min` in Axel's first-person copy. Standardize consistently on: `i stället` (never `istället`), `driftsättning` for deployment, `produktionssättning` / `driftsatt i produktion` for production deployment (never `produktionsutrullning` or `produktionsexekvering`), `rotorsak` (`rotorsaken`, `rotorsaker`) consistently for root cause (never mixing with `grundorsak`), `separation av arbetsuppgifter` for separation of duties (never `separation av behörigheter`), `dubbel attest` / `dubbel attest med två oberoende godkännanden` for maker-checker approval (never `tvåmansgodkännande`), `revisionsområden` / `revisionsspår` for audit domains / audit trail (never `granskningsdomäner`), and `mänsklig kontroll` / `mänsklig granskning` / `manuellt godkännande` for human-in-the-loop (never `människa i loopen`). Use natural Swedish sentence case in headings, labels and buttons. Avoid awkward compounds and literal constructions such as `tvåsidsplattform`, `klientsidespersona`, `loggtriagering`, and `produktionsexekvering`.
- **Thai (`th`):** Natural Bangkok enterprise IT leadership Thai. Polite masculine first-person (`ผม`) in Axel's copy. Clean spaces around English technical terms (`Proxmox VE`, `Jamf Pro`). Idiomatic phrasing, never word-for-word translation.
- **Simplified Chinese (`zh-Hans`):** Standard Mainland China / Singapore enterprise IT engineering Chinese. Terms like `服务器`, `网络`, `基础设施与运维`, `软件`, `默认`, `通过`, `内存`, `硬盘` are standard here.
- **Traditional Chinese (`zh-Hant`):** Authentic Taiwan / Hong Kong IT engineering Chinese. **STRICTLY FORBIDDEN** Mainland calques/Simplified-only characters:
  - Use `伺服器` (NEVER `服务器`/`服務器`)
  - Use `網路` (NEVER `网络`/`網絡`)
  - Use `軟體` (NEVER `软件`/`軟件`)
  - Use `維運` (NEVER `运维`/`運維`)
  - Use `記憶體` (NEVER `内存`/`內存`)
  - Use `硬碟` (NEVER `硬盘`/`硬盤`)
  - Use `預設` (NEVER `默认`/`默認`)
  - Use `結構化佈線` (NOT `綜合布線`)
  - Use `透過` where appropriate instead of `通過`
