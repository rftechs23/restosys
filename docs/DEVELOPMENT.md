# RestoSys - Restaurant Management System

**Project:** Korean casual dining restaurant management system  
**Client:** Friend's client - single branch, Philippines  
**Date:** March 2026

---

## Project Description

A full-stack restaurant management system with 3 client apps consuming a single backend API:
- **POS** — Point of Sale for cashier to take walk-in and table QR orders
- **KDS** — Kitchen Display System for kitchen staff to monitor and update order statuses
- **Web** — Customer-facing online ordering website (pre-orders with QR payment)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | ASP.NET Core 8 |
| Frontend | React + Vite + Tailwind CSS + TypeScript |
| Database | SQL Server + EF Core |
| Apps | 3 separate React apps sharing 1 API |
| Styling | Tailwind CSS (unified across all apps) |
| HTTP Client | Axios |

---

## Repository Structure

```
restosys/
  ├── src/
  │    ├── api/
  │    │    ├── Controllers/
  │    │    │    └── HealthController.cs
  │    │    ├── Program.cs
  │    │    ├── appsettings.json
  │    │    └── RestoSys.Api.csproj
  │    ├── pos/
  │    │    ├── src/
  │    │    │    ├── App.tsx
  │    │    │    ├── index.css
  │    │    │    └── main.tsx
  │    │    ├── vite.config.ts
  │    │    ├── tailwind.config.js
  │    │    └── package.json
  │    ├── kds/
  │    ├── web/
  │    └── shared/
  │         ├── src/
  │         │    ├── types/
  │         │    │    └── order.ts
  │         │    ├── config.ts
  │         │    └── index.ts
  │         ├── tailwind.config.js
  │         └── tsconfig.json
  ├── docs/
  │    ├── ARCHITECTURE.md
  │    └── DEVELOPMENT.md
  └── restosys.sln
```

---

## Database

- **Server:** `TSO-LT82\SQLEXPRESS`
- **Database:** `restosys`
- **Auth:** Windows Authentication
- **Connection:** `Server=TSO-LT82\SQLEXPRESS;Database=restosys;Trusted_Connection=True;TrustServerCertificate=True;`

---

## Running the System

### Terminal 1 — API
```bash
cd src/api
dotnet run
```
Runs on: `http://localhost:5009`

### Terminal 2 — POS
```bash
cd src/pos
npm run dev
```
Runs on: `http://localhost:5173`

### Terminal 3 — KDS
```bash
cd src/kds
npm run dev
```
Runs on: `http://localhost:5174`

### Terminal 4 — Web
```bash
cd src/web
npm run dev
```
Runs on: `http://localhost:5175`

---

## Dev Commands

### API
```bash
dotnet build          # Build
dotnet run            # Run
dotnet build --release # Release build
```

### React Apps
```bash
npm run dev           # Dev server with HMR
npm run build         # Production build
npm run lint          # Lint (if configured)
```

---

## Shared Layer

`src/shared/` contains design tokens and TypeScript types used by all 3 React apps:
- **Tailwind config** — color palette, fonts, spacing (copied to each app's `tailwind.config.js`)
- **Types** — `Order`, `OrderItem`, `MenuItem`, `OrderStatus`, etc.
- **Config** — `API_BASE_URL`, `APP_PORTS`

> Currently shared files are duplicated per app. When patterns stabilize, extract to an npm package or monorepo shared workspace.

---

## Development Checklist

### Phase 1 — Foundation (Current)
- [x] Project scaffolding (CP-1)
- [x] .NET API scaffold with EF Core + SQL Server
- [x] React + Vite apps scaffolded (POS, KDS, Web)
- [x] Tailwind CSS configured across all apps
- [x] Shared Tailwind design tokens
- [x] Shared TypeScript types scaffold
- [x] All apps build successfully
- [ ] Database schema design (EF Core models)
- [ ] API endpoint implementation
- [ ] Menu catalog data (from client)

### Phase 2 — POS MVP
- [ ] Menu management (CRUD)
- [ ] Order creation (walk-in)
- [ ] Order list view
- [ ] Order status updates
- [ ] Table QR integration

### Phase 3 — KDS MVP
- [ ] Real-time order queue
- [ ] Status update buttons
- [ ] Order filtering (by status)

### Phase 4 — Online Ordering Website
- [ ] Customer menu browsing
- [ ] Pre-order checkout
- [ ] QR payment flow
- [ ] Payment receipt upload
- [ ] Admin payment verification

### Phase 5 — Infrastructure & Deployment
- [ ] Domain setup
- [ ] Hosting (production)
- [ ] Business email
- [ ] CI/CD pipeline
- [ ] QR code generation

---

## Checkpoints

| ID | Date | Summary | Status |
|----|------|---------|--------|
| CP-0 | Mar 2026 | Business discovery, tech stack decisions | Locked |
| CP-1 | Mar 2026 | Project scaffolding, all apps build clean | Locked |

---

## Notes

- All 3 client apps share the same Tailwind design tokens (`primary-*`, `neutral-*`, `success`, `warning`, `danger`, `info`)
- KDS uses a dark theme (bg-neutral-800) to reduce eye strain in kitchen
- POS and Web use light theme (bg-neutral-50 / bg-white)
- Shared types are currently imported via relative path (`../../shared/src`). Vite alias `@shared` is configured but not yet wired up
- API runs on `http://localhost:5009` (HTTP only, no HTTPS in dev)
- API health endpoint available at `GET /api/health`
- Frontend `API_BASE_URL` configured to `http://localhost:5009` in `src/shared/src/config.ts`
