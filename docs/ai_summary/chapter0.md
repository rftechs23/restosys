# Chapter 0 - Project Discovery & Brainstorming

**Project:** Restaurant Management System  
**Client:** Friend's client - Korean casual dining restaurant  
**Location:** Single branch, Philippines  
**Date:** March 2026  

---

## Business Overview

### Type of Restaurant
- Korean casual dining (bibimbap, bulgogi, etc.)
- Staff: 1 Cashier/Admin, 1 Kitchen Staff

### Current State
- Everything on paper
- No tech infrastructure (no domain, hosting, business email)

---

## Systems to Build

| System | Purpose | User | Device |
|--------|---------|------|--------|
| **POS** | Take and manage orders | Cashier | Mobile phone |
| **Online Ordering Website** | Customers pre-order from home | Customer | Browser |
| **Kitchen Display System** | Monitor incoming orders | Kitchen | Monitor (PC + screen) |

### All 3 systems are web-based

---

## Ordering Methods (Co-existing)

| Method | Who Orders | Where | Payment |
|--------|-----------|-------|---------|
| **Table QR** | Customer dine-in | Scans table QR → website | Cash or QR at counter |
| **Walk-in (POS)** | Cashier enters order | At the counter | Cash or QR at counter |
| **Online Pre-order** | Customer at home | Website | QR → upload receipt → admin verifies |

> **Note:** Walk-in customers are encouraged to use POS (cashier) instead of website ordering.

---

## Payment

- **Dine-in:** Cash or QR (customer shows payment, cashier confirms)
- **Online Pre-order:** Manual QR payment with receipt upload and admin verification

### Online Pre-order Payment Flow
1. Customer pays via QR code
2. Uploads receipt screenshot
3. Admin verifies payment
4. If approved → order goes to kitchen
5. If rejected → customer re-uploads

---

## Order Status Flow

```
PRE-ORDER:    Pending → Payment Verification → Accepted → Cooking → Ready → Served
TABLE QR / WALK-IN:    Pending → Accepted → Cooking → Ready → Served
```

---

## Business Rules

1. **All orders go to ONE Kitchen Queue** - Kitchen doesn't care where the order came from
2. **QR codes on tables** - Links dine-in orders to specific tables
3. **Customer pre-orders + dine-in can co-exist** - Customer pre-orders online, arrives, can still order more via table QR or cashier
4. **No upfront payment for dine-in** - Pay at counter when done
5. **All online/website orders require upfront payment** - Manual QR receipt verification

---

## Tech Stack

- **Backend:** ASP.NET Core 8
- **Frontend:** React + Vite
- **UI Library:** MUI
- **Deployment:** All web

> TODO: Evaluate if MUI should be used for public-facing website or keep it for internal systems (POS, Kitchen Display) only.

---

## Open Items (Deferred)

- [ ] Infrastructure setup (domain, hosting, email)
- [ ] Monthly infrastructure cost budget
- [ ] Database schema design
- [ ] API design
- [ ] Development order / MVP scope
- [ ] Tech stack evaluation (MUI for public website?)

---

## Ownership & Support

| Role | Owner |
|------|-------|
| Development | Developer (you) |
| Tech Support (long-term) | Developer (you) |
| Day-to-day system management | Client's staff |
| Client relationship | Friend |

---

## Workspace

```
D:\Ralph's Folder\github\source\restosys\
```

---

*Checkpoint: Chapter 0 - Business rules and discovery completed. Ready to move to development planning.*
