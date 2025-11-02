# StyleHub - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Firebase

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Authentication**
   - In Firebase Console, go to Authentication
   - Click "Get started"
   - Enable "Email/Password" and "Google" sign-in methods

3. **Create Firestore Database**
   - Go to Firestore Database
   - Click "Create database"
   - Start in **production mode**
   - Choose a location closest to your users

4. **Get Firebase Config**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click the web icon (</>)
   - Copy the config values

### Step 3: Configure Environment Variables

1. Copy the example env file:
   ```bash
   copy .env.local.example .env.local
   ```

2. Edit `.env.local` and add your Firebase config values

### Step 4: Set Up Firestore Security Rules

In Firebase Console > Firestore Database > Rules, add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Carts collection
    match /carts/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Orders collection
    match /orders/{orderId} {
      allow read: if request.auth != null && 
                    (resource.data.userId == request.auth.uid || 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### Step 5: Add Sample Products (Optional)

Create a file `scripts/seed-products.js`:

```javascript
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const sampleProducts = [
  {
    name: "Classic White T-Shirt",
    description: "Premium cotton t-shirt with a comfortable fit",
    price: 599,
    category: "men",
    images: ["https://via.placeholder.com/600"],
    sizes: [
      { size: "S", available: true, inventory: 10 },
      { size: "M", available: true, inventory: 15 },
      { size: "L", available: true, inventory: 12 },
      { size: "XL", available: true, inventory: 8 }
    ],
    colors: [
      { name: "White", hex: "#FFFFFF", available: true },
      { name: "Black", hex: "#000000", available: true }
    ],
    inventory: 45,
    sku: "TSH-001",
    tags: ["casual", "cotton", "basic"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // Add more products...
];

async function seedProducts() {
  for (const product of sampleProducts) {
    await db.collection('products').add(product);
    console.log(`Added: ${product.name}`);
  }
  console.log('Seeding complete!');
}

seedProducts();
```

Run: `node scripts/seed-products.js`

### Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Testing the Application

### Create a Test User
1. Go to `/auth/signup`
2. Sign up with email or Google
3. You'll be redirected to the home page

### Test Shopping Flow
1. Browse products at `/products`
2. Click on a product to view details
3. Select size and color
4. Add to cart
5. View cart at `/cart`
6. Proceed to checkout
7. Fill in shipping details
8. Place order
9. View order at `/orders`

### Create an Admin User
1. Go to Firebase Console > Firestore
2. Find your user document in the `users` collection
3. Edit the document and change `role` from `"customer"` to `"admin"`
4. Refresh the app - you'll now see "Admin Dashboard" in the user menu

## 🎨 Customization

### Change Brand Colors
Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // Add more custom colors
    }
  }
}
```

### Update Logo
Replace the text logo in `src/components/Navbar.tsx` with your own logo image.

### Add More Categories
Update the category types in `src/types/index.ts` and add navigation links in the Navbar.

## 🐛 Troubleshooting

### Firebase Not Initialized
- Check that all environment variables are set in `.env.local`
- Restart the dev server after changing env variables

### Authentication Errors
- Verify that Email/Password and Google auth are enabled in Firebase Console
- Check that the auth domain is correct in your env file

### Products Not Loading
- Make sure Firestore security rules allow read access to products
- Check browser console for errors
- Verify products exist in Firestore

### Build Errors
- Run `npm run type-check` to find TypeScript errors
- Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`

## 📚 Next Steps

1. **Add Real Product Images**: Replace placeholder images with actual product photos
2. **Set Up Payment Processing**: Integrate Dodopayments or Stripe
3. **Configure Email**: Set up transactional emails for order confirmations
4. **Deploy**: Deploy to Vercel, Netlify, or Google Cloud Run
5. **Add Analytics**: Integrate Google Analytics or similar
6. **SEO Optimization**: Add meta tags, sitemap, and structured data

## 🆘 Need Help?

- Check the main README.md for detailed documentation
- Review Firebase documentation: https://firebase.google.com/docs
- Next.js documentation: https://nextjs.org/docs

---

Happy coding! 🎉
