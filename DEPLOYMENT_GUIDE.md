# StyleHub - Deployment Guide

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest way to deploy Next.js applications with zero configuration.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - StyleHub e-commerce"
   git branch -M main
   git remote add origin your-github-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Add environment variables:
     ```
     NEXT_PUBLIC_FIREBASE_API_KEY=...
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
     NEXT_PUBLIC_FIREBASE_APP_ID=...
     ```
   - Click "Deploy"

3. **Update Firebase Settings**
   - Add your Vercel domain to Firebase authorized domains
   - Go to Firebase Console > Authentication > Settings > Authorized domains
   - Add: `your-app.vercel.app`

**Done!** Your app is live at `https://your-app.vercel.app`

---

### Option 2: Netlify

#### Steps:

1. **Build Configuration**
   Create `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" > "Import an existing project"
   - Connect to GitHub
   - Select your repository
   - Add environment variables
   - Deploy

---

### Option 3: Google Cloud Run (Serverless Containers)

Perfect for the tech stack mentioned in your PRD.

#### Steps:

1. **Create Dockerfile** (already exists in project)

2. **Build and Deploy**
   ```bash
   # Install Google Cloud SDK
   # https://cloud.google.com/sdk/docs/install

   # Login
   gcloud auth login

   # Set project
   gcloud config set project YOUR_PROJECT_ID

   # Build container
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/stylehub

   # Deploy to Cloud Run
   gcloud run deploy stylehub \
     --image gcr.io/YOUR_PROJECT_ID/stylehub \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated \
     --set-env-vars="NEXT_PUBLIC_FIREBASE_API_KEY=...,NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=..."
   ```

3. **Update Firebase**
   - Add Cloud Run URL to Firebase authorized domains

---

### Option 4: AWS Amplify

#### Steps:

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New app" > "Host web app"
   - Connect to GitHub
   - Select repository

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables**
   - Add all Firebase env vars in Amplify Console

4. **Deploy**
   - Amplify will auto-deploy on every push

---

## 🔧 Pre-Deployment Checklist

### 1. Environment Variables
- [ ] All Firebase credentials configured
- [ ] Production URLs updated
- [ ] API keys secured

### 2. Firebase Configuration
- [ ] Firestore security rules deployed
- [ ] Authentication methods enabled
- [ ] Authorized domains added
- [ ] Storage rules configured (if using)

### 3. Code Optimization
- [ ] Run `npm run build` locally to check for errors
- [ ] Run `npm run type-check` for TypeScript errors
- [ ] Test all critical user flows
- [ ] Check mobile responsiveness

### 4. Performance
- [ ] Images optimized
- [ ] Unused dependencies removed
- [ ] Bundle size checked
- [ ] Lighthouse score > 90

### 5. Security
- [ ] Environment variables not committed to Git
- [ ] Firestore security rules tested
- [ ] Authentication flows secured
- [ ] CORS configured properly

### 6. SEO & Meta Tags
- [ ] Page titles configured
- [ ] Meta descriptions added
- [ ] Open Graph tags added
- [ ] Sitemap generated

---

## 📊 Post-Deployment Tasks

### 1. Monitoring
- Set up error tracking (Sentry, LogRocket)
- Configure analytics (Google Analytics, Mixpanel)
- Set up uptime monitoring (UptimeRobot, Pingdom)

### 2. Performance Monitoring
- Enable Firebase Performance Monitoring
- Set up Core Web Vitals tracking
- Monitor API response times

### 3. Backup Strategy
- Regular Firestore backups
- Database export schedule
- Disaster recovery plan

### 4. CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm test
      # Add deployment steps
```

---

## 🔐 Security Best Practices

### 1. Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Implement least privilege access
    // See QUICK_START.md for complete rules
  }
}
```

### 2. Environment Variables
- Never commit `.env.local` to Git
- Use platform-specific secret management
- Rotate API keys regularly

### 3. Authentication
- Enable email verification
- Implement rate limiting
- Use Firebase App Check for API protection

---

## 🌐 Custom Domain Setup

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

### Netlify
1. Go to Site Settings > Domain management
2. Add custom domain
3. Update DNS records
4. Enable HTTPS (automatic)

### Google Cloud Run
1. Map custom domain in Cloud Run console
2. Update DNS records
3. Configure SSL certificate

---

## 📈 Scaling Considerations

### Database
- Firestore automatically scales
- Monitor read/write operations
- Implement caching where appropriate
- Use composite indexes for complex queries

### Images
- Use Next.js Image Optimization
- Consider CDN (Cloudinary, Imgix)
- Implement lazy loading

### API Rate Limiting
- Implement request throttling
- Use Firebase App Check
- Monitor quota usage

---

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Firebase Connection Issues
- Check environment variables
- Verify Firebase project settings
- Check authorized domains
- Review security rules

### Performance Issues
- Enable Next.js caching
- Optimize images
- Implement code splitting
- Use React.memo for expensive components

---

## 📞 Support Resources

- **Next.js**: https://nextjs.org/docs
- **Firebase**: https://firebase.google.com/docs
- **Vercel**: https://vercel.com/docs
- **Google Cloud**: https://cloud.google.com/docs

---

## ✅ Launch Checklist

- [ ] Application deployed successfully
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] All environment variables set
- [ ] Firebase security rules deployed
- [ ] Authentication working
- [ ] Payment integration tested
- [ ] Email notifications configured
- [ ] Analytics tracking active
- [ ] Error monitoring enabled
- [ ] Backup strategy in place
- [ ] Performance metrics baseline established
- [ ] User acceptance testing completed
- [ ] Documentation updated
- [ ] Team trained on admin dashboard

---

**🎉 Congratulations! Your StyleHub e-commerce platform is live!**

For ongoing maintenance and updates, refer to the README.md and QUICK_START.md guides.
