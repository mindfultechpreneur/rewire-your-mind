# 🚀 Complete Setup Guide - Rewire Your Mind

Follow these steps to get your recovery app running locally and deployed to production.

---

## ✅ Step 1: Install Dependencies

Open your terminal in the `rewire-your-mind` folder:

```bash
cd rewire-your-mind
npm install
```

Wait for all packages to install (~2-3 minutes).

---

## ✅ Step 2: Create Supabase Project

### 2.1 Sign Up for Supabase
1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign in with GitHub (recommended)

### 2.2 Create New Project
1. Click "New Project"
2. Choose your organization
3. Enter project details:
   - **Name**: `rewire-your-mind` (or your choice)
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Choose closest to you
4. Click "Create new project" (takes ~2 minutes)

### 2.3 Run Database Schema
1. Once project is ready, click **SQL Editor** in left sidebar
2. Click "New query"
3. Copy the **entire** content of `supabase/schema.sql`
4. Paste into the SQL editor
5. Click **RUN** button (bottom right)
6. You should see "Success. No rows returned"

### 2.4 Enable Email Auth
1. Go to **Authentication** > **Providers** in left sidebar
2. Find "Email" provider
3. Make sure it's **enabled** (should be by default)
4. Scroll down, click **Save**

### 2.5 Get API Keys
1. Go to **Settings** > **API** in left sidebar
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

---

## ✅ Step 3: Configure Environment Variables

### 3.1 Create .env.local File
In the `rewire-your-mind` folder, create a file named `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual values from Step 2.5.

**Important**: Never commit `.env.local` to Git (it's already in `.gitignore`).

---

## ✅ Step 4: Create PWA Icons

You need two icon files for the PWA to work properly.

### Option A: Quick Placeholder (for testing)
1. Find any square image (logo, photo, etc.)
2. Resize to 192x192 pixels
3. Save as `public/icon-192.png`
4. Resize to 512x512 pixels
5. Save as `public/icon-512.png`

### Option B: Professional Icons (recommended)
Use an online tool:

**Method 1: Favicon.io**
1. Go to [https://favicon.io/favicon-generator/](https://favicon.io/favicon-generator/)
2. Create icon with:
   - Text: "RYM" or brain emoji 🧠
   - Background: Gradient (purple to orange)
   - Font: Your choice
3. Download the package
4. Extract and rename:
   - `android-chrome-192x192.png` → `icon-192.png`
   - `android-chrome-512x512.png` → `icon-512.png`
5. Move both to `public/` folder

**Method 2: Canva (best quality)**
1. Go to [https://canva.com](https://canva.com)
2. Create new design (512x512px)
3. Add gradient background (purple → pink → orange)
4. Add brain icon or abstract wave pattern
5. Download as PNG
6. Resize one copy to 192x192px
7. Save both to `public/` folder

---

## ✅ Step 5: Create Audio Placeholder Folder

```bash
mkdir public/audio
```

This is where you'll add MP3 files later. The app uses `/audio/placeholder.mp3` for now.

---

## ✅ Step 6: Run Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

**Open [http://localhost:3000](http://localhost:3000) in your browser!**

---

## ✅ Step 7: Test the App Locally

### 7.1 Sign Up
1. You'll be redirected to `/login`
2. Click "Sign up"
3. Enter email and password (min 6 characters)
4. Click "Sign Up"
5. You should be redirected to the dashboard

### 7.2 Complete Daily Check-in
1. Click "Daily Check-in" button or tab
2. Set urge intensity slider
3. Choose mood
4. Check DEADS techniques (optional)
5. Add notes (optional)
6. Click "Complete Check-in"

### 7.3 Create Journal Entry
1. Click "Journal" tab
2. Click "+ New Entry"
3. Fill in title and body
4. Click "Save Entry"
5. Test "Export CSV" button

### 7.4 Test Audio Library
1. Click "Audio" tab
2. Browse 8 demo tracks
3. Click play button (will show placeholder message)

### 7.5 Check Settings
1. Click "Settings" tab
2. View account info
3. Test "Sign Out" button

---

## ✅ Step 8: Deploy to Vercel

### 8.1 Push to GitHub
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Rewire Your Mind app"

# Create GitHub repo (on github.com)
# Then add remote and push:
git remote add origin https://github.com/YOUR-USERNAME/rewire-your-mind.git
git branch -M main
git push -u origin main
```

### 8.2 Deploy to Vercel
1. Go to [https://vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New" > "Project"
4. Import your `rewire-your-mind` repository
5. **Before deploying**, add environment variables:
   - Click "Environment Variables"
   - Add `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
6. Click "Deploy"
7. Wait 2-3 minutes for deployment

### 8.3 Test Production App
1. Click "Visit" on deployment success page
2. Your app is now live! 🎉
3. URL will be: `https://rewire-your-mind-xyz.vercel.app`

### 8.4 Add Custom Domain (Optional)
1. In Vercel project settings, go to "Domains"
2. Add your domain (e.g., `app.yourdomain.com`)
3. Follow DNS configuration steps
4. Wait for SSL certificate (automatic)

---

## ✅ Step 9: Install as PWA (Optional)

### On Mobile (iOS/Android)
1. Open your deployed app in Safari/Chrome
2. **iOS**: Tap Share → "Add to Home Screen"
3. **Android**: Tap menu → "Install app" or "Add to Home screen"
4. App will appear on home screen like a native app

### On Desktop (Chrome/Edge)
1. Open your deployed app
2. Look for install icon in address bar
3. Click "Install"
4. App opens in standalone window

---

## 🎯 Next Steps

### Add Real Audio Files
1. Create MP3 files for each category:
   - SOS: Emergency techniques (3-5 min)
   - Induction: Hypnosis sessions (15-20 min)
   - Deep Sleep: Sleep hypnosis (45-60 min)
   - Subliminal: Background tracks (25-30 min)
2. Save to `public/audio/` folder
3. Update file URLs in `app/audio/page.tsx`

### Test Premium Features
1. Go to Supabase Dashboard
2. Click **Table Editor** > **profiles**
3. Find your user row
4. Change `is_premium` to `true`
5. Refresh app to see unlimited access

### Future Enhancements
- Add Stripe for payments
- Add analytics tracking
- Add push notifications
- Add data visualization charts
- Add community features

---

## 🐛 Troubleshooting

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Can't connect to Supabase
- Check `.env.local` has correct values
- Verify Supabase project is active
- Check SQL schema ran successfully

### TypeScript errors in VS Code
- Install packages: `npm install`
- Restart VS Code
- Errors should disappear

### Auth not working
- Enable Email provider in Supabase Auth settings
- Check RLS policies are enabled
- Verify middleware is configured

### PWA not installable
- Must use HTTPS (works on Vercel automatically)
- Check `manifest.json` icons exist
- Test in Chrome DevTools > Application > Manifest

---

## 📞 Support

If you encounter issues:
1. Check Supabase logs: Dashboard > Logs
2. Check browser console: F12 > Console tab
3. Check Vercel logs: Deployment > Functions tab

---

## 🎉 You're Done!

Your recovery app is now:
✅ Running locally  
✅ Connected to Supabase  
✅ Deployed to production  
✅ Installable as PWA  

**Start your recovery journey today!** 💪
