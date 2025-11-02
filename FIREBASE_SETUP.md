# 🔥 Firebase Setup Guide

## Error: Firebase: Error (auth/invalid-api-key)

This error means you haven't configured your Firebase credentials yet. Follow these steps:

## Quick Fix (5 Minutes)

### Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: **"BehaviorIQ"** (or any name you prefer)
4. Click **Continue**
5. Disable Google Analytics (optional, you can enable later)
6. Click **Create project**
7. Wait for project creation, then click **Continue**

### Step 2: Enable Authentication

1. In Firebase Console, click **Authentication** in left sidebar
2. Click **Get started**
3. Click on **Google** sign-in method
4. Toggle **Enable**
5. Select a support email
6. Click **Save**

### Step 3: Create Firestore Database

1. In Firebase Console, click **Firestore Database** in left sidebar
2. Click **Create database**
3. Select **Start in production mode**
4. Choose a location (select closest to your users)
5. Click **Enable**

### Step 4: Get Firebase Credentials

1. Click the **⚙️ Settings** icon → **Project settings**
2. Scroll down to **"Your apps"** section
3. Click the **</>** (Web) icon
4. Register app with nickname: **"BehaviorIQ Web"**
5. **Don't** check "Also set up Firebase Hosting"
6. Click **Register app**
7. You'll see a `firebaseConfig` object - **COPY THIS**

It looks like:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### Step 5: Create .env.local File

1. In your project root (`c:\Users\shameer khan\Desktop\saas\`), create a file named `.env.local`
2. Copy and paste this template:

```env
# Firebase Configuration (Client-side)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Firebase Admin SDK (Server-side) - Get these next
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourKeyHere\n-----END PRIVATE KEY-----\n"

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Replace the values with your actual Firebase config from Step 4

### Step 6: Get Admin SDK Credentials

1. In Firebase Console → **Project settings** → **Service accounts** tab
2. Click **Generate new private key**
3. Click **Generate key** (a JSON file will download)
4. Open the JSON file and copy:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_PRIVATE_KEY` (keep the quotes and \n characters)

### Step 7: Restart Dev Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## ✅ Verify Setup

1. Open http://localhost:3000
2. You should see the landing page without errors
3. Click "Sign In" - Google sign-in popup should appear
4. Sign in with your Google account
5. You should be redirected to the dashboard

## 🔒 Security Rules

Set up Firestore security rules:

1. Go to **Firestore Database** → **Rules** tab
2. Replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Events collection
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

3. Click **Publish**

## 🚨 Common Issues

### Issue: "Firebase: Error (auth/unauthorized-domain)"
**Solution**: 
1. Go to Authentication → Settings → Authorized domains
2. Add `localhost` to the list

### Issue: "Permission denied" in Firestore
**Solution**: Check your Firestore security rules (see above)

### Issue: Still getting invalid-api-key
**Solution**: 
1. Make sure `.env.local` is in the project root
2. Restart the dev server completely
3. Check for typos in environment variable names
4. Make sure values don't have extra spaces or quotes

### Issue: Can't find .env.local file
**Solution**:
1. In VS Code, right-click project root → New File
2. Name it exactly: `.env.local` (with the dot at the start)
3. Paste the template and fill in your values

## 📝 Quick Checklist

- [ ] Created Firebase project
- [ ] Enabled Google Authentication
- [ ] Created Firestore database
- [ ] Got Firebase web credentials
- [ ] Created `.env.local` file
- [ ] Added all environment variables
- [ ] Got Admin SDK credentials
- [ ] Set Firestore security rules
- [ ] Restarted dev server
- [ ] Tested sign-in

## 🎉 Success!

Once setup is complete, you should be able to:
- ✅ Sign in with Google
- ✅ View the dashboard
- ✅ Track analytics events
- ✅ See real-time data

Need more help? Check `SETUP_GUIDE.md` for detailed instructions!
