# 🔥 FuelFitDirectory - Living Wellness Ecosystem

**The world's first bio-digital wellness platform.** A hybrid directory, AI SaaS, and affiliate hub built with Next.js 14, featuring breathtaking "living" animations and instant monetization.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)

---

## 🌟 Features

### **Three Distinct Zones**

1. **Directory Zone** - Public wellness directory for Arizona
   - 🔍 Advanced search with geolocation
   - ⭐ FuelFit Score rating system (1-5 stars)
   - 🏋️ Categories: Gyms, Yoga, Massage, Nutrition, Healthy Eats
   - ❤️ Monthly charity donations (verified 501c3s)
   - 📱 "Claim Your Listing" for businesses

2. **MoodMeal AI Zone** - Emotional nutrition SaaS
   - 🎯 Mood-based meal generation (8 moods)
   - 🤖 Powered by Gemini Pro AI
   - 📊 Macro tracking & nutrition insights
   - 📔 Personal meal journal (Premium)
   - 💎 Free tier (3 meals/day) + Premium (unlimited)

3. **Affiliates Zone** - Book companion hub
   - 📖 Mobile-first "link-in-bio" design
   - 📚 Chapter-organized affiliate links
   - 📱 QR Code optimized
   - 📈 Click tracking & analytics

---

## 🎨 The Bio-Digital Neon Aesthetic

This isn't a boring white website. Every page features:

- **Living Backgrounds:** Animated gradient blobs that breathe and move
- **Glassmorphism:** Frosted glass cards with neon borders
- **Phoenix Particles:** Floating particle animations on the hero
- **Neon Glow Effects:** Cyan, Orange, Lime, and Gold accents
- **Smooth Animations:** Framer Motion powers every interaction

### Color Palette

```css
Deep Space: #0A0A2A → #1a0b2e
Life Cyan:  #00FFFF (borders, active states)
Phoenix Orange: #FF4500 (CTAs, "burn" effects)
Organic Lime: #32CD32 (health indicators)
Premium Gold: #FFD700 (premium features)
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17+
- npm or yarn
- Firebase account (for backend)
- Stripe account (for payments)
- Gemini API key (for AI)

### Installation

```bash
# Navigate to project
cd fuelfitdirectory

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Add your API keys to .env
# NEXT_PUBLIC_FIREBASE_API_KEY=...
# STRIPE_SECRET_KEY=...
# GEMINI_API_KEY=...

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
fuelfitdirectory/
├── app/
│   ├── (directory)/        # Zone A: Public Directory
│   │   ├── page.tsx        # Homepage with PhoenixHero
│   │   ├── search/         # Search results
│   │   └── listing/[slug]/ # Individual listings
│   ├── (app)/              # Zone B: MoodMeal AI
│   │   └── app/
│   │       ├── dashboard/  # AI Dashboard
│   │       ├── meal-gen/   # Meal generator
│   │       └── journal/    # Premium journal
│   ├── (affiliates)/       # Zone C: Affiliate Hub
│   │   └── affiliates/     # Book companion page
│   ├── globals.css         # Global styles + animations
│   └── layout.tsx          # Root layout
├── components/
│   ├── shared/             # Reusable components
│   │   ├── LivingBackground.tsx  # Animated blob bg
│   │   ├── GlassCard.tsx        # Glassmorphism cards
│   │   ├── Button.tsx           # Neon buttons
│   │   └── AdContainer.tsx      # CLS-optimized ads
│   ├── directory/          # Directory-specific
│   ├── app/                # MoodMeal-specific
│   └── affiliates/         # Affiliate-specific
├── lib/
│   ├── firebase.ts         # Firebase config
│   ├── utils.ts            # Utilities
│   └── constants.ts        # App constants
├── types/
│   └── index.ts            # TypeScript interfaces
└── public/                 # Static assets
```

---

## 🔥 Key Components

### 1. LivingBackground

Creates the signature "breathing" background blobs:

```tsx
import { LivingBackground } from '@/components/shared/LivingBackground';

<LivingBackground />
```

### 2. PhoenixHero

Hero section with particle animation:

```tsx
import { PhoenixHero } from '@/components/directory/PhoenixHero';

<PhoenixHero />
```

### 3. MoodSelector

The core MoodMeal AI interaction:

```tsx
import { MoodSelector } from '@/components/app/MoodSelector';

<MoodSelector />
```

### 4. AdContainer

CLS-optimized AdSense container:

```tsx
import { AdContainer } from '@/components/shared/AdContainer';

<AdContainer slot="1234567890" format="horizontal" />
```

---

## 💾 Database Schema (Firestore)

### Collections

- **users** - User profiles and subscription status
- **listings** - Business directory entries
- **recipes** - AI-generated meals
- **affiliates** - Affiliate links and tracking
- **charity_cycles** - Monthly charity campaigns

See `/types/index.ts` for full TypeScript interfaces.

---

## 💰 Monetization Strategy

### Multiple Revenue Streams

1. **Google AdSense** - Header, sidebar, and interstitial ads
2. **Premium Subscriptions** - $9.99/month via Stripe
3. **Affiliate Commissions** - Book companion links
4. **Business Listings** - Premium placement fees
5. **Lead Generation** - "Claim Your Listing" conversions

---

## 🎯 SEO & Performance

### SEO Features

- ✅ Dynamic metadata per page
- ✅ JSON-LD schema (LocalBusiness, Recipe)
- ✅ Sitemap generation
- ✅ Mobile-first responsive design
- ✅ Fast loading (Next.js optimizations)

### Performance

- **Turbopack** enabled for fast dev builds
- **Image optimization** with Next.js Image
- **Code splitting** via route groups
- **CLS prevention** with fixed ad heights

---

## 🔐 Environment Variables

```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Gemini AI
GEMINI_API_KEY=

# Google AdSense
NEXT_PUBLIC_ADSENSE_CLIENT_ID=

# App
NEXT_PUBLIC_APP_URL=
```

---

## 🚧 Remaining TODO Items

### High Priority

- [ ] Implement Firebase Authentication
- [ ] Connect Gemini AI API for meal generation
- [ ] Set up Stripe subscription webhooks
- [ ] Build search functionality with Algolia/Firestore
- [ ] Add Google Maps integration for listings
- [ ] Create admin dashboard for listing management

### Medium Priority

- [ ] Implement user reviews/ratings system
- [ ] Add social sharing buttons
- [ ] Create email notification system
- [ ] Build analytics dashboard
- [ ] Add PWA support

### Low Priority

- [ ] Multi-language support
- [ ] Dark/light mode toggle (currently dark only)
- [ ] Export meal plans to PDF
- [ ] Integration with fitness trackers

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14+ (App Router) |
| **Styling** | Tailwind CSS + Framer Motion |
| **Backend** | Firebase (Auth, Firestore, Storage) |
| **Payments** | Stripe |
| **AI** | Google Gemini Pro |
| **Ads** | Google AdSense |
| **Language** | TypeScript 5.4 |
| **Deployment** | Vercel (recommended) |

---

## 📱 Routes

### Directory Zone
- `/` - Homepage
- `/search` - Search results
- `/listing/[slug]` - Business detail page
- `/giveback` - Charity information

### MoodMeal AI Zone
- `/app/dashboard` - Main dashboard
- `/app/meal-gen` - Meal generator
- `/app/journal` - Meal journal (Premium)
- `/app/pricing` - Subscription plans

### Affiliates Zone
- `/affiliates` - Book companion hub

---

## 🎨 Design Philosophy

> **"Make it feel ALIVE."**

Every element should breathe, glow, or move. We're building a bio-digital interface, not a static website. Users should feel like they're interacting with a living organism.

### Animation Principles

1. **Slow & Smooth** - Blobs move over 15-25 seconds
2. **Layered Depth** - Multiple animation speeds create parallax
3. **Purposeful Glow** - Neon effects guide attention
4. **Responsive Touch** - Scale/transform on interaction

---

## 📄 License

Proprietary - All rights reserved.

---

## 🤝 Contributing

This is a private project. For business inquiries, contact the author.

---

## 📞 Support

For technical issues or questions, please open an issue in the repository.

---

**Built with 🔥 by the FuelFit Team**
