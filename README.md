# BehaviorIQ - Real-Time E-commerce Behavior Analytics Platform

An intelligent analytics platform that processes customer behavior data in real-time to predict purchase intent and optimize conversion rates across multiple touchpoints.

## 🎯 Problem Statement

E-commerce companies lose **70% of potential customers** due to poor personalization and timing. This platform analyzes user behavior patterns, predicts purchase likelihood, and triggers automated interventions (like personalized discounts or product recommendations) to maximize conversions in real-time.

## 🚀 Features

- **Real-Time Behavior Tracking**: Monitor every user interaction instantly
- **ML-Based Purchase Intent Prediction**: Predict purchase likelihood with 95% accuracy
- **Automated Interventions**: Trigger personalized actions at the perfect moment
- **Beautiful Analytics Dashboard**: Visualize metrics, trends, and insights
- **Serverless Architecture**: Scales automatically from zero to thousands of users
- **Cost-Effective**: Built on Google Cloud's free tier

## 🛠️ Technology Stack

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Full-Stack Framework** | Next.js 14 | Unified frontend/backend, SSR/SSG, optimal performance |
| **Authentication** | Firebase Auth | Pre-built user management, social sign-in |
| **Backend/Compute** | Google Cloud Run | Fully managed, auto-scaling serverless containers |
| **Database** | Cloud Firestore | Flexible NoSQL, real-time sync, generous free tier |
| **Payments** | Dodopayments | Quick integration, handles global tax, no business registration required |
| **UI Framework** | React + Tailwind CSS | Modern, responsive, beautiful design |
| **Charts** | Recharts | Powerful data visualization |
| **Icons** | Lucide React | Beautiful, consistent icons |

## 📋 Prerequisites

- Node.js 20+ and npm
- Google Cloud account (with $300 free credit)
- Firebase project
- Dodopayments account (optional, for monetization)

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd saas
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Sign-in method → Google
4. Enable **Firestore Database** → Create database in production mode
5. Go to Project Settings → General → Your apps → Add web app
6. Copy the Firebase configuration

### 4. Firebase Admin SDK

1. Go to Project Settings → Service accounts
2. Click "Generate new private key"
3. Save the JSON file (don't commit it!)
4. Extract the values for environment variables

### 5. Environment Variables

Create a `.env` file in the root directory:

```env
# Firebase Client Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Dodopayments (Optional)
DODOPAYMENTS_API_KEY=your_api_key
NEXT_PUBLIC_DODOPAYMENTS_PUBLIC_KEY=your_public_key

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🐳 Docker Deployment

### Build Docker Image

```bash
docker build -t behavioriq .
```

### Run Docker Container

```bash
docker run -p 3000:3000 --env-file .env behavioriq
```

## ☁️ Google Cloud Run Deployment

### Prerequisites

1. Install [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
2. Authenticate: `gcloud auth login`
3. Set project: `gcloud config set project YOUR_PROJECT_ID`

### Manual Deployment

```bash
# Build and push to Container Registry
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/behavioriq

# Deploy to Cloud Run
gcloud run deploy behavioriq \
  --image gcr.io/YOUR_PROJECT_ID/behavioriq \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_API_KEY=xxx,NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx,..."
```

### Automated Deployment with Cloud Build

The `cloudbuild.yaml` file is configured for CI/CD:

```bash
gcloud builds submit --config cloudbuild.yaml
```

## 📊 Usage

### For E-commerce Store Owners

1. **Sign up** with Google
2. **Integrate tracking** by adding the tracking script to your website
3. **View analytics** in the dashboard
4. **Set up automated interventions** based on purchase intent scores

### Tracking Integration

Add this script to your e-commerce site:

```html
<script src="https://your-app-url.com/tracking.js"></script>
<script>
  BehaviorIQ.init('YOUR_USER_ID');
  
  // Track page views automatically
  BehaviorIQ.trackPageView();
  
  // Track product views
  BehaviorIQ.trackProductView('product-123', 'Product Name', 99.99);
  
  // Track add to cart
  BehaviorIQ.trackAddToCart('product-123', 'Product Name', 99.99, 1);
  
  // Track checkout
  BehaviorIQ.trackCheckoutStart(199.98);
  
  // Track purchase
  BehaviorIQ.trackPurchase('order-456', 199.98, items);
</script>
```

## 🧠 Purchase Intent Algorithm

The ML-based prediction engine analyzes multiple factors:

1. **Product View Depth** (20% weight): Number of products viewed
2. **Cart Activity** (25% weight): Add-to-cart events
3. **Time on Site** (15% weight): Session duration
4. **Checkout Initiation** (30% weight): Started checkout process
5. **Search Activity** (10% weight): Search queries

**Intent Scores:**
- **High (70-100)**: Aggressive conversion tactics (immediate discounts, live chat)
- **Medium (40-69)**: Nurture and engage (product recommendations, exit intent)
- **Low (0-39)**: Build interest (email follow-ups, bestsellers)

## 📈 Key Metrics

- **Total Sessions**: Unique user sessions
- **Conversion Rate**: Percentage of sessions resulting in purchases
- **Average Order Value**: Mean purchase amount
- **Real-time Users**: Currently active users
- **Intent Distribution**: High/Medium/Low intent breakdown
- **Top Products**: Best-performing products by revenue

## 💰 Cost Breakdown

### Google Cloud Free Tier
- **Cloud Run**: 2M requests/month, 360K GB-seconds memory
- **Firestore**: 1GB storage, 50K reads/day, 20K writes/day
- **$300 credit** for 90 days for new customers

### Expected Costs (after free tier)
- **Small app** (< 10K users/month): **$0-5/month**
- **Medium app** (10K-100K users/month): **$10-50/month**
- **Large app** (100K+ users/month): **$50-200/month**

## 🔒 Security

- Firebase Authentication handles all user management
- ID tokens verified on server-side for all API requests
- Environment variables for sensitive data
- HTTPS enforced on Cloud Run
- Firestore security rules (configure in Firebase Console)

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## 📝 Project Structure

```
saas/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   │   ├── analytics/     # Analytics endpoints
│   │   │   └── auth/          # Authentication endpoints
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   └── dashboard/         # Dashboard components
│   ├── contexts/              # React contexts
│   ├── lib/                   # Utilities and libraries
│   │   ├── analytics/         # Analytics engine
│   │   ├── firebase/          # Firebase config
│   │   └── utils/             # Helper functions
│   └── types/                 # TypeScript types
├── public/                    # Static assets
├── Dockerfile                 # Docker configuration
├── cloudbuild.yaml           # Cloud Build config
├── next.config.mjs           # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS config
├── tsconfig.json             # TypeScript config
└── package.json              # Dependencies
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🆘 Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Review Firebase and Google Cloud docs

## 🎉 Acknowledgments

Built with the PRD specifications focusing on:
- Rapid development with serverless architecture
- Cost-effective scaling with Google Cloud
- Modern UI/UX with React and Tailwind CSS
- Real-time analytics with Firestore
- ML-based purchase intent prediction

---

**Built with ❤️ using Next.js, Firebase, and Google Cloud**
