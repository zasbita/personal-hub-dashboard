# Personal Hub Dashboard

**Real-time admin dashboard** for Personal Hub. Visualize expenses, vehicle status, and sports tracking in one place.

## 🎯 Features

- **📊 Dashboard Overview** - Quick stats on expenses, vehicle status, upcoming matches
- **💰 Expense Tracker** - View, filter, and analyze spending patterns
- **🏍️ Vehicle Monitor** - Track motorcycle mileage and service schedule
- **⚽ Sports Tracker** - View followed teams and upcoming matches
- **📱 Responsive Design** - Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase PostgreSQL
- **Deployment**: Vercel (free tier)
- **Icons**: Lucide React
- **Charts**: Recharts (optional, for Phase 4.1)

## 📦 Installation

### 1. Clone Repository

```bash
cd /c/work/freelance/personal-hub-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create `.env.local` file (copy from `.env.example`):

```bash
# Get these from your Supabase Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_your_key_here
NEXT_PUBLIC_OWNER_ID=your_telegram_id
```

**⚠️ Security:**
- Never commit `.env.local` (already in `.gitignore`)
- Anon keys are safe to expose (tied to RLS policies)
- For production, use Vercel Environment Variables (see step 3 below)

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📋 Project Structure

```
serene-darwin-dashboard/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Overview dashboard
│   ├── globals.css          # Global styles
│   ├── expenses/            # Expenses page
│   ├── vehicle/             # Vehicle page
│   └── sports/              # Sports page
├── components/
│   ├── navbar.tsx           # Top navigation
│   ├── sidebar.tsx          # Side menu
│   ├── cards/               # Stat cards
│   └── tables/              # Data tables
├── lib/
│   ├── supabase.ts          # Supabase client
│   └── api.ts               # API functions
├── public/                  # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🚀 Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Phase 4: Admin Dashboard"
git push origin main
```

### 2. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts:
- Select project: `Create a new project`
- Project name: `personal-hub-dashboard`
- Select root directory: `.` (current)
- Framework: `Next.js`
- Deploy: Automatic

### 3. Add Environment Variables

In Vercel Dashboard:
- Settings → Environment Variables
- Add `NEXT_PUBLIC_SUPABASE_URL`
- Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Add `NEXT_PUBLIC_OWNER_ID`

### 4. Deploy

```bash
vercel --prod
```

Your dashboard is now live! 🎉

**URL Format:** `https://personal-hub-dashboard.vercel.app`

### Overview (`/`)
- Total expenses (this month)
- Vehicle service status
- Upcoming matches count
- Recent expenses table

### Expenses (`/expenses`)
- Full expense table
- Filter by date/category
- Spending trends chart
- Monthly breakdown

### Vehicle (`/vehicle`)
- Current odometer reading
- KM to next service
- Service history
- Maintenance timeline

### Sports (`/sports`)
- Followed teams list
- Upcoming matches
- Match notifications
- Add/remove preferences

### Settings (`/settings`)
- User preferences
- API key management
- Display settings

## 🔐 Security

- Uses Supabase ANON key (client-side only)
- Supports future authentication layer
- Environment variables secured in Vercel
- Data filtered by OWNER_ID for privacy

## 🔄 Real-time Updates

Dashboard auto-refreshes every 30 seconds (configurable):

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    // Fetch data
  }, 30000) // 30 seconds

  return () => clearInterval(interval)
}, [])
```

## 🐛 Troubleshooting

### "Cannot find Supabase environment variables"
- Check `.env.local` file exists
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set

### Dashboard shows "Loading..." forever
- Check Supabase connection in browser console
- Verify CORS settings in Supabase
- Check network tab for API errors

### Expenses not showing
- Ensure `NEXT_PUBLIC_OWNER_ID` matches your Telegram user ID
- Check Supabase RLS policies allow SELECT on expenses

## 📈 Next Steps (Phase 4.1)

- [ ] Add Recharts for expense trends
- [ ] Add expense category breakdown chart
- [ ] Add vehicle maintenance timeline chart
- [ ] Add match notification badges
- [ ] Add data export (CSV/PDF)
- [ ] Add dark mode toggle

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/dashboard-charts`
2. Commit changes: `git commit -m "Add expense charts"`
3. Push: `git push origin feature/dashboard-charts`
4. Create Pull Request

## 📝 License

MIT - Personal project

---

**Dashboard Ready!** 🚀

Deploy to Vercel and start tracking your finances in real-time!
