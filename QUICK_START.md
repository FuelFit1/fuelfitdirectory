# ⚡ Quick Start - Get Running in 15 Minutes

The fastest way to get FuelFitDirectory up and running with all services integrated.

---

## 📋 Prerequisites Checklist

Before you start, make sure you have:

- [ ] Node.js 18.17+ installed
- [ ] Firebase account (free tier works)
- [ ] Stripe account (test mode)
- [ ] Gemini API key from Google AI Studio
- [ ] Code editor (VS Code recommended)

---

## 🚀 15-Minute Setup

### **Minutes 1-3: Install**

```bash
cd fuelfitdirectory
npm install
```

### **Minutes 4-6: Firebase**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create project: `fuelfitdirectory`
3. Enable **Authentication** > Email/Password + Google
4. Create **Firestore Database** (production mode, us-west2)
5. Copy config from **Project Settings** > Web app

### **Minutes 7-9: Environment Variables**

Create `.env.local`:

```bash
# Firebase (from step above)
NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Stripe (get from stripe.com/test)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PRICE_ID=price_...

# Gemini AI (from makersuite.google.com)
GEMINI_API_KEY=AIzaSy...

# Local
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### **Minutes 10-11: Stripe Product**

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/)
2. Products > Add Product
3. Name: `MoodMeal Premium`
4. Price: $9.99/month (recurring)
5. Copy the Price ID

### **Minutes 12-13: Gemini API**

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API key
3. Enable "Generative Language API" in Cloud Console
4. Copy key to `.env.local`

### **Minute 14: Seed Database**

```bash
npm run seed
```

This adds:
- 5 Arizona businesses
- 7 affiliate products
- 1 charity campaign

### **Minute 15: Launch!**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ✅ Verification Tests

### **Test 1: Homepage (30 seconds)**

- Visit `http://localhost:3000`
- See animated background blobs ✓
- Phoenix particles floating ✓
- Search bar glowing ✓

### **Test 2: Authentication (1 minute)**

- Click sign in/sign up
- Create account with email
- Check Firebase Console > Authentication
- Should see new user ✓

### **Test 3: Meal Generation (2 minutes)**

- Sign in
- Go to `/app/dashboard`
- Select "Stressed" mood
- Click "Generate My Meal"
- Wait 5-10 seconds
- See AI-generated recipe ✓
- Check Firebase > Firestore > `recipes` ✓

### **Test 4: Stripe (2 minutes)**

- Go to `/app/pricing`
- Click "Upgrade to Premium"
- Should redirect to Stripe Checkout
- Use test card: `4242 4242 4242 4242`
- Expiry: `12/34`, CVC: `123`
- Complete payment ✓

### **Test 5: Listings (30 seconds)**

- Go back to homepage
- Scroll to "Featured Wellness Partners"
- Should see 3 seeded businesses ✓

---

## 🎯 What Works Right Now

✅ **Full authentication** (email + Google OAuth)
✅ **AI meal generation** (real Gemini API)
✅ **Stripe subscriptions** (test mode)
✅ **Free tier limits** (3 meals/day)
✅ **Database with sample data**
✅ **All three zones** (Directory, MoodMeal, Affiliates)
✅ **Living animations** (blobs, particles, glassmorphism)
✅ **Responsive design** (mobile-optimized)

---

## 📂 Key Files Reference

### **Need to modify something? Look here:**

| What | File |
|------|------|
| Color theme | `tailwind.config.ts` |
| Environment vars | `.env.local` |
| Database operations | `lib/firestore.ts` |
| AI meal generation | `lib/gemini.ts` |
| Stripe integration | `lib/stripe.ts` |
| Auth provider | `components/auth/AuthProvider.tsx` |
| Homepage | `app/(directory)/page.tsx` |
| Dashboard | `app/(app)/app/dashboard/page.tsx` |
| Affiliates | `app/(affiliates)/affiliates/page.tsx` |

---

## 🆘 Common Issues

### **"Module not found"**

```bash
rm -rf node_modules package-lock.json
npm install
```

### **Firebase permission denied**

Check Firestore rules in Firebase Console:
- Rules tab > should allow read/write
- See `INTEGRATION_GUIDE.md` for correct rules

### **Gemini not generating meals**

- Check API key is correct in `.env.local`
- Verify "Generative Language API" is enabled
- Look at browser console for errors

### **Stripe checkout not loading**

- Check Price ID is correct
- Verify publishable key starts with `pk_test_`
- Look at Network tab in browser dev tools

---

## 📚 Next Steps

### **For Development:**

1. Read `INTEGRATION_GUIDE.md` for detailed docs
2. Customize design in Tailwind config
3. Add more sample listings to seed script
4. Test all 8 mood types for meal generation

### **For Production:**

1. Deploy to Vercel (see `SETUP_GUIDE.md`)
2. Set up Stripe webhook with live URL
3. Switch to Stripe live mode
4. Apply for Google AdSense
5. Add custom domain

### **For Growth:**

1. Add Google Maps integration
2. Build search with Algolia
3. Create admin dashboard
4. Set up email notifications
5. Launch marketing campaigns

---

## 🎉 You're Ready!

If all tests pass, you have a fully functional:
- **Wellness Directory** with 5 Arizona businesses
- **AI Meal Generator** powered by Gemini Pro
- **Subscription System** with Stripe
- **Affiliate Platform** with tracking
- **Living UI** with breathtaking animations

**Time to customize and launch! 🚀**

---

**Questions?** Check the full docs:
- `README.md` - Overview
- `SETUP_GUIDE.md` - Detailed setup
- `INTEGRATION_GUIDE.md` - Service integration
- `SERVICES_INTEGRATION_COMPLETE.md` - What was built
