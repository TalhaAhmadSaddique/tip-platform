# TIP — Threat Intelligence Platform
## Documentation Index

> Open any `.html` file directly in your browser to view interactive diagrams rendered with Mermaid.js.

---

## Architecture Diagrams

Shows the **system design evolution** from MVP to full production.

| Version | File | Description |
|---|---|---|
| **v1 — MVP** | [architecture/arch-v1.html](./architecture/arch-v1.html) | Pure frontend, static JSON data, no backend |
| **v2 — API Layer** | [architecture/arch-v2.html](./architecture/arch-v2.html) | Service abstraction layer, JWT auth, mock API |
| **Final — Production** | [architecture/arch-final.html](./architecture/arch-final.html) | Full stack: FastAPI + PostgreSQL + Redis + TI feeds + AI |

### Evolution Summary

```
v1: Browser → React → JSON files
         ↓
v2: Browser → React → Service Layer → Mock API → JSON
         ↓
Final: Browser → CDN → React → API Gateway → Backend → DB + Redis + ES
                                                    ↓
                                         MISP · VirusTotal · Shodan · NVD · OpenAI
```

---

## ERD Diagrams

Shows the **database schema evolution** from basic to full production.

| Version | File | Entities | Description |
|---|---|---|---|
| **v1 — Core** | [erd/erd-v1.html](./erd/erd-v1.html) | 3 | ThreatActor, IOC, CVE |
| **v2 — Extended** | [erd/erd-v2.html](./erd/erd-v2.html) | 8 | + Campaign, Tool, DarkWebAlert, Forecast, Report |
| **Final — Production** | [erd/erd-final.html](./erd/erd-final.html) | 13 | + User, Role, Organization, TTP, AuditLog |

### Entity Count by Version

```
v1:    ThreatActor ── IOC ── CVE
                  (3 entities)

v2:    + Campaign + Tool + DarkWebAlert + ThreatForecast + Report
                  (8 entities)

Final: + User + Role + Organization + TTP + ThreatActor_TTP + AuditLog
                  (13 entities, 20+ relationships)
```

---

## How to View

Simply open any `.html` file in your browser:

```bash
# From project root
open docs/architecture/arch-v1.html
open docs/erd/erd-final.html

# Or on Linux
xdg-open docs/architecture/arch-final.html
```

All diagrams load Mermaid.js from CDN and render automatically. Requires internet connection for first render.

---

## Tech Stack (MVP — v1)

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript |
| Bundler | Vite 8.x |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| Icons | Lucide React |
| Routing | React Router DOM v6 |
| Diagrams | Mermaid.js |

---

*TIP v1.0.0 — MVP Build — May 2026*
