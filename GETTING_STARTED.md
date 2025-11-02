# 🚀 Getting Started with BehaviorIQ

## What You Have

A complete **Real-Time E-commerce Behavior Analytics Platform** with:

✅ Next.js 14 + TypeScript + Tailwind CSS  
✅ Firebase Authentication (Google Sign-In)  
✅ Cloud Firestore Database  
✅ ML-based Purchase Intent Prediction  
✅ Beautiful Analytics Dashboard  
✅ Real-time Event Tracking  
✅ Dodopayments Integration  
✅ Google Cloud Run Deployment Ready  

## Quick Start (5 Minutes)

### Step 1: Wait for Dependencies
The `npm install` command is currently running. Wait for it to complete.

### Step 2: Set Up Firebase

1. Go to https://console.firebase.google.com/
2. Create a new project called "BehaviorIQ"
3. Enable **Authentication** → Google provider
4. Enable **Firestore Database** → Production mode
5. Get your config from Project Settings

### Step 3: Create .env File

Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

### Step 4: Run the App

```bash
npm run dev
```

Open http://localhost:3000

## What to Do Next

1. **Sign in** with your Google account
2. **Explore the dashboard** (will be empty initially)
3. **Read SETUP_GUIDE.md** for detailed Firebase setup
4. **Read README.md** for full documentation

## File Structure

- `src/app/` - Pages and API routes
- `src/components/` - React components
- `src/lib/` - Analytics engine and utilities
- `README.md` - Complete documentation
- `SETUP_GUIDE.md` - Detailed setup instructions

## Key Features

### 1. Real-Time Tracking
Track user behavior events in real-time:
- Page views
- Product views
- Cart actions
- Checkouts
- Purchases

### 2. Purchase Intent Prediction
ML algorithm predicts purchase likelihood (0-100 score) based on:
- Product view depth (20%)
- Cart activity (25%)
- Time on site (15%)
- Checkout initiation (30%)
- Search activity (10%)

### 3. Analytics Dashboard
Beautiful dashboard with:
- Key metrics (sessions, conversion rate, AOV)
- Intent distribution chart
- Performance over time
- Top products

### 4. Automated Interventions
Trigger actions based on intent score:
- **High (70-100)**: Discounts, live chat
- **Medium (40-69)**: Recommendations, exit intent
- **Low (0-39)**: Email follow-ups

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Styling**: Tailwind CSS
- **Auth**: Firebase Authentication
- **Database**: Cloud Firestore
- **Hosting**: Google Cloud Run
- **Payments**: Dodopayments
- **Charts**: Recharts

## Cost

- **Development**: FREE (Google Cloud $300 credit)
- **Production**: $0-5/month for small apps (free tier)
- **Scale**: Auto-scales with usage

## Need Help?

1. Check `SETUP_GUIDE.md` for detailed setup
2. Check `README.md` for full documentation
3. Review Firebase docs: https://firebase.google.com/docs
4. Review Cloud Run docs: https://cloud.google.com/run/docs

## Deployment

Deploy to Google Cloud Run:

```bash
gcloud builds submit --config cloudbuild.yaml
```

See README.md for detailed deployment instructions.

---

**Ready to predict purchase intent and boost conversions!** 🎯
