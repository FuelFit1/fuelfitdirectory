# 🔌 Integration Guide - Firebase, Stripe & Gemini

Complete instructions for integrating all three services into your FuelFitDirectory.

---

## 📋 Table of Contents

1. [Firebase Setup](#firebase-setup)
2. [Stripe Setup](#stripe-setup)
3. [Gemini AI Setup](#gemini-ai-setup)
4. [Database Seeding](#database-seeding)
5. [Testing](#testing)
6. [Troubleshooting](#troubleshooting)

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name: `fuelfitdirectory`
4. Enable Google Analytics (optional)
5. Create project

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Enable sign-in methods:
   - ✅ **Email/Password** - Click enable
   - ✅ **Google** - Click enable, add support email

### Step 3: Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Start in **production mode**
4. Choose location: **us-west2** (closest to Arizona)
5. Click "Enable"

### Step 4: Set Firestore Security Rules

Go to **Firestore > Rules** and paste:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Listings - public read, auth write
    match /listings/{listing} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Users - private
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Recipes - authenticated users
    match /recipes/{recipe} {
      allow read, create: if request.auth != null;
      allow update, delete: if request.auth != null && resource.data.createdBy == request.auth.uid;
    }

    // Affiliates - public read
    match /affiliates/{affiliate} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Charity - public read
    match /charity_cycles/{cycle} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Analytics - write only
    match /analytics_events/{event} {
      allow create: if true;
    }
  }
}
\`\`\`

### Step 5: Enable Storage

1. Go to **Storage**
2. Click "Get started"
3. Use production mode rules
4. Same location as Firestore

### Step 6: Get Configuration Keys

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click **Web** icon (</>)
4. Register app name: `fuelfitdirectory-web`
5. **Copy the config object**

### Step 7: Update .env File

Create `.env.local` in your project root:

\`\`\`bash
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=fuelfitdirectory.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=fuelfitdirectory
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=fuelfitdirectory.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
\`\`\`

---

## 💳 Stripe Setup

### Step 1: Create Stripe Account

1. Go to [Stripe](https://dashboard.stripe.com/register)
2. Create account
3. Complete business verification (can skip initially for testing)

### Step 2: Get API Keys

1. Go to **Developers** > **API keys**
2. Toggle to **Test mode** (for development)
3. Copy:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`)

### Step 3: Create Product

1. Go to **Products** > **Add Product**
2. Fill in:
   - Name: `MoodMeal Premium`
   - Description: `Unlimited AI-generated meals and ad-free experience`
   - Pricing model: **Recurring**
   - Price: **$9.99 USD**
   - Billing period: **Monthly**
3. Click "Save product"
4. **Copy the Price ID** (starts with `price_`)

### Step 4: Update .env File

Add to `.env.local`:

\`\`\`bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PRICE_ID=price_...
\`\`\`

### Step 5: Set Up Webhook (After Deployment)

1. Deploy your site first
2. Go to **Developers** > **Webhooks**
3. Click "Add endpoint"
4. Endpoint URL: `https://your-domain.com/api/stripe/webhook`
5. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
6. Click "Add endpoint"
7. **Copy the Signing secret** (starts with `whsec_`)

Add to `.env.local`:

\`\`\`bash
STRIPE_WEBHOOK_SECRET=whsec_...
\`\`\`

---

## 🤖 Gemini AI Setup

### Step 1: Get API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API key"
3. Select a Google Cloud project (or create new)
4. **Copy the API key**

### Step 2: Enable API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to **APIs & Services** > **Enable APIs**
4. Search for "Generative Language API"
5. Click **Enable**

### Step 3: Update .env File

Add to `.env.local`:

\`\`\`bash
GEMINI_API_KEY=AIzaSyB...
\`\`\`

### Step 4: Test Connection

Run this command:

\`\`\`bash
node -e "
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
model.generateContent('Hello').then(r => console.log(r.response.text()));
"
\`\`\`

---

## 🌱 Database Seeding

### Step 1: Install tsx (TypeScript executor)

\`\`\`bash
npm install -D tsx
\`\`\`

### Step 2: Add Script to package.json

Add to `"scripts"`:

\`\`\`json
"seed": "tsx scripts/seed-database.ts"
\`\`\`

### Step 3: Run Seeder

\`\`\`bash
npm run seed
\`\`\`

This will create:
- ✅ 5 Arizona business listings
- ✅ 7 affiliate products
- ✅ 1 active charity campaign

### Step 4: Verify in Firebase

1. Go to Firebase Console
2. Open **Firestore Database**
3. Check collections:
   - `listings` - 5 documents
   - `affiliates` - 7 documents
   - `charity_cycles` - 1 document

---

## 🧪 Testing

### Test 1: Authentication

1. Start dev server: `npm run dev`
2. Open `http://localhost:3000`
3. Click sign-in/sign-up
4. Create account or sign in with Google
5. Check Firebase Console > **Authentication** for new user

### Test 2: Meal Generation

1. Sign in
2. Go to `/app/dashboard`
3. Select a mood
4. Click "Generate My Meal"
5. Should see AI-generated recipe (may take 5-10 seconds)
6. Check Firebase Console > **Firestore** > `recipes` collection

### Test 3: Stripe Checkout

1. Sign in
2. Go to `/app/pricing`
3. Click "Upgrade to Premium"
4. Should redirect to Stripe Checkout
5. Use test card: `4242 4242 4242 4242`
6. Expiry: Any future date
7. CVC: Any 3 digits

### Test 4: Affiliate Tracking

1. Go to `/affiliates`
2. Click any product link
3. Check Firebase Console > **Firestore** > `analytics_events`
4. Should see new event with `eventType: "affiliate_click"`

---

## ⚠️ Troubleshooting

### Firebase: "Permission denied"

**Problem:** Can't read/write to Firestore

**Solution:**
1. Check Firestore Rules (Step 4 of Firebase setup)
2. Make sure user is authenticated
3. Verify user UID matches in console

### Stripe: "No such price"

**Problem:** Price ID not found

**Solution:**
1. Go to Stripe Dashboard > Products
2. Find your product
3. Click the price
4. Copy the exact Price ID (starts with `price_`)
5. Update `.env.local`
6. Restart dev server

### Gemini: "API key not valid"

**Problem:** Gemini API not working

**Solution:**
1. Check API key in Google AI Studio
2. Make sure "Generative Language API" is enabled
3. Verify key starts with `AIzaSy`
4. Try regenerating the key

### Build Error: "Module not found"

**Problem:** Missing dependencies

**Solution:**
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

---

## ✅ Final Checklist

Before going live:

- [ ] Firebase Authentication enabled
- [ ] Firestore rules updated
- [ ] Database seeded with sample data
- [ ] Stripe product created ($9.99/month)
- [ ] Gemini API key working
- [ ] All environment variables in `.env.local`
- [ ] Test signup/signin flow
- [ ] Test meal generation
- [ ] Test Stripe checkout (test mode)
- [ ] Verify affiliate click tracking

---

## 🚀 Ready to Launch!

Once all tests pass:

1. Deploy to Vercel/production
2. Add production environment variables
3. Set up Stripe webhook with live URL
4. Switch Stripe to live mode
5. Apply for Google AdSense
6. Start promoting!

---

**Need help?** Check the main README or open an issue on GitHub.
