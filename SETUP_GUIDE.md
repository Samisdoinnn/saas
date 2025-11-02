# Quick Setup Guide for BehaviorIQ

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Firebase Setup

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Name it "BehaviorIQ" (or your choice)
   - Disable Google Analytics (optional)

2. **Enable Authentication**
   - In Firebase Console → Authentication → Sign-in method
   - Enable "Google" provider
   - Add your domain to authorized domains

3. **Create Firestore Database**
   - In Firebase Console → Firestore Database
   - Click "Create database"
   - Start in **production mode**
   - Choose a location close to your users

4. **Get Web App Credentials**
   - Project Settings → General → Your apps
   - Click "Web" icon (</>) to add a web app
   - Register app with nickname "BehaviorIQ Web"
   - Copy the firebaseConfig object

5. **Get Admin SDK Credentials**
   - Project Settings → Service accounts
   - Click "Generate new private key"
   - Download the JSON file
   - Keep it secure (add to .gitignore)

### Step 3: Configure Environment Variables

Create `.env` file in the project root:

```env
# From Firebase Web App Config
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# From Service Account JSON
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourPrivateKeyHere\n-----END PRIVATE KEY-----\n"

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important**: Replace `\n` in the private key with actual newlines when copying from JSON.

### Step 4: Set Firestore Security Rules

In Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events collection (write-only for authenticated users)
    match /events/{eventId} {
      allow write: if request.auth != null;
      allow read: if request.auth != null;
    }
    
    // Sessions collection
    match /sessions/{sessionId} {
      allow write: if request.auth != null;
      allow read: if request.auth != null;
    }
    
    // Predictions collection
    match /predictions/{predictionId} {
      allow write: if request.auth != null;
      allow read: if request.auth != null;
    }
  }
}
```

### Step 5: Run the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## 🎨 First Time Using the App

1. **Sign In**: Click "Sign In" and use your Google account
2. **Dashboard**: You'll see the analytics dashboard (empty at first)
3. **Integration**: Follow the tracking integration guide in README.md

## 🔧 Troubleshooting

### "Firebase: Error (auth/unauthorized-domain)"
- Go to Firebase Console → Authentication → Settings → Authorized domains
- Add `localhost` and your production domain

### "Permission denied" in Firestore
- Check your Firestore security rules
- Make sure you're signed in
- Verify the rules match the template above

### Environment variables not loading
- Make sure `.env` file is in the root directory
- Restart the dev server after changing `.env`
- Check for typos in variable names

### Build errors
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Check Node.js version (should be 20+)

## 📊 Testing with Sample Data

To test the analytics, you can use the browser console:

```javascript
// Initialize tracker (replace with your user ID)
BehaviorTracker.initialize('test-user-123');

// Simulate product views
BehaviorTracker.trackProductView('prod-1', 'Awesome Product', 99.99);
BehaviorTracker.trackProductView('prod-2', 'Cool Gadget', 149.99);

// Simulate add to cart
BehaviorTracker.trackAddToCart('prod-1', 'Awesome Product', 99.99, 1);

// Simulate checkout
BehaviorTracker.trackCheckoutStart(99.99);

// Flush events immediately
BehaviorTracker.flush();
```

Refresh the dashboard to see the data!

## 🚀 Deploying to Google Cloud Run

### Prerequisites
```bash
# Install Google Cloud SDK
# Windows: Download from https://cloud.google.com/sdk/docs/install
# Mac: brew install google-cloud-sdk
# Linux: Follow official guide

# Login
gcloud auth login

# Set project
gcloud config set project YOUR_PROJECT_ID
```

### Deploy
```bash
# Build and deploy in one command
gcloud builds submit --config cloudbuild.yaml

# Or manually
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/behavioriq
gcloud run deploy behavioriq \
  --image gcr.io/YOUR_PROJECT_ID/behavioriq \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Set Environment Variables in Cloud Run
```bash
gcloud run services update behavioriq \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_API_KEY=xxx,NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx,..."
```

## 💡 Tips

1. **Free Tier**: Google Cloud offers $300 credit for 90 days
2. **Monitoring**: Check Cloud Run logs in Google Cloud Console
3. **Scaling**: Cloud Run auto-scales from 0 to 1000+ instances
4. **Cost**: Expect $0-5/month for small apps on free tier
5. **Domain**: Add custom domain in Cloud Run settings

## 📚 Next Steps

1. Customize the UI colors in `tailwind.config.ts`
2. Add more event types in `src/types/analytics.ts`
3. Enhance the ML algorithm in `purchaseIntentEngine.ts`
4. Set up Dodopayments for monetization
5. Add email notifications for high-intent users
6. Create A/B testing features

## 🆘 Need Help?

- Check the main README.md
- Review Firebase documentation
- Check Google Cloud Run docs
- Open an issue on GitHub

Happy building! 🎉
