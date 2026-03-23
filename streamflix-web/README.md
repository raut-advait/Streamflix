# Streamflix - Netflix-Inspired OTT Web App

A modern, cinematic OTT streaming platform built with React 18, featuring **Watch Parties** as the hero feature. Built specifically for Indian users with INR pricing and IST timezone.

## 🌟 Features

### Core Features
- **🎉 Watch Parties (Hero Feature)** - Create, join, and browse watch parties with friends
- **🎬 Content Browsing** - Browse movies and series with search and filters
- **📺 Detailed Content Pages** - Movie and series detail pages with full metadata
- **💳 Subscription Management** - Multiple plan tiers with family member management
- **👤 User Profile** - Manage watchlist and watch parties

### Design System
- **Cinematic Dark Luxury** aesthetic - IMAX lobby meets luxury streaming
- **Film grain texture** overlay for authentic cinematic feel
- **Bebas Neue** display font for bold, cinematic impact
- **DM Sans** body font for clean readability
- **DM Mono** accent font for metadata
- **Red (#E50914) & Gold (#f5c518)** accent colors
- Smooth animations and hover effects with red glow
- Fully responsive mobile-first design

### Watch Parties Features
- Create public, friends-only, or private watch parties
- Real-time countdown timers showing time until party starts
- "Starting Soon" badges for parties starting within 1 hour
- Attendee management and avatar stacks
- Live preview while creating parties
- Filter by genre, date, privacy, and status
- Discovery tabs for easy navigation

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **React Router v6** - Client-side routing
- **Vite** - Lightning-fast build tool
- **CSS3** - Pure CSS with CSS Variables (no preprocessors)
- **TMDB API** - Real movie/series posters and backdrops

## 📁 Project Structure

```
streamflix-web/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── HeroBanner.jsx
│   │   ├── ContentRow.jsx
│   │   ├── ContentCard.jsx
│   │   ├── WatchPartyCard.jsx
│   │   ├── EpisodeRow.jsx
│   │   ├── PlanCard.jsx
│   │   ├── Modal.jsx
│   │   ├── CountdownTimer.jsx
│   │   └── PartyPreview.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── Browse.jsx
│   │   ├── MovieDetail.jsx
│   │   ├── SeriesDetail.jsx
│   │   ├── WatchParties.jsx
│   │   ├── CreateWatchParty.jsx
│   │   ├── WatchPartyDetail.jsx
│   │   ├── Subscriptions.jsx
│   │   └── Profile.jsx
│   ├── data/              # Static data
│   │   └── content.js     # Movies, series, watch parties
│   ├── App.jsx            # Main app with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation & Running

1. Navigate to the project directory:
```bash
cd streamflix-web
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## ▲ Deploy on Vercel

### 1) Push to GitHub

```bash
git add .
git commit -m "Prepare Vercel deployment"
git push
```

### 2) Import project in Vercel

1. Open Vercel dashboard.
2. Click **Add New... → Project**.
3. Import your GitHub repository.
4. Keep defaults (Vite is auto-detected).

### 3) Configure environment variables

In **Project Settings → Environment Variables**, add:

- `VITE_TMDB_API_KEY` = your TMDB key

Then click **Deploy**.

### 4) Confirm build settings (if prompted)

- Build Command: `npm run build`
- Output Directory: `dist`

### 5) Routing support

This project includes `vercel.json` with a rewrite to `index.html` so React Router routes (for example `/watch-parties/create` and `/watch-parties/:id`) work directly on refresh/open.

### 6) Redeploy after env updates

If you change env vars later, trigger a **Redeploy** from the latest deployment in Vercel.

## 📄 Pages Overview

### Home (`/`)
- Auto-rotating hero banner with featured content
- Active watch parties grid
- Multiple content rows (Continue Watching, Trending, etc.)

### Browse (`/browse`)
- Search functionality
- Filter by type (All, Movies, Series)
- Sort by Trending, Rating, Year, A-Z
- Responsive grid layout

### Movie Detail (`/movie/:id`)
- Full movie information with poster and backdrop
- Ratings, cast, director, genres
- Active watch parties for this movie
- Similar movies recommendations

### Series Detail (`/series/:id`)
- Season selector with episode lists
- Episode details with play buttons
- Active watch parties for this series
- Similar series recommendations

### Watch Parties Hub (`/watch-parties`) ⭐ HERO FEATURE
- Large "WATCH TOGETHER, ANYWHERE" header with glowing effect
- Discovery tabs (All, Friends, Public, Starting Soon, By Genre)
- Advanced filters sidebar (Genre, Date, Privacy, Status)
- Party cards with countdown timers and "Starting Soon" badges
- Beautiful grid layout with hover effects

### Create Watch Party (`/watch-parties/create`)
- Two-column layout (Form + Live Preview)
- Select movie/series from dropdown
- Date and time picker (IST)
- Privacy settings with icon cards
- Live preview updates in real-time

### Watch Party Detail (`/watch-parties/:id`)
- Full-width backdrop hero with party title
- Countdown timer showing time until start
- Host and attendee information
- Chat placeholder (available when party starts)
- Movie/series info sidebar

### Subscriptions (`/subscriptions`)
- Current plan banner (Student Plan ₹79/month)
- Three plan tiers (Basic, Premium, Family)
- Plan comparison cards
- Family member management for Family plan

### Profile (`/profile`)
- User avatar and information
- Quick actions (Manage Subscription, Create Party, Settings, Logout)
- My Watch Parties (Created & Joined tabs)
- My Watchlist grid

## 🎨 Design System

### Colors
- Primary BG: `#0a0a0a`
- Card BG: `#181818`
- Accent Red: `#E50914`
- Accent Gold: `#f5c518` (ratings)
- Text Primary: `#ffffff`
- Text Secondary: `#a3a3a3`

### Typography
- Display: Bebas Neue (headings)
- Body: DM Sans (paragraphs, buttons)
- Mono: DM Mono (metadata)

### Effects
- Film grain overlay animation
- Red glow on hover (`box-shadow: 0 0 20px rgba(229, 9, 20, 0.3)`)
- Smooth transitions (0.3s ease)
- Page fade-in animations

## 📝 Important Notes

- **NO VIDEO PLAYBACK** - Clicking Play shows "Video Coming Soon" modal
- **NO AUTHENTICATION** - User is pre-logged in as "Advait"
- **ALL DATA IS HARDCODED** - No backend, all from `src/data/content.js`
- **TMDB IMAGES** - Using real TMDB image CDN with fallbacks
- **IST TIMEZONE** - All times displayed in Indian Standard Time
- **INR CURRENCY** - All prices in Indian Rupees (₹)

## 🎯 User Flow

1. **Landing** → Hero banner auto-rotates, see active watch parties
2. **Browse** → Search and filter movies/series
3. **Detail** → Click content → See full info + active parties
4. **Create Party** → Click "Create Watch Party" → Fill form → Live preview → Submit
5. **Join Party** → Browse parties → Click card → See details → Join
6. **Manage** → Profile → See created/joined parties + watchlist

## 🔥 Key Features to Highlight

1. **Cinematic Design** - Film grain, red glow, luxury feel
2. **Watch Parties Hub** - Most elaborate page, glowing hero section
3. **Live Countdown Timers** - Real-time updates showing time until party
4. **Starting Soon Badges** - Pulsing red badges for parties < 1hr away
5. **Responsive Design** - Works on mobile, tablet, desktop
6. **Smooth Animations** - Page transitions, hover effects, loading states

## 📱 Responsive Breakpoints

- Desktop: 1400px max-width container
- Tablet: 768px - adjusts grid columns
- Mobile: 480px - single column, stacked layout

## 🐛 Known Limitations

- No actual video streaming (placeholder modal)
- No backend API (static data only)
- No real authentication (mock user)
- TMDB images may be blocked by some networks (fallback provided)
- Watch parties don't actually sync (would need WebSocket/backend)

## 🚀 Future Enhancements

If extended with a backend:
- User authentication and authorization
- Real video streaming with HLS/DASH
- Live watch party sync with WebSocket
- Real-time chat during parties
- User-generated watchlists
- Recommendation engine
- Payment integration for subscriptions

---

**Built with ❤️ for Indian OTT users**
