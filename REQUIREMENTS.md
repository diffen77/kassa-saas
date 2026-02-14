# Krav för Kassasystem i Sverige

## 🏛️ Juridiska krav (Skatteverket)

### Kassaregisterlagen (KRL)
Kassaregisterlagen (2007:592) ställer specifika krav på kassasystem i Sverige.

#### Grundläggande krav:
- **Kassaregister** — System för registrering av försäljning
- **Kontrollenhet** — Certifierad enhet som säkerställer datatillförlitlighet
- **Kvitton** — Obligatoriska för alla transaktioner över 50 SEK
- **Transaktionsloggar** — Permanent lagring av alla transaktioner
- **Z-rapport** — Daglig avstämningsrapport

### ⚠️ Kontrollenhet - KRITISKT

#### Vad är en kontrollenhet?
En kontrollenhet är en certifierad hårdvaru- eller mjukvarukomponent som:
- Säkerställer att transaktionsdata inte kan manipuleras
- Skapar digitala signaturer för varje transaktion
- Lagrar data säkert och oåterkalleligt

#### Certifieringskrav:
- **SP (RISE)** — Sveriges Tekniska Forskningsinstitut certifierar kontrollenheter
- **Kostnader** — Certifiering kan kosta 100k-500k SEK + underhåll
- **Tidsram** — 6-12 månader för certifieringsprocessen
- **Uppdateringar** — Varje mjukvaruuppdatering kräver ny certifiering

#### Alternativ:
1. **Egen certifiering** — Bygga och certifiera egen kontrollenhet
2. **Partnerlösning** — Använda befintlig certifierad leverantör
3. **Cloud-baserad** — Vissa leverantörer erbjuder kontrollenheter som tjänst

### Kvittokrav

#### Obligatoriska uppgifter på kvitto:
- **Företagsinfo** — Org.nr, namn, adress
- **Datum och tid** — För transaktionen
- **Produkter** — Beskrivning, antal, pris
- **Moms** — Uppdelat per momssats (6%, 12%, 25%)
- **Totalbelopp** — Inklusive moms
- **Betalningsmetod** — Kontant, kort, Swish, etc.
- **Transaktionsnummer** — Unikt ID från kontrollenheten

#### Digital kvittohantering:
- **E-post** — Skicka PDF/HTML-kvitto
- **QR-kod** — Länk till digital kvitto
- **SMS** — För mobilnummer
- **Kivra** — Digital brevlåda (integration möjlig)

### Momshantering

#### Momssatser (2026):
- **25%** — Standardsats (de flesta varor/tjänster)
- **12%** — Livsmedel, restaurang, hotell
- **6%** — Böcker, tidningar, kollektivtrafik, viss kultur
- **0%** — Export, vissa finansiella tjänster

#### Krav:
- **Automatisk beräkning** — Baserat på produkttyp
- **Momsrapporter** — Per period för Skatteverket
- **Omvänd momsskyldighet** — För vissa B2B-transaktioner

### Rapporteringskrav

#### Z-rapport (daglig):
- **Försäljningssumma** — Total per dag
- **Momsuppdelning** — Per momssats
- **Betalningsmetoder** — Kontant vs. kort/digitalt
- **Returer/återbetalningar** — Separata poster
- **Rabatter** — Totalsumma rabatter

#### Månatlig/periodisk rapportering:
- **Momsdeklaration** — Till Skatteverket
- **Kassarapport** — Detaljerad transaktionshistorik
- **Revision trails** — För revision och kontroll

## 🔒 Dataskydd & Säkerhet

### GDPR-krav:
- **Personuppgifter** — Minimera insamling av kunddata
- **Samtycke** — För e-post/SMS-kvitton
- **Radera data** — Rätt att bli glömd (customer data)
- **Dataintrång** — Anmälningsskyldighet inom 72h

### Säkerhetskrav:
- **Kryptering** — All data i vila och transport
- **Backup** — Säker lagring av transaktionsdata
- **Åtkomsthantering** — Roller och behörigheter
- **Loggning** — Spårbarhet av systemåtgärder

## 💰 Kostnadsanalys

### Kontrollenhets-certifiering:
- **Initial certifiering:** 200k-500k SEK
- **Underhåll/år:** 50k-100k SEK
- **Uppdateringar:** 50k-200k SEK per uppdatering

### Alternativa lösningar:
- **Partner med certifierad leverantör:** 10-50 SEK/månad per terminal
- **Cloud kontrollenhet:** 5-20 SEK/transaktion
- **Hardware kontrollenhet:** 2k-10k SEK per terminal

## 🎯 MVP-strategi

### Phase 1: Demo/Beta (utan kontrollenhet)
- **Målgrupp:** Testing, utveckling, icke-kommersiell användning
- **Begränsningar:** Kan INTE användas för riktig försäljning
- **Funktioner:** Full POS-funktionalitet minus kontrollenheten

### Phase 2: Partnerlösning
- **Snabb marknadsintroduktion:** Använda befintlig certifierad partner
- **Lägre initial kostnad:** Betala per transaktion istället för certifiering
- **Exempel partners:** Vissa fintech-företag erbjuder detta som tjänst

### Phase 3: Egen certifiering
- **Långsiktig lösning:** Om volymer motiverar investeringen
- **Kräver:** Dedikerat team, betydande kapital, 6-12 månader

## 📚 Referenser

- **Kassaregisterlagen (2007:592)**
- **Skatteförfarandelagen**
- **RISE certification** (kontrollenheter)
- **Skatteverkets riktlinjer för kassasystem**

## 🚨 Risker & Showstoppers

### Höga risker:
1. **Certifieringskostnader** — Kan döda projektet ekonomiskt
2. **Regulatoriska förändringar** — Skatteverket kan ändra krav
3. **Konkurrens** — Etablerade aktörer kan sänka priser

### Mitigering:
- **Partner först** — Börja med partnerlösning
- **Juridisk rådgivning** — Konsultera specialister
- **Pilot-kunder** — Testa med real användning tidigt

---

**Uppdaterad:** 2026-02-14  
**Status:** Under utveckling - kräver validering av juridisk expert