# TIP — Threat Intelligence Platform

> A modular, open-source Threat Intelligence Platform (MVP) built for security analysts — aggregating multi-source threat data into a unified dark-themed analyst dashboard.

![TIP Dashboard](./src/assets/hero.png)

---

## Overview

TIP is a full-featured Threat Intelligence Platform designed for SOC analysts, threat hunters, and incident responders. It consolidates intelligence from multiple external feeds — including open-source TI platforms, commercial APIs, and dark web sources — into a single, searchable, analyst-friendly interface.

The current build is an **MVP frontend** with realistic dummy data, designed to demonstrate the full platform vision. The architecture is designed to plug directly into a real FastAPI backend with PostgreSQL and live feed ingestion workers.

---

## Modules

| # | Module | Description |
|---|---|---|
| 1 | **Dashboard** | Live metrics overview — total IOCs, CVEs, threat actors, dark web alerts. Threat activity trend charts (6-month), sector risk scoring, recent activity feed, actor motivation distribution |
| 2 | **Threat Actors** | APT group profiles with origin, motivation, aliases, active campaigns, tools, and target sectors. Each actor has a dedicated detail page with a **MITRE ATT&CK® Navigator heatmap** showing TTP coverage across all 14 tactics |
| 3 | **IOCs** | Multi-type indicator database — IP Addresses, Domains, File Hashes (MD5/SHA1/SHA256), and URLs. Columns include confidence score, severity, source feed, first/last seen, tags, and report count |
| 4 | **CVEs** | Vulnerability tracker with CVSS score rings, severity badges, patch status, exploit-available and exploited-in-wild flags, CWE classification, affected products, and threat actor linkage |
| 5 | **Dark Web Monitor** | Live feed from dark web sources — data leaks, credential dumps, ransomware blog posts, malware/zero-day sales, IAB listings, DDoS services, and hacker forum posts. Includes source, actor, price, and analyst verification flag |
| 6 | **Threat Forecasting** | AI-assisted prediction engine showing Threat Actor → Organization attack probability matrix with expandable detail (attack vectors, TTPs, confidence, time window). Includes sector risk bar chart and trend forecasting |
| 7 | **AI Assistant** | Natural language threat intelligence query interface. Ask about threat actors, IOCs, CVEs, dark web alerts, MITRE ATT&CK TTPs, and forecasts. Powered by GPT-4o with context from all integrated TI feeds |
| 8 | **Reports** | TLP-classified intelligence reports (TLP:RED / AMBER / GREEN / WHITE) with full viewer modal, executive summary, structured sections, tags, author, and PDF download |

---

## Data Sources

### Open & Commercial Threat Intelligence Feeds

| Source | Type | Data Provided |
|---|---|---|
| **MISP** | Open TI Platform | IOC sharing, event correlation, threat actor attribution |
| **OpenCTI** | CTI Platform | Structured threat intelligence, relationship mapping |
| **VirusTotal** | Commercial API | File hash, URL, domain, IP reputation and detections |
| **Shodan** | Asset Intelligence | Internet-exposed asset discovery and fingerprinting |
| **AbuseIPDB** | IP Reputation | Community-reported malicious IP addresses |
| **NVD / NIST** | CVE Feed | National Vulnerability Database — CVE details and CVSS scores |
| **Vendor Advisories** | Vuln Intelligence | Microsoft MSRC, Fortinet PSIRT, VMware, Apache advisories |

### Dark Web Sources — RPA / Multi-Source Scraping

| Source | Type | Data Collected |
|---|---|---|
| **BreachForums** | Hacker Forum | Data leak posts, credential dumps, database sales |
| **XSS.is** | Russian Forum | Initial access broker listings, exploit sales, discussions |
| **LockBit 4.0 Leak Site** | Ransomware Blog | Victim announcements, published exfiltrated data |
| **ALPHV / BlackCat** | Ransomware Blog | Victim listings, negotiation leaks |
| **Cl0p Leak Site** | Ransomware Blog | Supply chain attack victim data |
| **Onion Paste Sites** | Paste Dumps | Anonymous credential and data dumps |
| **Dark Marketplaces** | Marketplace | Malware source code, zero-day exploits, RDP/VPN access sales |
| **Telegram Channels** | Messaging | Threat actor announcements, leaked data, tool releases |
| **0day.today (Onion)** | Exploit Market | Zero-day exploit listings with pricing |

### Dark Web Scraping Pipeline — RPA Architecture

Dark web data collection uses a multi-layered **Robotic Process Automation (RPA)** pipeline:

```
Tor Browser (via Selenium / Playwright)
        ↓
Scheduled Celery Beat Workers (per source)
        ↓
Per-Source HTML Parsers (forum-specific structure)
        ↓
NLP Relevance Filter (keyword + named entity extraction)
        ↓
Deduplication Engine (hash-based)
        ↓
PostgreSQL — dark_web_alerts table
        ↓
Analyst Verification Flag → TIP Dashboard
```

Sources scraped: `BreachForums` · `XSS.is` · `Ransomware leak sites` · `Onion paste dumps` · `Telegram (MTProto API)` · `Dark marketplaces`

---

## Threat Actors Tracked (MVP)

| Actor | Origin | Motivation | Risk |
|---|---|---|---|
| **APT28** (Fancy Bear) | 🇷🇺 Russia | Espionage | Critical |
| **Lazarus Group** (Hidden Cobra) | 🇰🇵 North Korea | Financial / Espionage | Critical |
| **Cozy Bear** (APT29 / NOBELIUM) | 🇷🇺 Russia | Espionage | Critical |
| **APT41** (Double Dragon) | 🇨🇳 China | Espionage / Financial | Critical |
| **Sandworm** (Voodoo Bear) | 🇷🇺 Russia | Sabotage / Disruption | Critical |
| **Charming Kitten** (APT35) | 🇮🇷 Iran | Espionage / Influence | High |

---

## MITRE ATT&CK® Integration

Each threat actor profile includes a **custom ATT&CK Navigator heatmap** showing:
- All 14 MITRE tactics as column headers
- Each technique as a color-coded cell (Red = High usage, Orange = Medium, Yellow = Low)
- Usage score (0–100%) based on observed campaign frequency
- Direct link to the official MITRE ATT&CK Navigator

---

## Architecture

Three design versions are documented in `/docs/architecture/`:

| Version | File | Description |
|---|---|---|
| **v1 — MVP** | `docs/architecture/arch-v1.html` | React frontend + static JSON — current build |
| **v2 — API Layer** | `docs/architecture/arch-v2.html` | Service abstraction + JWT auth + mock API |
| **Final — Production** | `docs/architecture/arch-final.html` | FastAPI + PostgreSQL + Redis + TI feed ingestion workers + AI |

### Production Architecture Flow

```
External TI Feeds (MISP · VT · NVD · Dark Web)
        ↓
FastAPI Ingestion Workers (Celery background tasks — one per source)
        ↓
PostgreSQL Tables (threat_actors · iocs · cves · dark_web_alerts · forecasts)
        ↓
FastAPI REST API Routes (/api/v1/threat-actors · /iocs · /cves · /forecasts · /ai/chat)
        ↓
React Frontend (API Service Layer — src/services/api.ts)
        ↓
Analyst Browser (via Cloudflare Tunnel / Nginx reverse proxy)
```

---

## Database Schema (ERD)

Three schema versions documented in `/docs/erd/`:

| Version | File | Entities | What's Included |
|---|---|---|---|
| **v1 — Core** | `docs/erd/erd-v1.html` | 3 | ThreatActor, IOC, CVE |
| **v2 — Extended** | `docs/erd/erd-v2.html` | 8 | + Campaign, Tool, DarkWebAlert, ThreatForecast, Report |
| **Final — Production** | `docs/erd/erd-final.html` | 13 | + User, Role, Organization, TTP, ThreatActorTTP, AuditLog |

Open any `.html` file directly in browser — diagrams render with Mermaid.js (requires internet for CDN).

---

## Tech Stack

### Frontend (Current MVP)

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Bundler | Vite 8.x |
| Styling | Tailwind CSS v3 (dark theme) |
| Charts | Recharts |
| Icons | Lucide React |
| Routing | React Router DOM v6 |
| State | React useState / Context |

### Backend (Planned — Production)

| Layer | Technology |
|---|---|
| API Framework | FastAPI (Python) |
| ORM | SQLAlchemy + Alembic migrations |
| Primary Database | PostgreSQL |
| Caching | Redis |
| Search | Elasticsearch |
| Task Queue | Celery + Redis broker |
| AI | OpenAI GPT-4o + RAG / Embeddings |
| Scraping | Selenium / Playwright + Tor |
| Auth | JWT Bearer + OAuth2 / SAML SSO |
| Deployment | Docker + Kubernetes + Nginx |

---

## Environment Configuration

Copy `.env.example` to `.env` and fill in your API keys:

```bash
cp .env.example .env
```

Key variables covered:

```
VITE_API_BASE_URL        # FastAPI backend URL
VITE_DB_HOST/PORT/NAME   # PostgreSQL connection
VITE_REDIS_HOST          # Redis cache
VITE_ELASTIC_URL         # Elasticsearch
VITE_MISP_API_KEY        # MISP TI feed
VITE_OPENCTI_API_KEY     # OpenCTI platform
VITE_VIRUSTOTAL_API_KEY  # VirusTotal
VITE_SHODAN_API_KEY      # Shodan
VITE_ABUSEIPDB_API_KEY   # AbuseIPDB
VITE_NVD_API_KEY         # NVD CVE feed
VITE_OPENAI_API_KEY      # GPT-4o AI assistant
VITE_DARKWEB_API_KEY     # Dark web monitoring feed
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+

### Installation

```bash
# Clone the repository
git clone https://github.com/TalhaAhmadSaddique/tip-platform.git
cd tip-platform

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev -- --host
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Expose via Cloudflare Tunnel (for demo / remote access)

```bash
# Terminal 1 — run the app
npm run dev -- --host

# Terminal 2 — create public tunnel
cloudflared tunnel --url http://localhost:5173
```

---

## Project Structure

```
tip-platform/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Shared UI components (SeverityBadge, etc.)
│   ├── data/              # Dummy JSON data (MVP)
│   │   ├── threatActors.json
│   │   ├── iocs.json
│   │   ├── cves.json
│   │   ├── darkweb.json
│   │   ├── forecasts.json
│   │   └── aiResponses.json
│   ├── layouts/           # Sidebar, Topbar, MainLayout
│   ├── modules/           # Feature modules
│   │   ├── dashboard/
│   │   ├── threat-actors/ # Includes MitreHeatmap.tsx
│   │   ├── iocs/
│   │   ├── cves/
│   │   ├── darkweb/
│   │   ├── forecasting/
│   │   ├── ai-assistant/
│   │   └── reports/
│   ├── App.tsx            # Router setup
│   ├── main.tsx           # Entry point
│   └── index.css          # Tailwind + global styles
├── docs/
│   ├── architecture/      # System architecture diagrams (v1, v2, final)
│   └── erd/               # Database ERD diagrams (v1, v2, final)
├── .env                   # Environment variables (gitignored)
├── .env.example           # Environment template
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## Roadmap

- [x] MVP frontend with all 8 modules
- [x] MITRE ATT&CK Navigator heatmap per threat actor
- [x] TA vs Organization threat forecasting matrix
- [x] Dark web monitoring feed
- [x] AI Assistant (rule-based, scripted responses)
- [x] TLP-classified report viewer
- [x] Architecture & ERD documentation (v1 → Final)
- [ ] FastAPI backend with PostgreSQL
- [ ] Live TI feed ingestion workers (MISP, VirusTotal, NVD)
- [ ] Dark web RPA scraping pipeline (Tor + Selenium)
- [ ] Real OpenAI GPT-4o integration with RAG
- [ ] JWT authentication + RBAC
- [ ] Elasticsearch full-text IOC search
- [ ] Docker + Kubernetes deployment

---

## Documentation

| Document | Location |
|---|---|
| Architecture v1 (MVP) | `docs/architecture/arch-v1.html` |
| Architecture v2 (API Layer) | `docs/architecture/arch-v2.html` |
| Architecture Final (Production) | `docs/architecture/arch-final.html` |
| ERD v1 (Core Entities) | `docs/erd/erd-v1.html` |
| ERD v2 (Extended Model) | `docs/erd/erd-v2.html` |
| ERD Final (Production Schema) | `docs/erd/erd-final.html` |

---

*TIP v1.0.0 — MVP Build — May 2026*
