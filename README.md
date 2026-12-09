# Nursio Home Care Deployment & Service Agreement (Digital Portal)

Full-stack Next.js 15 + PostgreSQL + Google Sheets API web application digitizing all 6 pages of the **Nursio Innovations Private Limited Home Care Deployment & Service Agreement + Annexure I Patient & Client Consent Form**.

## Step-by-Step Deployment Guide (Vercel + PostgreSQL + Google Sheets)

### Step 1: Deploy to Vercel
1. Unzip this folder (`nursio-deployment-form-vercel`).
2. Deploy using either method:
   - **GitHub (Recommended)**: Push this folder to a new GitHub repository, open https://vercel.com/new, click **Import**, keep the default Next.js settings, and click **Deploy**.
   - **CLI**: Run inside this folder:
     ```bash
     npm install
     npx vercel --prod
     ```

### Step 2: Connect PostgreSQL Database
1. In your Vercel project dashboard, open the **Storage** tab and click **Create Database**.
2. Choose **Neon** (Serverless Postgres) or **Supabase** and connect it to the project.
3. Vercel automatically adds `DATABASE_URL` to your project's Environment Variables.
4. No manual SQL migration is required: `src/lib/db.ts` automatically creates the `deployment_agreements` table on the first submission (or you can run `schema.sql` directly in your DB SQL editor).

### Step 3: Connect Real-Time Google Sheets Auto-Sync
Choose either Option A (fastest) or Option B (official Google Cloud API v4):

#### Option A: 2-Minute Google Apps Script Webhook (No Google Cloud Setup)
1. Create a blank Google Sheet (e.g. `Nursio Deployment Agreements`).
2. Open **Extensions > Apps Script**, delete the starter code, and paste the full contents of `google-apps-script.gs`.
3. Click **Deploy > New deployment > Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then click **Deploy** and copy the Web App URL.
5. In Vercel, go to **Settings > Environment Variables** and add:
   - `GOOGLE_SHEETS_WEBHOOK_URL` = your copied Web App URL

#### Option B: Official Google Sheets API v4 (Service Account)
1. In Google Cloud Console (https://console.cloud.google.com/), enable **Google Sheets API**, create a **Service Account**, and download its JSON key.
2. Open your Google Sheet, click **Share**, and add the service account's `client_email` as **Editor**.
3. Copy the Spreadsheet ID from your sheet URL (`docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`).
4. In Vercel (**Settings > Environment Variables**), add:
   - `GOOGLE_SHEETS_SPREADSHEET_ID` = your Spreadsheet ID
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL` = `client_email` from the JSON key
   - `GOOGLE_PRIVATE_KEY` = `private_key` from the JSON key (keep literal `\n` line breaks intact)
   - `GOOGLE_SHEETS_TAB_NAME` = `Agreements` (or `Sheet1` to match your bottom sheet tab name)

### Step 4: Set Admin Password & Redeploy
1. In Vercel (**Settings > Environment Variables**), add:
   - `ADMIN_PASSWORD` = a strong password for unlocking `/admin`
2. Open the **Deployments** tab, click the menu on your latest deployment, and click **Redeploy**.
3. Visit `https://<your-project>.vercel.app`, submit a test agreement, and confirm the new row appears live in your Google Sheet and at `https://<your-project>.vercel.app/admin`.
