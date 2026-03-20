# Restaurant Management System - Architecture & Decisions

**Last Updated:** March 2026

---

## Tech Stack (Locked ✓)

| Layer | Technology |
|-------|------------|
| Backend | ASP.NET Core 8 |
| Frontend | React + Vite + Tailwind CSS + TypeScript |
| Database | SQL Server + EF Core |
| Apps | 3 separate React apps (POS, KDS, Web) |
| API | 1 shared ASP.NET Core API |

---

## System Overview

| App | Purpose | User | Device |
|-----|---------|------|--------|
| POS | Take and manage orders | Cashier | Mobile phone |
| KDS | Monitor incoming orders | Kitchen | Monitor (PC + screen) |
| Web | Customer online ordering | Customer | Browser |

**Repo structure:**
```
restosys/
  ├── src/api/           (ASP.NET Core 8 API)
  ├── src/pos/           (Cashier/POS React app)
  ├── src/kds/           (Kitchen Display React app)
  ├── src/web/           (Customer Online Ordering React app)
  ├── src/shared/       (Design tokens, common TypeScript types)
  └── docs/
        └── ARCHITECTURE.md
```

---

## Business Rules (Locked ✓)

1. All orders go to ONE Kitchen Queue — kitchen doesn't care where the order came from
2. QR codes on tables link dine-in orders to specific tables
3. Customer pre-orders + dine-in can co-exist
4. No upfront payment for dine-in — pay at counter when done
5. All online/website orders require upfront payment — manual QR receipt verification

---

## Order Types

| Method | Who Orders | Payment |
|--------|-----------|---------|
| Table QR | Customer dine-in | Cash or QR at counter |
| Walk-in (POS) | Cashier enters order | Cash or QR at counter |
| Online Pre-order | Customer at home | QR receipt upload + admin verification |

---

## Order Status Flow

```
PRE-ORDER:    Pending → Payment Verification → Accepted → Cooking → Ready → Served
TABLE QR / WALK-IN:    Pending → Accepted → Cooking → Ready → Served
```

---

## Ordering & Payment

- **Dine-in:** Cash or QR (customer shows payment, cashier confirms)
- **Online Pre-order:** Customer pays via QR → uploads receipt → admin verifies → accepted or rejected

---

## Open Items (Deferred)

- [ ] Database schema design (EF Core models)
- [ ] API endpoint design
- [ ] Menu catalog from client (items, categories, prices)
- [ ] Infrastructure setup (domain, hosting, email)
- [ ] Monthly infrastructure cost budget
- [ ] QR code strategy (static QR per table → website URL)

---

## Ownership & Support

| Role | Owner |
|------|-------|
| Development | Developer |
| Tech Support (long-term) | Developer |
| Day-to-day system management | Client's staff |
| Client relationship | Friend |

---

## Checkpoints

### ✓ Changelog

| ID | Date | Summary | Status |
|----|------|---------|--------|
| CP-0 | Mar 2026 | Business discovery, tech stack decisions, 1 API + 3 clients, Tailwind CSS unified styling | Locked |
| CP-1 | Mar 2026 | Project scaffolding completed — .NET API, 3 React apps, Tailwind CSS, shared types. All apps build clean. Ready for database schema and API implementation. | Locked |

---

*CP-0, CP-1 Locked — All items are immutable. New decisions go in a new checkpoint.*
