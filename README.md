# 🚗 AutoCare Nepal — Enterprise Automotive Service Booking & Management Platform

[![React 19](https://img.shields.io/badge/Frontend-React_19-blue.svg?style=flat-square&logo=react)](https://react.dev/)
[![Express.js](https://img.shields.io/badge/Backend-Express.js-lightgrey.svg?style=flat-square&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green.svg?style=flat-square&logo=mongodb)](https://www.mongodb.com/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF.svg?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TanStack Router](https://img.shields.io/badge/Routing-TanStack_Router-FF4154.svg?style=flat-square)](https://tanstack.com/router)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Payment Gateways](https://img.shields.io/badge/Payments-eSewa_%7C_Khalti-red.svg?style=flat-square)](https://esewa.com.np)

**AutoCare Nepal** is an enterprise-grade, full-stack automotive service booking, real-time vehicle status tracking, and administrative management platform engineered specifically for the Nepalese automotive industry. Built on a modern **MERN Stack** architecture (MongoDB, Express, React 19, Node.js), it delivers a seamless end-to-end operational portal connecting vehicle owners (customers), service technicians, workshop managers, and system security administrators.

---

## 📋 Table of Contents

- [🌟 Core System Architecture & Modules](#-core-system-architecture--modules)
  - [👤 Customer Portal](#-customer-portal)
  - [📊 Administrative Control Dashboard](#-administrative-control-dashboard)
  - [🛡️ Superadmin Security & Governance](#-superadmin-security--governance)
- [💳 Payment Gateway Protocols](#-payment-gateway-protocols)
  - [1. eSewa Integration (e-Pay v2 REST Protocol)](#1-esewa-integration-e-pay-v2-rest-protocol)
  - [2. Khalti Integration (KPG-1 Popup Widget Protocol)](#2-khalti-integration-kpg-1-popup-widget-protocol)
- [📈 Analytics Engine & Growth Delta Logic](#-analytics-engine--growth-delta-logic)
- [🛠️ Technology Stack](#️-technology-stack)
- [📐 System Architecture Diagram](#-system-architecture-diagram)
- [🔌 REST API Reference](#-rest-api-reference)
- [🚀 Setup & Installation](#-setup--installation)
- [👤 Seeded Test Credentials](#-seeded-test-credentials)
- [📧 Email Notification Service (SMTP)](#-email-notification-service-smtp)
- [📝 API Request Specifications](#-api-request-specifications)


---

## 🌟 Core System Architecture & Modules

### 👤 Customer Portal
* **Dynamic Service Catalog**: Interactive showcase of standard and premium automotive services (Foam Washing, Engine Detailing, Wheel Alignment & Balancing, Full Synthetic Oil Replacement, Complete Diagnostic Inspection) detailing feature sets, pricing matrices, and estimated durations.
* **Multi-Step Checkout Engine**: Streamlined booking wizard gathering vehicle metrics, pickup/drop logistics preferences, date/time scheduling slots, and integrated digital payment choices.
* **Real-Time Service Tracker**: Milestone progress tracker showing vehicle status from Booking Confirmed -> Vehicle Inspection -> Service In-Progress -> Quality Assurance -> Ready for Delivery.
* **Persisted Customer Chat Support**: Instant real-time chat interface connecting customers with automated workshop support agents.
* **Loyalty & Tier Rewards Program**: Automated point calculation on checkout (10% rebate per order) with tier progression thresholds (**Bronze**, **Silver**, **Gold**, **Platinum**) unlocking exclusive service discounts.
* **Digital Garage**: Personal vehicle repository allowing users to save, manage, and pre-select multiple vehicles for rapid checkout.

### 📊 Administrative Control Dashboard
* **Analytics Visualization Suite**: Dynamic interactive charts powered by `Recharts` displaying monthly revenue distributions, service demand breakdown, and weekly booking volume metrics.
* **Operations Manager**: Centralized operational table views with real-time status toggles, filtering, and manual booking overrides.
* **Technician Dispatch System**: Assign dedicated mechanics/technicians to active bookings and update estimated completion times (ETA).
* **Customer Logbook**: Index of customer accounts with activity history, order frequency, and account management tools.

### 🛡️ Superadmin Security & Governance
* **Immutable Audit Trail**: Comprehensive logging of critical platform actions (user registrations, logins, payment verifications, status modifications) enriched with IP tracking and severity levels (`info`, `warn`, `critical`).
* **Role-Based Access Control (RBAC)**: Fine-grained permission matrices enforcing access boundaries across Customer, Admin, and Superadmin tiers.
* **Live Threat Shield**: Computerized status monitoring displaying simulated network throughput, server health, and security metrics.

---

## 💳 Payment Gateway Protocols

AutoCare Nepal features native backend integration with Nepal's primary digital payment platforms: **eSewa** and **Khalti**.

### 1. eSewa Integration (e-Pay v2 REST Protocol)

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Frontend as Vite React SPA
    participant Server as Express REST API
    participant eSewa as eSewa Gateway Endpoint

    Customer->>Frontend: Selects eSewa & Submits Booking
    Frontend->>Server: POST /api/bookings (paymentMethod: 'eSewa')
    Note over Server: Server computes HMAC-SHA256 Signature<br/>using Secret Key (8gBm/:&EnhH.1/q)
    Server-->>Frontend: Returns Signed Payload Parameters
    Frontend->>eSewa: Auto-submits HTML Form POST (rc-epay.esewa.com.np)
    Customer->>eSewa: Authenticates & Approves Payment
    eSewa-->>Frontend: Redirects to /payment-success with encoded token
    Frontend->>Server: GET /api/bookings/verify-payment?encoded_data=...
    Server->>eSewa: Queries eSewa status verification endpoint
    eSewa-->>Server: Payment Verified (200 OK)
    Server-->>Frontend: Booking Status Updated to "Confirmed"
```

### 2. Khalti Integration (KPG-1 Popup Widget Protocol)

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Frontend as Vite React SPA
    participant KhaltiWidget as Khalti SDK Widget
    participant Server as Express REST API
    participant KhaltiAPI as Khalti Verification API

    Customer->>Frontend: Selects Khalti Payment
    Frontend->>KhaltiWidget: Triggers KhaltiCheckout.show()
    Customer->>KhaltiWidget: Inputs Mobile Number & MPIN
    KhaltiWidget-->>Frontend: Returns Payment Token & Amount
    Frontend->>Server: POST /api/bookings/verify-payment (token, amount)
    Server->>KhaltiAPI: POST https://khalti.com/api/v2/payment/verify/
    Note over Server: Authorizes with Secret Key<br/>(test_secret_key_3f78fb6364ef4bd1b5fc670ce33a06f5)
    KhaltiAPI-->>Server: Response State: Verified (State: Complete)
    Server-->>Frontend: Returns Confirmed Booking Payload
```

#### Sandbox Test Credentials:
* **Khalti Test Mobile Numbers**: `9800000000` through `9800000005`
* **Sandbox MPIN**: `1111`
* **Sandbox OTP Code**: `987654`

---

## 📈 Analytics Engine & Growth Delta Logic

To provide administrators with accurate operational insights, the dashboard analytics engine calculates month-over-month percentage growth for **Revenue** and **Booking Volume**:

$$\text{Growth Delta (\%)} = \left( \frac{\text{Current Month Metrics} - \text{Previous Month Metrics}}{\text{Previous Month Metrics}} \right) \times 100$$

* **Baseline Initialization**: The system aggregates historical bookings by calendar month. If a database is newly initialized or at the start of a calendar period, missing months are populated with baseline zero structures.
* **Edge-Case Normalization**: If the previous month records `0` transactions and the current month has active volume, the growth rate is normalized to `+100%` to prevent division-by-zero errors (`NaN`).

---

## 🛠️ Technology Stack

| Layer | Technology / Tool | Highlights & Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 (SPA) | Modern reactive component hierarchy |
| **Routing** | TanStack Router | Type-safe declarative routing and search param decoding |
| **Build Tooling** | Vite | Ultra-fast HMR and optimized asset compilation |
| **Styling** | Tailwind CSS + Lucide Icons | Responsive utility layout system with custom components |
| **Data Visualization** | Recharts | Composable responsive charts for admin dashboard |
| **Toast Notifications** | Sonner | Real-time feedback alerts |
| **Backend Environment**| Node.js & Express.js | High-throughput asynchronous REST API server |
| **Database & ODM** | MongoDB & Mongoose | Document datastore with schema validation and pre-save hooks |
| **Security & Auth** | JWT + Cookie Parser + BcryptJS | HTTP-only cookie session management and password hashing |
| **Email Dispatcher** | Nodemailer | Transactional email notification pipeline with fallback mock mode |

---

## 📐 System Architecture Diagram

```mermaid
graph TD
    subgraph ClientLayer [Client Tier - Port 5173]
        UI[React UI Components] --> Router[TanStack Router]
        Router --> Query[TanStack Query / Axios]
    end

    subgraph ProxyLayer [Development Reverse Proxy]
        Query -->|HTTP /api Requests| Proxy[Vite Server Proxy]
    end

    subgraph ServerLayer [Application Server Tier - Port 5001]
        Proxy -->|Forwarded Requests| Express[Express REST Router]
        Express --> AuthMiddleware[JWT & Security Middleware]
        AuthMiddleware --> ServiceControllers[Controllers & Domain Logic]
        ServiceControllers --> Mailer[Nodemailer Dispatcher]
    end

    subgraph ExternalServices [External Integrations]
        ServiceControllers -->|Payment Verification| eSewaGateway[eSewa e-Pay v2 API]
        ServiceControllers -->|Token Verification| KhaltiGateway[Khalti KPG-1 API]
        Mailer -->|SMTP Protocol| SMTP[Google Gmail SMTP]
    end

    subgraph DatabaseLayer [Data Tier]
        ServiceControllers -->|Mongoose Queries| Mongo[(MongoDB Storage)]
    end
```

---

## 🔌 REST API Reference

### 🔐 Authentication & Session Endpoints
| Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new customer accounts |
| `POST` | `/api/auth/login` | Public | Authenticate user credentials & set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Authenticated | Destroy user session cookie & record audit log |
| `GET` | `/api/auth/me` | Authenticated | Retrieve profile details of currently authenticated user |
| `PATCH` | `/api/auth/profile` | Authenticated | Update user metadata, phone number, or digital garage |

### 📅 Service Booking Endpoints
| Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/bookings` | Customer | Create service booking, calculate loyalty points & tiers |
| `GET` | `/api/bookings` | Authenticated | Fetch bookings (Customer sees personal; Admin sees all) |
| `GET` | `/api/bookings/verify-payment` | Public/Auth | Verify eSewa or Khalti payment signatures |
| `PATCH` | `/api/bookings/:id/status` | Admin | Update booking stage, assign technician, and set ETA |
| `PATCH` | `/api/bookings/:id/cancel` | Authenticated | Cancel booking (Owner customer or Admin role) |

### 📊 Management & Security Endpoints
| Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/analytics` | Admin / Superadmin | Compute revenue, monthly distributions, and growth metrics |
| `GET` | `/api/superadmin/audit` | Superadmin | Retrieve system audit logs with severity levels |

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **MongoDB**: Active local instance (`mongodb://127.0.0.1:27017`) or MongoDB Atlas connection URI

### 1. Environment Configuration
Create a `.env` file inside the `/server` directory:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/autocare_nepal
JWT_SECRET=autocare_secret_key_123456
NODE_ENV=development

# SMTP Email Configuration (Optional / Fallback to Mock Logging Mode)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-character-app-password
SMTP_FROM="AutoCare Nepal" <no-reply@autocare.com.np>
```

### 2. Dependency Installation
Install dependencies for root, client, and server concurrently:

```bash
npm run install:all
```

### 3. Launch Development Server
Start the development server with live auto-reloading:

```bash
npm run dev
```

- **Frontend Client**: `http://localhost:5173/`
- **Backend API**: `http://localhost:5001/`

> **Note on Automated Seeding**: On the initial server startup, if the database is unpopulated, the application automatically seeds **6 months of historical operational data** (70+ bookings, customer accounts, and security audit logs) so dashboard charts populate immediately.

---

## 👤 Seeded Test Credentials

The database automatically initializes default accounts for evaluation:

| Role | Email Address | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Customer** | `user@autocare.com` | `password123` | Vehicle Garage, Service Booking, Tracking, Chat |
| **Admin** | `admin@autocare.com` | `password123` | Booking Control, Technician Dispatch, Analytics |
| **Superadmin** | `super@autocare.com` | `password123` | Security Shield, Audit Log Inspection, Access Roles |

---

## 📧 Email Notification Service (SMTP)

AutoCare Nepal features an automated email notification system built with **Nodemailer**:

1. **Booking Confirmation**: Sent automatically upon booking creation (Cash/Card/eSewa/Khalti).
2. **Technician Dispatch & Status Updates**: Triggered when administrators assign mechanics or advance service stages.
3. **Cancellation Receipts**: Dispatched upon booking cancellation.

### Mock Logging Fallback
If SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) are omitted from `.env`, the system automatically defaults to console-based mock logging, allowing offline local testing without external email infrastructure dependencies.

---

## 📝 API Request Specifications

### Booking Query Parameters
- `status`: String (Optional) - Filter bookings by status (e.g. `Pending`, `Upcoming`, `Confirmed`, `In Progress`, `Completed`, `Cancelled`).
- `search`: String (Optional) - Perform case-insensitive search across customer name, vehicle description, and booking ID.
- `page`: Integer (Optional) - Page number for paginated queries (default: `1`).
- `limit`: Integer (Optional) - Number of records per page (default: `10`, max: `100`).

If `SMTP_USER` or `SMTP_PASS` are unset or contain placeholder strings, Nodemailer automatically operates in **Mock Logging Mode**, printing beautifully formatted email content directly to the backend terminal without throwing errors or requiring external network calls.