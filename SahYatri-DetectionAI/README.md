# SahYatri Detection AI Service

FastAPI service that runs YOLO-based person detection on bus images and publishes occupancy data.

## What this service does

- Accepts a bus camera image
- Detects and counts people
- Returns occupancy response
- Forwards occupancy payload to Bus API
- Sends warning payload if occupancy exceeds configured capacity

## Tech Stack

- Python
- FastAPI + Uvicorn
- Ultralytics YOLO
- Pillow
- Requests

## API Endpoints

### `GET /health`
Health check endpoint.

### `POST /detect`
Detects people from an uploaded image.

**Request**
- Content type: `multipart/form-data`
- Form file: `image`
- Query param: `camera_id`

**Response (example)**
```json
{
  "camera_id": "bus-1",
  "occupancy": 28,
  "capacity": 40,
  "status": "success"
}
```

## Limits and Rules

- Max image size: **5 MB**
- Capacity constant: **40**
- Warning call is triggered when `occupancy > capacity`

## Local Setup

### 1) Install dependencies
> This repository currently uses `requirement.txt`.

```bash
pip install -r requirement.txt
```

### 2) Run the API
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Service URL: http://localhost:8000

## Docker Setup

```bash
docker build -t sahyatri-detection-ai .
docker run -p 8000:8000 sahyatri-detection-ai
```

## Outbound Integrations

The service currently forwards detection payloads to:

- Bus API: `https://bus-api-ihcu.onrender.com/api/occupancy`
- Warning API: `https://warning-api.onrender.com/api/alert`

## Example cURL

```bash
curl -X POST "http://localhost:8000/detect?camera_id=bus-1" \
  -F "image=@sample.jpg"
```