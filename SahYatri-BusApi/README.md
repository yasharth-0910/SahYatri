# SahYatri Bus API

Node.js + Express + PostgreSQL service for storing and serving bus occupancy records.

## What this service does

- Receives occupancy updates from AI detection pipeline
- Stores records in PostgreSQL
- Serves latest records for dashboard and mobile app
- Provides summary statistics

## Tech Stack

- Node.js
- Express
- PostgreSQL (`pg`)
- CORS + dotenv

## Setup

### 1) Install dependencies
```bash
npm install
```

### 2) Create environment file
Create `.env` in this folder:
```env
DATABASE_URL=postgresql://username:password@host:5432/dbname?sslmode=require
```

### 3) Create database table
Run this SQL once:
```sql
CREATE TABLE IF NOT EXISTS occupancy (
  id SERIAL PRIMARY KEY,
  camera_id TEXT NOT NULL,
  occupancy INTEGER NOT NULL,
  capacity INTEGER NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);
```

## Run

Development:
```bash
npm run dev
```

Production:
```bash
npm start
```

Default port: **3000**

## API Endpoints

- `GET /` → Health check
- `POST /api/occupancy` → Insert occupancy record
- `GET /api/occupancy` → Latest 50 records across all cameras
- `GET /api/occupancy/:camera_id` → Latest 50 records for one camera
- `GET /api/occupancy/summary` → Summary metrics
- `DELETE /api/admin/occupancy/:id` → Delete record by ID

## Request/Response Examples

### POST `/api/occupancy`
```json
{
  "camera_id": "bus-1",
  "occupancy": 23,
  "capacity": 40
}
```

Validation rule:
- `occupancy` must be less than or equal to `capacity`

### GET `/api/occupancy/summary`
Returns:
- `total_records`
- `avg_occupancy`
- `latest_timestamp`
- `unique_cameras`

## Notes

- SSL is enabled in DB connection config.
- API is consumed by:
  - `SahYatri-Website`
  - `SahYatri-MobileApp`
  - `SahYatri-DetectionAI`