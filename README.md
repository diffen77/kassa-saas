# Kassa SaaS 💳

> Modernt svenskt kassasystem som SaaS — billigare och enklare än Trivec/Onslip

**Målgrupp:** Småföretagare inom mat/restaurang/events

## 🎯 Vision

Vi bygger nästa generations kassasystem för svenska småföretagare. Modern UX, AI-funktioner, svenska språket och support, samt konkurrenskraftiga priser.

### Varför bygga ett nytt kassasystem?

**Nuvarande lösningar har brister:**
- **Zettle/iZettle** — Begränsad lagerhantering
- **SumUp** — Inga restaurangfunktioner
- **Trivec** — Dyrt, gammalmodigt gränssnitt
- **Onslip** — Bra men kan göras bättre
- **Shopbox** — Begränsad funktionalitet

**Vad gör vi bättre:**
- ✅ Modern UX (iPad/tablet-first design)
- ✅ AI-funktioner (automatisk bokföring, smart lagerhantering)
- ✅ Konkurrenskraftiga priser (SaaS: fast månadskostnad + låg transaktionsavgift)
- ✅ Svensk support och lokalisering
- ✅ Integrationer: Swish, Fortnox, Klarna, Kivra

## 🏗️ Tech Stack

### Frontend
- **Dashboard/Admin:** Next.js 14 (TypeScript)
- **POS Klient:** React Native eller PWA (iPad-optimerad)
- **UI Framework:** Tailwind CSS + Shadcn/ui

### Backend
- **Databas:** PostgreSQL
- **Backend:** Next.js API Routes eller separata Node.js/Express
- **Betalningar:** Stripe Connect
- **Hosting:** Vercel/Railway/egen server

### Integrationer
- **Swish** — Mobile payments
- **Fortnox** — Bokföring/ekonomi
- **Klarna** — BNPL för större köp
- **Kivra** — Digital kvittohantering

## 📋 MVP Features

### Phase 1: Grundläggande POS
- [ ] **Landing page** — Produktinfo + väntelista
- [ ] **Kassa-UI** — Enkel POS-vy (produkter, varukorg, betala)
- [ ] **Produkthantering** — CRUD för produkter (priser, moms, kategorier)
- [ ] **Kvittohantering** — Digital kvitto (QR-kod/email)
- [ ] **Dagrapport** — Z-rapport och försäljningsstatistik

### Phase 2: Avancerade funktioner
- [ ] **Lagerhantering** — Stock tracking, low stock alerts
- [ ] **Personalhantering** — Roller, behörigheter, arbetstid
- [ ] **Rabatter & kampanjer** — Flexible pricing rules
- [ ] **Kundregister** — Lojalitetssystem
- [ ] **Rapporter** — Omfattande analytics dashboard

### Phase 3: Integrationer & AI
- [ ] **Fortnox-integration** — Automatisk bokföring
- [ ] **Swish/Klarna** — Fler betalningsalternativ
- [ ] **AI-assistert lager** — Predict demand, auto-reorder
- [ ] **AI-bokföring** — Smart kategorisering av transaktioner

## ⚠️ Juridiska krav (Sverige)

### Kritiskt: Kontrollenhet
- **LAG-KRAV:** Certifierad kontrollenhet krävs för produktion
- **Utmaning:** Certifieringsprocessen kan vara komplex och dyr
- **Lösning:** Undersök partnerskap eller egencertifiering
- **MVP:** Kan köras som demo utan certifiering

### Andra krav
- **Kassaregisterlagen** — Kvitton och transaktionsloggar
- **Momsrapportering** — Automatisk moms-beräkning och rapportering
- **Z-rapport** — Daglig avstämning
- **Dataskydd** — GDPR-compliance

## 🚀 Komma igång

```bash
# Klona projektet
git clone https://github.com/diffen77/kassa-saas.git
cd kassa-saas

# Installera dependencies (när Next.js är setup)
npm install

# Starta development server
npm run dev
```

## 📁 Projektstruktur

```
kassa-saas/
├── apps/
│   ├── web/          # Next.js dashboard/admin
│   ├── pos/          # POS klient (React Native/PWA)
│   └── api/          # Backend API (om separat)
├── packages/
│   ├── ui/           # Shared UI components
│   ├── db/           # Database schema & migrations
│   └── shared/       # Shared utilities
├── docs/
│   ├── REQUIREMENTS.md
│   ├── COMPETITOR-ANALYSIS.md
│   └── CERTIFICATION.md
└── README.md
```

## 🤝 Bidrag

Detta är ett early-stage projekt. Bidrag välkomnas när grundstrukturen är på plats.

## 📄 Licens

MIT License (preliminärt)

---

**Status:** 🚧 Under utveckling - Startad 2026-02-14

**Kontakt:** [Lägg till kontaktinfo]