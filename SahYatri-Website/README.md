# SahYatri Website Dashboard (Next.js)

Real-time dashboard for monitoring bus occupancy, occupancy trends, and bus-level analytics.

## Features

- Live data refresh every 10 seconds
- Bus list view with occupancy status
- Filter by occupancy level (low/medium/high)
- Per-bus detail page with chart and analytics
- Dark mode toggle
- Responsive UI with modern card-based layout

## Tech Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Framer Motion
- Chart.js + react-chartjs-2

## Routes

- `/` → Landing page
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
├── page.js
├── bus/
│   ├── page.js
│   └── [camera_id]/
│       └── page.js
└── components/
	├── BusCard.js
	├── DarkModeToggle.js
	├── OccupancyChart.js
	└── StatsCard.js
```
