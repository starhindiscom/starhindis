# ⭐ Star Hindis — Complete Digital Media Ecosystem

> **Voices Beyond Borders 🌍 | Jahan Har Hindustani Digital Star Banta Hai**

A Next.js production app — Star Hindis is India's largest multilingual digital media & monetization ecosystem with **31 channels · 24 languages · Academy · Creator Network · Brand Portal · Sponsorships · Revenue Systems — sab ek jagah.**

---

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Forms:** Formspree (all submission forms post to `starhindis.com@gmail.com`)
- **Analytics:** Google Tag Manager (`GTM-PXTF7C`)
- **Ads:** Google AdSense (`ca-pub-7649377685423392`)
- **Deploy:** Vercel

---

## 📁 Project Structure

```
starhindis/
├── app/
│   ├── layout.tsx              # Root layout — AdSense meta, GTM script, Navbar, Footer
│   ├── page.tsx                # Homepage
│   ├── channels/               # Channels directory + per-channel pages [slug]
│   ├── academy/                # Star Hindis Academy
│   ├── creator/                # Creator Network enrollment
│   ├── brands/                 # Brand Sponsorship Portal
│   ├── plans/                  # Membership Plans
│   ├── founder/                # Founder Section
│   ├── foundation/             # Founding Member Campaign (new)
│   ├── sacred/                 # Sacred Channel — Makka Madina Aqsa
│   ├── disclaimer/
│   ├── privacy/
│   └── terms/
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── WorldMap.tsx            # Interactive world map — link channel to region
│   ├── AdSlot.tsx              # AdSense ad slot component
│   ├── forms/                  # Creator, Brand, Plans, Academy, Foundation forms
│   └── ...
├── lib/
│   ├── data.ts                 # All 31 channel definitions + 24 languages
│   ├── seo.ts                  # Site metadata, channel/language counts
│   └── wordmarks.ts            # Native script wordmarks per language
└── README.md
```

---

## 🌐 31 Channels — Master List

| # | Channel Name (Native Script) | Language (Native Script) | Handle |
|---|---|---|---|
| 01 | स्टार हिंदीस | हिन्दी | `@StarHindis` |
| 02 | اسٹار ہندیس | اردو | `@StarHindisUrdu` |
| 03 | ஸ்டார் ஹிந்திஸ் | தமிழ் | `@StarHindisTamil` |
| 04 | స్టార్ హిందీస్ | తెలుగు | `@StarHindisTelugu` |
| 05 | স্টার হিন্দিস | বাংলা | `@StarHindisBengali` |
| 06 | स्टार हिंदीस | मराठी | `@StarHindisMarathi` |
| 07 | સ્ટાર હિન્દિસ | ગુજરાતી | `@StarHindisGujarati` |
| 08 | ಸ್ಟಾರ್ ಹಿಂದಿಸ್ | ಕನ್ನಡ | `@StarHindisKannada` |
| 09 |സ്റ്റാർ ഹിന്ദിസ് | മലയാളം | `@StarHindisMalayalam` |
| 10 | ਸਟਾਰ ਹਿੰਦਿਸ | ਪੰਜਾਬੀ | `@StarHindisPunjabi` |
| 11 | ଷ୍ଟାର ହିନ୍ଦିସ | ଓଡ଼ିଆ | `@StarHindisOdia` |
| 12 | ষ্টাৰ হিন্দিছ | অসমীয়া | `@StarHindisAssamese` |
| 13 | Star Hindis | English | `@StarHindisEnglish` |
| 14 | ستار هِندِس | عربية | `@StarHindisArabic` |
| 15 | Star Hindis | Français | `@StarHindisFrench` |
| 16 | Star Hindis | Deutsch | `@StarHindisGerman` |
| 17 | Star Hindis | Español | `@StarHindisSpanish` |
| 18 | Star Hindis | Português | `@StarHindisPortuguese` |
| 19 | Стар Хиндис | Русский | `@StarHindisRussian` |
| 20 | スターヒンディス | 日本語 | `@StarHindisJapanese` |
| 21 | 星辉印度 | 中文 | `@StarHindisChinese` |
| 22 | Star Hindis | Türkçe | `@StarHindisTurkish` |
| 23 | Star Hindis | संस्कृत | `@StarHindisSanskrit` |
| 24 | Star Hindis | فارسی | `@StarHindisPersian` |
| 25 | Star Hindis Biz | Business | `@StarHindisBiz` |
| 26 | Star AI Ads | Advertising | `@StarAIAds` |
| 27 | Star Hindis Fem | Women's Voices | `@StarHindisFem` |
| 28 | Star Hindis Kids | Kids | `@StarHindisKids` |
| 29 | Star Hindis Main | मुख्य हिन्दी चैनल | `@StarHindis` |
| 30 | Sacred | Makka Madina Aqsa | — |
| 31 | Additional | — | — |

---

## 🏛️ Foundation Page (`/foundation`)

Founding Member Campaign landing page — not a donation page.

**Sections:**
- **Hero** — STAR HINDIS FOUNDATION • Education • Digital Empowerment • Community Development
- **Initial Establishment Target** — ₹2,75,000 transparent breakdown (Digital Infrastructure ₹1,50,000 / AC ₹50,000 / Furniture ₹30,000 / Office Setup first-month ₹25,000 / Registration ₹10,000 / Other ₹10,000)
- **Founder Contribution** — ₹5,000 suggested founding contribution (non-investment disclaimer)
- **Contribution Levels** — 4 cards: ₹5,000 / ₹10,000 / ₹25,000 / ₹50,000+ — each with "Contribution does not provide ownership, shares or profit entitlement"
- **What We Expect From a Founder** — Time • Knowledge • Network • Integrity • Commitment
- **Who Should Apply?** — 8 categories (Educators, Tech Professionals, Entrepreneurs, Retired Professionals, Community Leaders, Media, Social Workers, Young Professionals)
- **Selection Process** — 5-step timeline: Apply → Review → Conversation → Selection → Induction
- **Transparency** — Foundation bank account, receipts, documented expenditure, financial reporting, governing-body oversight, conflict-of-interest disclosure, no personal ownership
- **Application Form** — Full founding member application to `starhindis.com@gmail.com`

---

## 🔧 Development

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Run production server locally
npm run start
```

All pages are statically prerendered at build time.

---

## 📱 Social Links

- Instagram: https://www.instagram.com/MakkaMadinaAqsa
- Facebook: https://www.facebook.com/MakkaMadinaAqsa
- YouTube: https://www.youtube.com/@StarHindis
- WhatsApp: https://whatsapp.com/channel/0029VbB4Rv1It5rwuKwvst1o
- LinkedIn: https://www.linkedin.com/company/starhindis/
- Threads: https://www.threads.net/MakkaMadinaAqsa
- Linktree: https://linktr.ee/starhindis

---

## 👤 Founder

**Mohammad Ishaq** — Founder & Visionary, Star Hindis
- 🌐 https://www.ishaaq.in
- ▶️ https://www.youtube.com/@StarIshaaq

--

© 2026 Star Hindis Foundation. All Rights Reserved.
*Voices Beyond Borders — Stories Without Limits*
