# SahYatri Website Dashboard (Next.js)

Real-time dashboard for monitoring bus occupancy, occupancy trends, and bus-level analytics.

## Features

- Live data refresh every 10 seconds
- Bus list view with occupancy status
- Filter by occupancy level (low/medium/high)
- Per-bus detail page with current load, chart and history
- Dark mode toggle
- Works on phones and desktops

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Manrope via next/font
- Chart.js + react-chartjs-2

## Routes

- `/` → Redirects to `/bus`
- `/bus` → All buses overview
- `/bus/[camera_id]` → Detailed analytics for one bus

## API Source

The app fetches occupancy records from:

- `process.env.NEXT_PUBLIC_BUS_API_URL` (if set)
- fallback: `https://bus-api-ihcu.onrender.com/api/occupancy`

Create `.env.local` to override:

```env
NEXT_PUBLIC_BUS_API_URL=http://localhost:3000/api/occupancy
```

## Setup

```bash
npm install
npm run dev
```

Open: http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Project Structure

```text
src/app/
├── layout.tsx
├── page.js
├── globals.css
├── lib/
│   └── bus.js
├── bus/
│   ├── page.js
│   └── [camera_id]/
│       └── page.js
└── components/
    ├── Sparkline.js
    └── ThemeToggle.js
```
