# 🚀 FuelFitDirectory Setup Guide

Complete step-by-step instructions to get your Living Wellness Ecosystem running.

---

## ⚡ Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Node.js 18.17+ installed ([Download](https://nodejs.org/))
- [ ] Git installed
- [ ] Code editor (VS Code recommended)
- [ ] Firebase account ([Sign up](https://firebase.google.com/))
- [ ] Stripe account ([Sign up](https://stripe.com/))
- [ ] Google Cloud account for Gemini API ([Sign up](https://cloud.google.com/))

---

## 📦 Step 1: Install Dependencies

```bash
# Navigate to project directory
cd fuelfitdirectory

# Install all packages
npm install

# This will install:
# - Next.js 14
# - React 18
# - Framer Motion
# - Firebase SDK
# - Stripe
# - Tailwind CSS
# - TypeScript
# - and more...
```

**Expected time:** 2-3 minutes

---

## 🔥 Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Name it: `fuelfitdirectory`
4. Enable Google Analytics (optional)

### 2.2 Enable Services

**Authentication:**
- Go to Authentication > Sign-in method
- Enable: Email/Password, Google

**Firestore Database:**
- Go to Firestore Database
- Create database in production mode
- Location: Choose closest to Arizona (us-west)

**Storage:**
- Go to Storage
- Enable Cloud Storage

### 2.3 Get Configuration

1. Go to Project Settings > General
2. Scroll to "Your apps"
3. Click Web app icon (</>) to create a web app
4. Copy the config object

### 2.4 Update .env

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` and add your Firebase config:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=fuelfitdirectory.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=fuelfitdirectory
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=fuelfitdirectory.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 2.5 Set Firestore Rules

Go to Firestore > Rules and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read for listings
    match /listings/{listing} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // User data - private
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Recipes - read if authenticated
    match /recipes/{recipe} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
    }

    // Public read for affiliates
    match /affiliates/{affiliate} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    // Charity cycles - public read
    match /charity_cycles/{cycle} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 💳 Step 3: Stripe Setup

### 3.1 Create Stripe Account

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Complete account setup
3. Switch to "Developers" mode (toggle in sidebar)

### 3.2 Get API Keys

1. Go to Developers > API keys
2. Copy "Publishable key" and "Secret key"

### 3.3 Create Product

1. Go to Products
2. Click "Add Product"
3. Name: "MoodMeal Premium"
4. Price: $9.99/month (recurring)
5. Copy the Price ID

### 3.4 Update .env

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PRICE_ID=price_...
```

### 3.5 Set Up Webhook (Later)

After deploying, you'll set up a webhook for subscription events.

---

## 🤖 Step 4: Gemini AI Setup

### 4.1 Enable Gemini API

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Enable "Generative Language API"

### 4.2 Update .env

```bash
GEMINI_API_KEY=AIza...
```

### 4.3 Create Cloud Function (Optional)

For production, create a Firebase Cloud Function:

```javascript
// functions/src/index.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

export const generateMeal = functions.https.onCall(async (data, context) => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Generate a healthy recipe for someone feeling ${data.mood}...`;
  const result = await model.generateContent(prompt);

  return result.response.text();
});
```

---

## 📢 Step 5: Google AdSense Setup

### 5.1 Apply for AdSense

1. Go to [Google AdSense](https://www.google.com/adsense/)
2. Apply with your domain
3. Wait for approval (can take 1-2 weeks)

### 5.2 Get Client ID

Once approved:
1. Go to AdSense dashboard
2. Copy your "ca-pub-XXXXXXXXXXXXXXXX" ID

### 5.3 Update .env

```bash
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-1234567890123456
```

### 5.4 Create Ad Units

1. Go to Ads > Overview
2. Create display ad units:
   - "Header Banner" (horizontal)
   - "Sidebar" (vertical)
   - "Interstitial" (full-screen)
3. Copy the data-ad-slot IDs

### 5.5 Update Components

Edit `/components/shared/AdContainer.tsx` and use your slot IDs:

```tsx
<AdContainer slot="1234567890" format="horizontal" />
```

---

## 🎨 Step 6: Customize Content

### 6.1 Update App URL

In `.env`:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

(Change to your domain when deployed)

### 6.2 Add Sample Data (Optional)

Create a script to seed Firestore:

```typescript
// scripts/seed.ts
import { db } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const sampleListings = [
  {
    name: "Phoenix Peak Performance",
    category: "gym",
    // ... more fields
  }
];

sampleListings.forEach(listing => {
  addDoc(collection(db, 'listings'), listing);
});
```

---

## 🏃 Step 7: Run the Project

### Development Mode

```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 🚀 Step 8: Deployment (Vercel)

### 8.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 8.2 Deploy

```bash
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: fuelfitdirectory
# - Directory: ./
# - Build command: npm run build
# - Output directory: .next
```

### 8.3 Add Environment Variables

In Vercel dashboard:
1. Go to Settings > Environment Variables
2. Add all variables from `.env`
3. Redeploy

### 8.4 Set Custom Domain (Optional)

1. Go to Settings > Domains
2. Add: fuelfitdirectory.com
3. Update DNS records

---

## ✅ Verification Checklist

After setup, verify these work:

- [ ] Homepage loads with animated background
- [ ] Search bar functions
- [ ] Can navigate to `/app/dashboard`
- [ ] Mood selector displays correctly
- [ ] `/affiliates` page loads on mobile
- [ ] No console errors
- [ ] Firebase connection works
- [ ] Tailwind styles apply

---

## 🐛 Common Issues & Fixes

### Issue: "Module not found" errors

**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Firebase "Permission denied"

**Fix:** Check Firestore rules (Step 2.5)

### Issue: Styles not loading

**Fix:** Restart dev server after Tailwind config changes

### Issue: AdSense not showing

**Fix:** AdSense takes 24-48 hours after first setup

---

## 📚 Next Steps

1. **Add Authentication:**
   - Implement sign-up/login UI
   - Connect Firebase Auth

2. **Build Search:**
   - Index listings in Algolia or Firestore
   - Create search results page

3. **Connect Gemini:**
   - Build Cloud Function for meal generation
   - Test with different moods

4. **Add Analytics:**
   - Google Analytics 4
   - Track affiliate clicks

5. **Content Population:**
   - Add real Arizona businesses
   - Create affiliate product database

---

## 🆘 Getting Help

If you encounter issues:

1. Check the console for errors
2. Review environment variables
3. Verify Firebase configuration
4. Check Next.js documentation
5. Search GitHub issues

---

**You're ready to launch! 🔥**
