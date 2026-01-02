# Rewire Your Mind - Recovery App

A beautiful, PWA-ready web app for tracking porn and masturbation recovery built with Next.js 14, Supabase, and Tailwind CSS.

## 🎨 Features

- ✅ Email/password authentication (Supabase Auth)
- ✅ Daily check-in system with streak tracking
- ✅ Brain Rewire Level progress bar (0-100 points)
- ✅ DEADS technique tracking (Delay, Escape, Accept, Dispute, Substitute)
- ✅ Journal with CRUD operations and CSV export
- ✅ Audio library with 8 demo tracks (SOS, Induction, Deep Sleep, Subliminal)
- ✅ Free vs Premium account gating (7-day/entry limit for free users)
- ✅ Delete all user data functionality
- ✅ PWA-ready (installable on mobile/desktop)
- ✅ Mobile-first responsive design
- ✅ Sunset/sunrise gradient theme (purple, pink, orange)
- ✅ America/Toronto timezone handling

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd rewire-your-mind
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the entire `supabase/schema.sql` file
3. Copy your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Create PWA Icons

You need to create two PNG icons. You can use tools like:
- [Favicon.io](https://favicon.io/)
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- Or design in Figma/Canva

**Icon Design Suggestion:**
- Abstract brain/wave pattern
- Gradient from purple (#7C3AED) to pink (#EC4899) to orange (#F97316)
- Minimum sizes: 192x192px and 512x512px

Save as:
- `public/icon-192.png` (192x192)
- `public/icon-512.png` (512x512)

**Quick placeholder icons (optional):**
You can temporarily use any 192px and 512px square images for testing.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
rewire-your-mind/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx          # Login page
│   │   └── signup/page.tsx         # Signup page
│   ├── audio/page.tsx               # Audio library
│   ├── checkin/page.tsx             # Daily check-in form
│   ├── dashboard/
│   │   ├── layout.tsx               # Protected layout with navbar
│   │   └── page.tsx                 # Main dashboard
│   ├── journal/page.tsx             # Journal CRUD + CSV export
│   ├── settings/page.tsx            # Settings + delete data
│   ├── globals.css                  # Tailwind + custom styles
│   └── layout.tsx                   # Root layout
├── components/
│   └── Navbar.tsx                   # Bottom navigation
├── lib/
│   ├── actions/
│   │   ├── checkin.ts               # Check-in server actions
│   │   ├── journal.ts               # Journal server actions
│   │   └── user.ts                  # User/profile server actions
│   ├── supabase/
│   │   ├── client.ts                # Browser Supabase client
│   │   └── server.ts                # Server Supabase client
│   └── utils.ts                     # Date, streak, CSV utilities
├── middleware.ts                    # Auth middleware
├── public/
│   ├── manifest.json                # PWA manifest
│   ├── icon-192.png                 # PWA icon (create this)
│   └── icon-512.png                 # PWA icon (create this)
├── supabase/
│   └── schema.sql                   # Database schema
└── tailwind.config.ts               # Tailwind theme config
```

## 🗄️ Database Schema

### Tables:
- **profiles** - User settings (is_premium flag)
- **checkins** - Daily check-ins (urge intensity, mood, DEADS, notes)
- **journal_entries** - User journal entries

All tables have Row Level Security (RLS) enabled.

## 🎯 Points System

- **Check-in**: 10 points each
- **Journal entry**: 5 points each
- **Brain Rewire Level**: Min(100, total points)

Free users: Only last 7 days of data count toward level.

## 📱 PWA Installation

The app is installable on mobile and desktop browsers that support PWA:

1. Open the app in Chrome/Edge/Safari
2. Look for "Install" or "Add to Home Screen" prompt
3. Install and use as a native app

## 🌐 Deployment (Vercel)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### 3. Custom Domain (Optional)

1. Go to Vercel project settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## 🔧 Development

### Key Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Stripe Integration (Future)

The settings page has a placeholder for premium upgrades. To integrate Stripe:

1. Add Stripe SDK: `npm install stripe @stripe/stripe-js`
2. Create Stripe product and pricing
3. Add webhook handler for subscription events
4. Update `is_premium` field on successful payment

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase PostgreSQL
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel

## 🎨 Theme Colors

```css
Deep Purple:   #2D1B69
Vivid Violet:  #7C3AED
Vivid Pink:    #EC4899
Vivid Orange:  #F97316
Golden:        #FCD34D
```

## 📝 Notes

- All timestamps use **America/Toronto** timezone
- Free users limited to last 7 days of check-ins and 7 journal entries
- Premium users have unlimited history
- Audio files are placeholders - replace with real MP3s in `/public/audio/`

## 🐛 Troubleshooting

**TypeScript errors during development?**
- Run `npm install` to ensure all dependencies are installed
- The errors should disappear once packages are installed

**Supabase connection issues?**
- Verify `.env.local` has correct URL and anon key
- Check Supabase project is active
- Verify SQL schema was executed successfully

**Auth not working?**
- Enable Email provider in Supabase Auth settings
- Check middleware configuration
- Verify RLS policies are in place

## 📄 License

MIT - Feel free to use for personal or commercial projects.

---

**Built with ❤️ for recovery and personal growth**
