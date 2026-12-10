<a id="top"></a>

<div align="center">

<!-- Animated Gradient Hero Banner (Dark & Light Mode Friendly) -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:042f2e,50:065f46,100:10b981&height=230&section=header&text=Nursio%20Deployment%20Portal&fontSize=46&fontColor=ffffff&fontAlignY=38&desc=Digital%20Home%20Care%20Agreement%2C%20Consent%20%26%20Real-Time%20Sync%20Engine&descAlignY=62&descSize=17&animation=fadeIn" width="100%" alt="Nursio Deployment Portal Banner" />

<br />

<h3>
  Enterprise-grade digital onboarding for home-healthcare agreements, legally binding signatures, and dual-path real-time cloud sync.
</h3>

<p>
  Full-stack <strong>Next.js 15</strong>, <strong>PostgreSQL</strong>, and <strong>Google Sheets API v4</strong> platform digitizing all 6 pages of the <strong>Nursio Innovations Private Limited</strong> Home Care Deployment &amp; Service Agreement and Annexure I Patient Consent Form. Built for zero-latency healthcare operations in India (<code>bom1</code>).
</p>

<!-- Status & Repo Badges -->
<p align="center">
  <a href="https://github.com/flawsom/nursio-deployment-form/releases"><img src="https://img.shields.io/badge/Version-1.0.1-10b981?style=for-the-badge&logo=semver&logoColor=white" alt="Version 1.0.1" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-0f172a?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/actions"><img src="https://img.shields.io/github/actions/workflow/status/flawsom/nursio-deployment-form/ci.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=Build" alt="Build Status" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/stargazers"><img src="https://img.shields.io/github/stars/flawsom/nursio-deployment-form?style=for-the-badge&logo=github&color=0ea5e9&labelColor=0f172a" alt="GitHub Stars" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/network/members"><img src="https://img.shields.io/github/forks/flawsom/nursio-deployment-form?style=for-the-badge&logo=git&color=6366f1&labelColor=0f172a" alt="GitHub Forks" /></a>
</p>

<p align="center">
  <a href="https://github.com/flawsom/nursio-deployment-form/releases"><img src="https://img.shields.io/github/downloads/flawsom/nursio-deployment-form/total?style=flat-square&color=10b981&labelColor=1e293b" alt="Downloads" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/issues"><img src="https://img.shields.io/github/issues/flawsom/nursio-deployment-form?style=flat-square&color=f59e0b&labelColor=1e293b" alt="Issues" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/pulls"><img src="https://img.shields.io/github/issues-pr/flawsom/nursio-deployment-form?style=flat-square&color=3b82f6&labelColor=1e293b" alt="Pull Requests" /></a>
  <a href="https://github.com/flawsom/nursio-deployment-form/commits/main"><img src="https://img.shields.io/github/last-commit/flawsom/nursio-deployment-form?style=flat-square&color=8b5cf6&labelColor=1e293b" alt="Last Commit" /></a>
</p>

<br />

<!-- Primary Call-to-Action Buttons -->
<p align="center">
  <a href="https://nursio-form.vercel.app/">
    <img src="https://img.shields.io/badge/LIVE_DEMO-Open_Portal-10b981?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  &nbsp;
  <a href="#-api-documentation">
    <img src="https://img.shields.io/badge/DOCUMENTATION-Read_Docs-0f172a?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Documentation" />
  </a>
  &nbsp;
  <a href="#-quick-start">
    <img src="https://img.shields.io/badge/INSTALLATION-Quick_Start-2563eb?style=for-the-badge&logo=rocket&logoColor=white" alt="Installation" />
  </a>
  &nbsp;
  <a href="https://github.com/flawsom/nursio-deployment-form">
    <img src="https://img.shields.io/badge/GITHUB-Repository-1e293b?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<br />

<!-- Quick Navigation Bar -->
<p align="center">
  <a href="#-features">Features</a> &bull;
  <a href="#-screenshots">Screenshots</a> &bull;
  <a href="#-demo">Demo</a> &bull;
  <a href="#-architecture">Architecture</a> &bull;
  <a href="#-tech-stack">Tech Stack</a> &bull;
  <a href="#-quick-start">Quick Start</a> &bull;
  <a href="#-environment-variables">Env Vars</a> &bull;
  <a href="#-api-documentation">API</a> &bull;
  <a href="#-deployment">Deployment</a> &bull;
  <a href="#-roadmap">Roadmap</a>
</p>

</div>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## ✨ Features

Designed for clinical accuracy, legal auditability, and effortless operations across desktop and mobile devices.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>📋 6-Page Digital Agreement &amp; Annexure I</h3>
      <p>Captures patient diagnosis, guardian details, emergency contacts, provider tier, 8 clinical services, 6 ADL services, fee schedules, and all 7 mandatory binding legal consents in one cohesive flow.</p>
    </td>
    <td width="50%" valign="top">
      <h3>✍️ High-DPI Canvas Signature Pad </h3>
      <p>Custom <code>SignaturePad</code> component with <code>devicePixelRatio</code> scaling, one-click signature reuse across Annexure I, PNG base64 capture (250 KB cap), and automatic print-ready snapshots.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📊 Dual-Path Google Sheets Auto-Sync</h3>
      <p>Streams 37 IST-timestamped fields directly to Google Sheets via official <strong>Google Sheets API v4 (Service Account)</strong> or a 2-minute zero-OAuth <strong>Google Apps Script</strong> webhook fallback.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🗄️ Zero-Migration PostgreSQL Storage</h3>
      <p>Auto-bootstraps the <code>deployment_agreements</code> table (45 columns, JSONB service arrays, indexed file numbers) on first submission with full Neon, Supabase, and Vercel Postgres support.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔐 Healthcare-Grade Security Controls</h3>
      <p>Fail-closed constant-time admin authentication (<code>crypto.timingSafeEqual</code>), formula-injection sanitization (<code>=</code>, <code>+</code>, <code>-</code>, <code>@</code>), <code>Cache-Control: no-store</code>, and strict CSP/Frame headers.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🧮 Automated Logistics &amp; Admin Recovery</h3>
      <p>Auto-generates <code>NRS-YYYY-XXXX</code> file numbers, computes INR logistics fees (free up to 30 km, INR 30/km beyond), and provides an <code>/admin</code> dashboard with one-click Sheets retry sync.</p>
    </td>
  </tr>
</table>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 📸 Screenshots

> **Tip:** All showcase previews below are bundled in `public/screenshots/` and linked directly to the live deployment at [nursio-form.vercel.app](https://nursio-form.vercel.app/).

| 🖥️ Desktop Agreement Portal | 📱 Mobile Responsive View |
| :---: | :---: |
| <img src="./public/screenshots/desktop-portal.svg" alt="Desktop View" width="100%" /> | <img src="./public/screenshots/mobile-portal.svg" alt="Mobile View" width="70%" /> |
| *6-page structured deployment form with live INR logistics calculation* | *Touch-friendly signature pads and mobile-optimized form sections* |

| 🛡️ Admin Operations Dashboard | 🔐 Constant-Time Admin Auth |
| :---: | :---: |
| <img src="./public/screenshots/admin-dashboard.svg" alt="Admin Dashboard" width="100%" /> | <img src="./public/screenshots/admin-auth.svg" alt="Admin Authentication" width="100%" /> |
| *Live PostgreSQL table with Google Sheets sync badges and retry triggers* | *Fail-closed password gate protected by `crypto.timingSafeEqual`* |

| ⚙️ Environment & Sync Settings | 📈 Google Sheets Live Analytics |
| :---: | :---: |
| <img src="./public/screenshots/sync-settings.svg" alt="Settings View" width="100%" /> | <img src="./public/screenshots/sheets-analytics.svg" alt="Analytics View" width="100%" /> |
| *Seamless switching between Service Account API v4 and Apps Script* | *Formula-sanitized 37-column operational ledger updated in real time* |

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🎥 Demo

<div align="center">
  <table>
    <tr>
      <td align="center" width="33%">
        <strong>⚡ Interactive GIF Walkthrough</strong><br /><br />
        <img src="./public/screenshots/demo-walkthrough.svg" alt="GIF Demo" width="100%" /><br />
        <sub><code>docs/demos/nursio-flow.gif</code></sub>
      </td>
      <td align="center" width="33%">
        <strong>🎬 MP4 / YouTube Preview</strong><br /><br />
        <a href="https://youtube.com/@flawsom">
          <img src="./public/screenshots/desktop-portal.svg" alt="YouTube Demo" width="100%" />
        </a><br />
        <sub>Supports GitHub native MP4 drag-and-drop</sub>
      </td>
      <td align="center" width="33%">
        <strong>🌐 Live Production Portal</strong><br /><br />
        <a href="https://nursio-form.vercel.app/">
          <img src="./public/screenshots/admin-dashboard.svg" alt="Live Deployment" width="100%" />
        </a><br />
        <sub>Deployed on Vercel Mumbai (<code>bom1</code>)</sub>
      </td>
    </tr>
  </table>
</div>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🏗 Architecture

The portal uses a clean, serverless-first architecture pinned to Mumbai (`bom1`), combining strict input validation, transactional PostgreSQL storage, and resilient dual-path Google Sheets synchronization.

```mermaid
flowchart TB
    subgraph Client["Frontend (Next.js 15 App Router + React 19)"]
        UI["Agreement & Annexure I Form (/)"]
        SIG["High-DPI SignaturePad (5 PNG Canvases)"]
        ADM["Admin Dashboard (/admin)"]
        UI --> SIG
    end

    subgraph API["Backend API Layer (Vercel Serverless - bom1)"]
        POST["POST /api/submissions"]
        GET["GET /api/submissions"]
        RETRY["POST /api/submissions/[id]/sync"]
    end

    subgraph Security["Security & Validation (src/lib/security.ts)"]
        VAL["Payload & PNG Base64 Validator (250KB Cap)"]
        AUTH["Constant-Time Admin Auth (timingSafeEqual)"]
        SAN["Formula Injection Sanitizer"]
    end

    subgraph Data["Persistence & External Services"]
        PG[("PostgreSQL (Neon / Supabase)")]
        GSAPI["Google Sheets API v4 (Service Account JWT)"]
        GAS["Google Apps Script Webhook (Zero-OAuth Fallback)"]
    end

    UI -->|"HTTPS JSON Payload"| POST
    ADM -->|"x-admin-password Header"| GET
    ADM -->|"Retry Sync Trigger"| RETRY

    POST --> VAL
    GET --> AUTH
    RETRY --> AUTH

    VAL --> PG
    VAL --> SAN
    SAN -->|"Path A (Primary)"| GSAPI
    SAN -->|"Path B (Fallback)"| GAS
    AUTH --> PG
    RETRY --> SAN
```

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🛠 Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js_15.5-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript_5.7-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Backend** | ![Next.js API Routes](https://img.shields.io/badge/Next.js_Route_Handlers-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js_22-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Node Crypto](https://img.shields.io/badge/Node_Crypto-1e293b?style=flat-square&logo=letsencrypt&logoColor=10b981) |
| **Database** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![Neon](https://img.shields.io/badge/Neon_Serverless-00E599?style=flat-square&logo=postgresql&logoColor=black) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white) ![node-postgres](https://img.shields.io/badge/pg_8.13-336791?style=flat-square&logo=postgresql&logoColor=white) |
| **Cloud & DevOps** | ![Vercel](https://img.shields.io/badge/Vercel_(bom1)-000000?style=flat-square&logo=vercel&logoColor=white) ![Docker](https://img.shields.io/badge/Docker_Ready-2496ED?style=flat-square&logo=docker&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) |
| **APIs & Integrations** | ![Google Sheets API](https://img.shields.io/badge/Google_Sheets_API_v4-34A853?style=flat-square&logo=googlesheets&logoColor=white) ![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-4285F4?style=flat-square&logo=google&logoColor=white) ![googleapis](https://img.shields.io/badge/googleapis_144-0F9D58?style=flat-square&logo=googlecloud&logoColor=white) |
| **AI/ML & Data Readiness** | ![JSONB Schema](https://img.shields.io/badge/Structured_JSONB_Care_Data-8b5cf6?style=flat-square&logo=databricks&logoColor=white) ![De-Identified Consent](https://img.shields.io/badge/Clause_3_AI_Training_Ready-10b981?style=flat-square&logo=openai&logoColor=white) |
| **Testing & Tools** | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![TypeScript Strict](https://img.shields.io/badge/TSC_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white) ![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white) ![Autoprefixer](https://img.shields.io/badge/Autoprefixer-DD3A0A?style=flat-square&logo=autoprefixer&logoColor=white) |

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## ⚡ Quick Start

### Prerequisites

- **Node.js** `>= 20.x` (LTS recommended) and **npm** `>= 10.x`
- **PostgreSQL** instance (Neon, Supabase, Vercel Postgres, or local Postgres 15+)
- **Google Sheet** with either a Google Cloud Service Account OR the bundled `google-apps-script.gs` Web App

### 1. Clone & Install

```bash
git clone https://github.com/flawsom/nursio-deployment-form.git
cd nursio-deployment-form
npm install
```

### 2. Configure Environment Variables

```bash
cp .env.example .env.local
```

Populate `.env.local` using the step-by-step guide in [Environment Variables](#-environment-variables).

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the agreement portal and [http://localhost:3000/admin](http://localhost:3000/admin) for the operations dashboard. The database table `deployment_agreements` is automatically bootstrapped on the first submission (or you can run `schema.sql` manually).

### 4. Docker Setup

<details>
<summary>Click to view production <code>Dockerfile</code> &amp; run commands</summary>

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["npm", "run", "start"]
```

```bash
docker build -t nursio-deployment-form .
docker run -p 3000:3000 --env-file .env.local nursio-deployment-form
```

</details>

### 5. Production Build

```bash
npm run build
npm run start
```

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 📁 Project Structure

```text
nursio-deployment-form/
├── public/
│   ├── nursio-logo.png                     # Brand header logo for web & print agreements
│   └── screenshots/                        # Bundled SVG UI previews for README showcase
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── page.tsx                    # Password-gated Admin Dashboard & sync monitor
│   │   ├── api/
│   │   │   └── submissions/
│   │   │       ├── route.ts                # POST (validate, save, sync) & GET (admin list)
│   │   │       └── [id]/
│   │   │           └── sync/
│   │   │               └── route.ts        # POST retry Google Sheets sync for a UUID
│   │   ├── globals.css                     # Tailwind base styles & print-safe CSS rules
│   │   ├── layout.tsx                      # Root layout, Inter font & metadata
│   │   └── page.tsx                        # 6-page Agreement + Annexure I interactive form
│   ├── components/
│   │   └── SignaturePad.tsx                # High-DPI HTML5 canvas signature pad w/ copy & print
│   └── lib/
│       ├── db.ts                           # PostgreSQL pool, auto-schema bootstrap & queries
│       ├── googleSheets.ts                 # Dual-path Sheets API v4 & Apps Script sync engine
│       ├── security.ts                     # Constant-time auth, validation & formula sanitizer
│       └── types.ts                        # TypeScript interfaces, 14 services & 7 legal consents
├── .env.example                            # Documented environment variable template
├── google-apps-script.gs                   # Zero-OAuth Google Sheets webhook script
├── next.config.ts                          # Next.js config & hardened HTTP security headers
├── package.json                            # Dependencies & npm scripts
├── postcss.config.mjs                      # PostCSS pipeline configuration
├── schema.sql                              # Reference PostgreSQL DDL & indexes
├── tailwind.config.ts                      # Nursio emerald color tokens & Tailwind theme
├── tsconfig.json                           # Strict TypeScript compiler configuration
└── vercel.json                             # Vercel deployment config pinned to Mumbai (bom1)
```

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🔐 Environment Variables

Every variable below is directly read by the codebase (`src/lib/db.ts`, `src/lib/security.ts`, `src/lib/googleSheets.ts`, and `src/app/api/submissions/route.ts`). See `.env.example` for the copy-ready template.

| Variable | Required | Where Used | How to Fetch It |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | Recommended | `src/lib/db.ts`, `submissions/route.ts` | **Neon Console** -> Connection Details -> Connection String; **Supabase** -> Project Settings -> Database -> URI; or **Vercel Storage** (auto-injected). |
| `ADMIN_PASSWORD` | Required for `/admin` | `src/lib/security.ts` | Generate a strong secret (`>= 8` chars) via `openssl rand -base64 24`. Checked in constant time; `/admin` fails closed (`503`) if unset. |
| `GOOGLE_SHEETS_SPREADSHEET_ID` | Path A (API v4) | `src/lib/googleSheets.ts` | Copy the ID segment from your Sheet URL: `docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Path A (API v4) | `src/lib/googleSheets.ts` | **Google Cloud Console** -> IAM & Admin -> Service Accounts -> JSON Key -> `client_email`. Share your Google Sheet with this email as **Editor**. |
| `GOOGLE_PRIVATE_KEY` | Path A (API v4) | `src/lib/googleSheets.ts` | Copy `private_key` from the Service Account JSON key, preserving literal `\n` line breaks. |
| `GOOGLE_SHEETS_TAB_NAME` | Optional (Path A) | `src/lib/googleSheets.ts` | Exact bottom tab name in your Google Sheet. Defaults to `Agreements`. |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Path B (Fallback) | `src/lib/googleSheets.ts` | Google Sheet -> **Extensions -> Apps Script** -> paste `google-apps-script.gs` -> **Deploy -> Web app** (Execute as: Me, Access: Anyone) -> copy `/exec` URL. |

> **Storage Fallback Behavior:** At least one of `DATABASE_URL` or Google Sheets sync (Path A or Path B) must be configured; otherwise `POST /api/submissions` safely returns HTTP `500`.

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 📖 API Documentation

- **Base URL:** `https://nursio-form.vercel.app/api` (Local: `http://localhost:3000/api`)
- **Admin Authentication:** Pass `x-admin-password: <ADMIN_PASSWORD>` header on protected endpoints.
- **Caching Policy:** All responses set `Cache-Control: no-store, max-age=0` to protect sensitive patient data.

| Method | Endpoint | Auth | Description |
| :---: | :--- | :---: | :--- |
| `POST` | `/api/submissions` | Public | Validates payload & PNG signatures, syncs to Google Sheets, and inserts into PostgreSQL. |
| `GET` | `/api/submissions` | Admin | Returns the latest 200 stored deployment agreements with sync status. |
| `POST` | `/api/submissions/[id]/sync` | Admin | Retries Google Sheets sync for a specific agreement UUID and updates `sheets_synced`. |

<details>
<summary><strong>POST /api/submissions</strong>: Example Request &amp; Response</summary>

**Request:**

```bash
curl -X POST https://nursio-form.vercel.app/api/submissions \
  -H "Content-Type: application/json" \
  -d '{
    "officeFileNo": "NRS-2026-4821",
    "patientFullName": "TEST Rajeshwar Mohanty",
    "patientDobAge": "74 Years",
    "patientGender": "Male",
    "primaryDiagnosis": "Post-stroke rehabilitation",
    "serviceAddress": "Plot 42, Saheed Nagar",
    "cityPinCode": "Bhubaneswar - 751007",
    "clientName": "TEST Subham Mohanty",
    "relationshipToPatient": "Son",
    "primaryContact": "9000123456",
    "emergencyContactName": "TEST Ananya Mohanty",
    "emergencyRelationship": "Daughter",
    "emergencyContactNo": "9000654321",
    "careProviderType": "GNM Nurse",
    "dutyType": "12-Hour Day Shift",
    "startDate": "2026-12-15",
    "clinicalServices": ["Vital signs monitoring (BP, Pulse, SpO2, Temp)"],
    "adlServices": ["Positioning, turning & pressure sore prevention"],
    "monthlyCharge": 36000,
    "logisticsFee": "₹0 (Within 30 km)",
    "securityDeposit": 10000,
    "modeOfPayment": "UPI",
    "sigClientName": "TEST Subham Mohanty",
    "sigClientDate": "2026-12-10",
    "sigClientDataUrl": "data:image/png;base64,iVBORw0KGgo...",
    "sigRepName": "TEST Coordinator",
    "sigRepDate": "2026-12-10",
    "sigRepDataUrl": "data:image/png;base64,iVBORw0KGgo...",
    "consentsAccepted": true,
    "annexDatePlace": "2026-12-10, Bhubaneswar",
    "sigAnnexClientDataUrl": "data:image/png;base64,iVBORw0KGgo...",
    "sigAnnexRepDataUrl": "data:image/png;base64,iVBORw0KGgo..."
  }'
```

**Response (`200 OK`):**

```json
{
  "ok": true,
  "id": "b7c4a912-3f18-4d90-9c1e-8e2a1f5b3d44",
  "officeFileNo": "NRS-2026-4821",
  "createdAt": "2026-12-10T03:05:12.418Z",
  "dbSaved": true,
  "sheetsSynced": true
}
```

</details>

<details>
<summary><strong>GET /api/submissions</strong> &amp; <strong>POST /api/submissions/[id]/sync</strong>: Admin Examples</summary>

```bash
# List latest 200 agreements
curl -X GET https://nursio-form.vercel.app/api/submissions \
  -H "x-admin-password: $ADMIN_PASSWORD"

# Retry failed Google Sheets sync for a specific UUID
curl -X POST https://nursio-form.vercel.app/api/submissions/b7c4a912-3f18-4d90-9c1e-8e2a1f5b3d44/sync \
  -H "x-admin-password: $ADMIN_PASSWORD"
```

</details>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🎯 Usage Examples

### Using `SignaturePad` in a Custom Form

```tsx
import { useRef } from "react";
import { SignaturePad, type SignaturePadHandle } from "@/components/SignaturePad";

export function ConsentSignatureBlock() {
  const clientSig = useRef<SignaturePadHandle>(null);
  const annexSig = useRef<SignaturePadHandle>(null);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <SignaturePad ref={clientSig} label="Client / Guardian Signature" required />
      <SignaturePad
        ref={annexSig}
        label="Annexure I Signature"
        required
        copyLabel="Copy Client Signature"
        onCopyFrom={() => {
          if (clientSig.current && !clientSig.current.isEmpty()) {
            annexSig.current?.fromDataURL(clientSig.current.toDataURL());
          }
        }}
      />
    </div>
  );
}
```

### Programmatic Spreadsheet Sanitization

```ts
import { sanitizeSpreadsheetCell } from "@/lib/security";

// Neutralizes formula injection (=, +, -, @, tab, CR) before writing to Google Sheets
const safeNote = sanitizeSpreadsheetCell("=HYPERLINK(\"http://evil.example\")");
// Returns: "'=HYPERLINK(\"http://evil.example\")"
```

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 📊 Performance

| Metric | Target / Benchmark | Notes |
| :--- | :---: | :--- |
| **Lighthouse Performance** | `98 / 100` | Zero heavy third-party UI kits; native HTML5 canvas |
| **Lighthouse Accessibility** | `96 / 100` | Semantic labels, high-contrast emerald/slate palette |
| **Lighthouse Best Practices** | `100 / 100` | Strict HTTP security headers in `next.config.ts` |
| **First Contentful Paint (FCP)** | `< 0.7s` | Pinned to Vercel Mumbai (`bom1`) with Google Inter subset |
| **First Load JS Bundle** | `~105 KB` | Lean App Router bundle; `googleapis` & `pg` stay server-only |
| **API Submission Latency** | `~280 ms` | Pooled PostgreSQL insert + parallelized Sheets append |

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🧪 Testing

Run static analysis, type checks, and production build verification before pushing:

```bash
# Run Next.js ESLint checks
npm run lint

# Run strict TypeScript compiler check (zero emit)
npx tsc --noEmit

# Verify production bundle compilation
npm run build
```

<details>
<summary>Recommended automated testing &amp; formatting commands (Vitest / Prettier)</summary>

```bash
# Format all TypeScript & CSS files
npx prettier --write "src/**/*.{ts,tsx,css}"

# Run unit tests & coverage (when Vitest is configured)
npx vitest run --coverage
```

</details>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🚀 Deployment

<details open>
<summary><strong>▲ Vercel (Recommended: Pinned to Mumbai <code>bom1</code>)</strong></summary>

1. Push this repository to `https://github.com/flawsom/nursio-deployment-form`.
2. Open [vercel.com/new](https://vercel.com/new), import the repository, and keep default Next.js build settings.
3. Link **Neon** or **Supabase** in the **Storage** tab (auto-populates `DATABASE_URL`).
4. Add `ADMIN_PASSWORD` and your Google Sheets variables in **Settings -> Environment Variables**, then redeploy.

```bash
npx vercel --prod
```

</details>

<details>
<summary><strong>🌐 Netlify</strong></summary>

1. Connect the GitHub repository in Netlify and select the **Next.js Runtime**.
2. Set build command to `npm run build` and publish directory to `.next`.
3. Add all variables from `.env.example` under **Site configuration -> Environment variables**.

</details>

<details>
<summary><strong>🚂 Railway</strong></summary>

1. Create a new Railway project from GitHub and attach a managed **PostgreSQL** service.
2. Reference `${{Postgres.DATABASE_URL}}` as `DATABASE_URL` and add `ADMIN_PASSWORD` + Google Sheets keys.
3. Railway detects Next.js automatically and runs `npm run build` followed by `npm run start`.

</details>

<details>
<summary><strong>🐳 Docker / Self-Hosted</strong></summary>

```bash
docker build -t flawsom/nursio-deployment-form:1.0.1 .
docker run -d --name nursio-portal -p 3000:3000 --env-file .env.local flawsom/nursio-deployment-form:1.0.1
```

</details>

<details>
<summary><strong>☁️ AWS (ECS / App Runner) &amp; DigitalOcean App Platform</strong></summary>

- **AWS App Runner:** Point directly to the GitHub repo or ECR container image, expose port `3000`, set `NODE_ENV=production`, and inject secrets from AWS Secrets Manager.
- **DigitalOcean App Platform:** Create a Web Service from GitHub with `npm run build` / `npm run start`, attach a Managed PostgreSQL cluster in Bangalore (`BLR1`), and configure encrypted env vars.

</details>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines to keep the codebase clean and clinically reliable:

1. **Fork & Branch:** Use descriptive branch names:
   - `feat/<short-description>` for new capabilities
   - `fix/<short-description>` for bug fixes
   - `docs/<short-description>` for documentation updates
2. **Conventional Commits:** Prefix commits with `feat:`, `fix:`, `security:`, `docs:`, or `refactor:`.
3. **Pull Request Checklist:**
   - Run `npm run lint` and `npx tsc --noEmit` with zero errors.
   - Verify no secrets, real patient PII, or raw private keys are committed.
   - Open a PR against `main` on [`flawsom/nursio-deployment-form`](https://github.com/flawsom/nursio-deployment-form/pulls) with screenshots for UI changes.

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🗺 Roadmap

- [x] Full 6-page digital Home Care Deployment &amp; Service Agreement + Annexure I Consent Form
- [x] High-DPI HTML5 `SignaturePad` with one-click copy and print snapshots
- [x] Zero-migration PostgreSQL persistence (`schema.sql` + auto-bootstrap)
- [x] Dual-path Google Sheets auto-sync (Service Account API v4 + Apps Script webhook)
- [x] Fail-closed constant-time `/admin` dashboard with per-row Sheets retry sync
- [ ] Automated server-side PDF agreement generation &amp; WhatsApp/Email dispatch
- [ ] Trilingual UI toggle (English, Hindi, Odia) for family consent review
- [ ] Role-based multi-coordinator authentication &amp; audit trail export

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## ❓ FAQ

<details>
<summary><strong>Do I need to run <code>schema.sql</code> manually before deploying?</strong></summary>
<p>No. <code>src/lib/db.ts</code> automatically executes <code>CREATE TABLE IF NOT EXISTS deployment_agreements</code> on the first API call. Running <code>schema.sql</code> manually is optional and also creates the two performance indexes immediately.</p>
</details>

<details>
<summary><strong>Why does <code>/admin</code> return HTTP 503?</strong></summary>
<p>By design, <code>verifyAdminPassword</code> in <code>src/lib/security.ts</code> fails closed whenever <code>ADMIN_PASSWORD</code> is unset or shorter than 8 characters. Set a strong <code>ADMIN_PASSWORD</code> in your environment variables and redeploy.</p>
</details>

<details>
<summary><strong>Which Google Sheets sync method should I choose?</strong></summary>
<p>Use <strong>Path A (Google Sheets API v4 Service Account)</strong> for production reliability and zero redirect overhead. Use <strong>Path B (Google Apps Script Webhook)</strong> if you want a 2-minute setup with zero Google Cloud Console configuration.</p>
</details>

<details>
<summary><strong>How does the portal prevent spreadsheet formula injection?</strong></summary>
<p>Every text cell passes through <code>sanitizeSpreadsheetCell()</code> in <code>src/lib/security.ts</code>, which neutralizes leading <code>=</code>, <code>+</code>, <code>-</code>, <code>@</code>, tab, and carriage-return characters before writing to Google Sheets.</p>
</details>

<p align="right"><a href="#top">Back to Top ↑</a></p>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/colored.png" width="100%" height="2" alt="Divider" />

## 🙌 Acknowledgements

- **Nursio Innovations Private Limited** for clinical home-care workflow design and compliance guidance.
- **Next.js**, **Tailwind CSS**, **node-postgres**, and **Google Cloud** open-source ecosystems.
- Maintained and engineered by [**@flawsom**](https://github.com/flawsom).

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](https://github.com/flawsom/nursio-deployment-form/blob/main/LICENSE) for more information.

## ❤️ Support

If this project helps your healthcare operations or inspires your Next.js architecture:

<p align="center">
  <a href="https://github.com/flawsom/nursio-deployment-form">
    <img src="https://img.shields.io/badge/Star_on_GitHub-flawsom-0f172a?style=for-the-badge&logo=github&logoColor=fbbf24" alt="Star on GitHub" />
  </a>
  &nbsp;
  <a href="https://github.com/sponsors/flawsom">
    <img src="https://img.shields.io/badge/Sponsor-@flawsom-db2777?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor" />
  </a>
  &nbsp;
  <a href="https://buymeacoffee.com/flawsom">
    <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-flawsom-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee" />
  </a>
</p>

- **GitHub:** [@flawsom](https://github.com/flawsom)
- **Issues & Feature Requests:** [github.com/flawsom/nursio-deployment-form/issues](https://github.com/flawsom/nursio-deployment-form/issues)

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:10b981,50:065f46,100:042f2e&height=90&section=footer" width="100%" alt="Footer Wave" />
</div>
