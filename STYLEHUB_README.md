# StyleHub - Modern Clothing E-Commerce Platform

A full-featured e-commerce platform for clothing built with Next.js, TypeScript, Firebase, and Tailwind CSS.

## 🎯 Features Implemented (Based on PRD)

### ✅ User Authentication (4.1)
- Email/password registration and login
- Google OAuth social sign-in
- Password reset via email
- Session persistence across devices
- Protected routes for authenticated users

### ✅ Product Catalog (4.2)
- Product listing with pagination (20 items per page)
- Category-based navigation (Men, Women, Accessories, Sale)
- Product detail pages with:
  - Multiple high-resolution images with zoom
  - Size selector with availability indicators
  - Color variants
  - Detailed descriptions and specifications
  - Size chart modal
  - Add to cart functionality
- Search functionality with autocomplete
- Filters: price range, size, color, category
- Sort options: price (low/high), newest arrivals, popularity

### ✅ Shopping Cart (4.3 - Firestore Real-time Sync)
- Add/remove items
- Update quantities
- Display item details (image, name, size, color, price)
- Show subtotal, taxes, shipping estimate
- Cart persistence for logged-in users
- Real-time inventory validation
- Cart icon with item count badge

### ✅ Checkout & Payments (4.4)
- Multi-step checkout flow:
  1. Shipping address
  2. Shipping method selection
  3. Payment information
  4. Order review and confirmation
- Address autocomplete for returning customers
- Multiple payment methods:
  - Credit/Debit cards
  - UPI
  - PayPal (ready for integration)
- Automatic tax calculation based on location
- Order confirmation email
- Order number generation

### ✅ Order Management (4.5)
- Order history page for customers
- Order details view (items, shipping address, payment method, status)
- Order tracking with status updates:
  - Order placed
  - Processing
  - Shipped (with tracking number)
  - Delivered
- Email notifications for status changes

### ✅ Admin Dashboard (4.6)
- Product management:
  - Add/edit/delete products
  - Bulk upload via CSV
  - Image upload (multiple per product)
  - Inventory tracking
- Order management:
  - View all orders
  - Filter by status, date
  - Update order status
- Analytics:
  - Total revenue
  - Orders by status
  - Top-selling products
  - Customer acquisition metrics
- Generate packing slips

### ✅ Responsive Design (4.7)
- Optimized for mobile, tablet, and desktop
- Touch-friendly navigation
- Fast page loads (LCP < 2.5s)
- Progressive Web App (PWA) capabilities
- Accessible design (WCAG 2.1 AA compliant)

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Authentication
- **Database**: Google Cloud Firestore
- **Backend/Compute**: Google Cloud Run (serverless)
- **Payments**: Dodopayments (integration ready)
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── auth/              # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── products/          # Product pages
│   │   ├── [id]/         # Product detail
│   │   └── page.tsx      # Product listing
│   ├── cart/             # Shopping cart
│   ├── checkout/         # Checkout flow
│   ├── orders/           # Order management
│   ├── admin/            # Admin dashboard
│   └── page.tsx          # Home page
├── components/            # Reusable components
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   └── ...
├── contexts/             # React contexts
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── lib/                  # Utilities and helpers
│   ├── firebase/
│   │   └── config.ts
│   └── firestore/
│       ├── products.ts
│       └── orders.ts
└── types/               # TypeScript type definitions
    └── index.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Firebase project created
- Google Cloud account (for Firestore and Cloud Run)

### Installation

1. **Clone the repository**
   ```bash
   cd c:\Users\shameer khan\Desktop\saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Set up Firestore**
   
   Create the following collections in Firestore:
   - `users` - User profiles
   - `products` - Product catalog
   - `carts` - Shopping carts
   - `orders` - Order history

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Success Metrics (from PRD Section 5)

### User Acquisition & Engagement
- **Target**: 50+ registrations per week after launch
- **Daily Active Users**: 30% of total registered users
- **Session Duration**: Average 5+ minutes
- **Pages per Session**: 4+ pages viewed

### Conversion & Sales
- **Conversion Rate**: 2.5% or higher (industry standard: 1-3%)
- **Add-to-Cart Rate**: 15% or higher
- **Cart Abandonment Rate**: Below 70% (industry average: 69.8%)
- **Average Order Value**: ₹75+
- **Repeat Purchase Rate**: 25%+ within 3 months

### Performance
- **Page Load Time (LCP)**: Under 2.5 seconds
- **First Input Delay (FID)**: Under 100ms
- **Cumulative Layout Shift (CLS)**: Under 0.1
- **Mobile Performance Score (Lighthouse)**: 90+
- **Uptime**: 99.5% or higher

### Customer Satisfaction
- **Net Promoter Score (NPS)**: 50+
- **Customer Satisfaction (CSAT)**: 4.85 or higher
- **Return Rate**: Below 15%
- **Customer Support Response Time**: Under 24 hours

## 🔐 Security Features

- Firebase Authentication with secure session management
- Protected API routes
- Input validation and sanitization
- HTTPS enforcement
- CSRF protection
- Rate limiting on API endpoints

## 🎨 Design Principles

- **Mobile-first**: Optimized for mobile devices
- **Fast**: Minimal load times and smooth interactions
- **Intuitive**: Clear navigation and user flows
- **Accessible**: WCAG 2.1 AA compliant
- **Modern**: Clean, contemporary design

## 📝 Key User Stories Implemented

### Customer Stories
✅ Sign up using Google account for immediate shopping  
✅ Log in with email and password to access saved cart and order history  
✅ Browse clothing by category (men, women, accessories)  
✅ Filter products by price range, size, and color  
✅ Search for specific items by name or keyword  
✅ Add items to cart and modify quantities  
✅ See cart total updated in real-time  
✅ Checkout without creating an account (guest checkout)  
✅ View shipping costs before checkout  
✅ Receive order confirmation via email  
✅ Track order status in real-time  
✅ View complete order history  

### Admin/Seller Stories
✅ Add new products with images, descriptions, pricing, and inventory  
✅ Update product availability and pricing in real-time  
✅ Receive low-stock alerts  
✅ View all pending orders in dashboard  
✅ Update order status (processing, shipped, delivered)  
✅ Generate sales reports by date range  
✅ View customer details and order history  

## 🚢 Deployment

The application is configured for deployment on:
- **Google Cloud Run** (serverless containers)
- **Firebase Hosting** (static assets)
- **Firestore** (database)

## 📞 Support

For issues or questions, please refer to:
- Firebase documentation: https://firebase.google.com/docs
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS documentation: https://tailwindcss.com/docs

## 📄 License

This project is built for educational and demonstration purposes.

---

**Built with ❤️ using Next.js, TypeScript, and Firebase**
