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

| # | Channel | Language | Handle |
|---|---|---|---|
| 01 | Star Hindis | हिन्दी | `@StarHindis` |
| 02 | Star Hindis | اردو | `@StarHindisUrdu` |
| 03 | Star Hindis | தமிழ் | `@StarHindisTamil` |
| 04 | Star Hindis | తెలుగు | `@StarHindisTelugu` |
| 05 | Star Hindis | বাংলা | `@StarHindisBengali` |
| 06 | Star Hindis | मराठी | `@StarHindisMarathi` |
| 07 | Star Hindis | ગુજરાતી | `@StarHindisGujarati` |
| 08 | Star Hindis | ಕನ್ನಡ | `@StarHindisKannada` |
| 09 | Star Hindis | മലയാളം | `@StarHindisMalayalam` |
| 10 | Star Hindis | ਪੰਜਾਬੀ | `@StarHindisPunjabi` |
| 11 | Star Hindis | ଓଡ଼ିଆ | `@StarHindisOdia` |
| 12 | Star Hindis | অসমীয়া | `@StarHindisAssamese` |
| 13 | Star Hindis English | English | `@StarHindisEnglish` |
| 14 | Star Hindis Arabic | العربية | `@StarHindisArabic` |
| 15 | Star Hindis French | Français | `@StarHindisFrench` |
| 16 | Star Hindis German | Deutsch | `@StarHindisGerman` |
| 17 | Star Hindis Spanish | Español | `@StarHindisSpanish` |
| 18 | Star Hindis Portuguese | Português | `@StarHindisPortuguese` |
| 19 | Star Hindis Russian | Русский | `@StarHindisRussian` |
| 20 | Star Hindis Japanese | 日本語 | `@StarHindisJapanese` |
| 21 | Star Hindis Mandarin | 中文 | `@StarHindisChinese` |
| 22 | Star Hindis Turkish | Türkçe | `@StarHindisTurkish` |
| 23 | Star Hindis Sanskrit | संस्कृत | `@StarHindisSanskrit` |
| 24 | Star Hindis Persian | فارسی | `@StarHindisPersian` |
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

- Instagram: https://www.instagram.com/StarHindis
- Facebook: https://www.facebook.com/StarHindis
- YouTube: https://www.youtube.com/@StarHindis
- WhatsApp: https://whatsapp.com/channel/0029VbB4Rv1It5rwuKwvst1o
- LinkedIn: https://www.linkedin.com/company/starhindis/
- Threads: https://www.threads.net/@StarHindis
- Linktree: https://linktr.ee/starhindis

---

## 👤 Founder

**Mohammad Ishaq** — Founder & Visionary, Star Hindis
- 🌐 https://www.ishaaq.in
- ▶️ https://www.youtube.com/@StarIshaaq

---

## 🔐 Admin Credentials

Seed tenant: **shweta-computers**
- Email: admin@shwetacomputers.in
- Password: Admin@123

---

© 2026 Star Hindis Media Network. All Rights Reserved.
*Voices Beyond Borders — Stories Without Limits*
