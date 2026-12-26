# SahYatri

Live bus occupancy for commuters and operators. A Raspberry Pi on the bus takes a photo every 5 seconds, a YOLO model counts the people in it, and the count shows up on a web dashboard and a mobile app.

Winner, 1st prize at BITBOX 5.0 by GDG-JIIT-128.

[Demo video](https://youtu.be/_tRNgMNWBdI)

## Why

You usually can't tell if the next bus is empty or packed until it pulls up. SahYatri shows the crowd level before you board.

## How it works

```mermaid
flowchart LR
    cam[Pi camera] --> pi[Raspberry Pi 4<br>capture.py]
    pi -- JPEG --> ai[Detection service<br>FastAPI + YOLOv5xu]
    ai -- count --> pi
    pi --> lcd[16x2 LCD]
    ai -- count only --> api[Bus API<br>Express]
    api --> db[(PostgreSQL)]
    api --> web[Web dashboard<br>Next.js]
    api --> app[Mobile app<br>Flutter]
```

1. The Pi captures a frame and sends it to the detection service.
2. The service counts the people and returns the number to the Pi, which shows it on the LCD.
3. The service also posts the camera ID, count and capacity to the Bus API. Images are not sent to the Bus API.
4. The web dashboard and mobile app poll the Bus API for the latest records.

## Repository layout

| Folder | What's in it |
|---|---|
| [`SahYatri-Hardware/`](SahYatri-Hardware/) | Capture script for the Pi: camera, LCD, local status page with video feed |
| [`SahYatri-DetectionAI/`](SahYatri-DetectionAI/) | People counting service |
| [`SahYatri-BusApi/`](SahYatri-BusApi/) | REST API and database layer |
| [`SahYatri-Website/`](SahYatri-Website/) | Web dashboard |
| [`SahYatri-MobileApp/`](SahYatri-MobileApp/) | Mobile app |
| [`SahYatri-3DModel/`](SahYatri-3DModel/) | 3D printable enclosure |

## Hardware

- Raspberry Pi 4
- Pi Camera module
- 16x2 I2C LCD (PCF8574, address `0x27`)
- Power supply, cooling and the 3D printed enclosure

![Prototype wiring](circuit.jpg)

## Running it

Start the services in this order. Each folder has its own README with more detail.

### 1. Bus API

Needs Node.js and a PostgreSQL database. Create the table and a `.env` file as described in [its README](SahYatri-BusApi/README.md).

```bash
cd SahYatri-BusApi
npm install
npm start          # port 3000
```

### 2. Detection service

```bash
cd SahYatri-DetectionAI
pip install -r requirement.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

It posts to a hosted Bus API by default. To use your local one, change `BUS_API_URL` in `main.py`.

### 3. Web dashboard

```bash
cd SahYatri-Website
npm install
echo "NEXT_PUBLIC_BUS_API_URL=http://localhost:3000/api/occupancy" > .env.local
npm run dev -- -p 3001
```

Open http://localhost:3001/bus.

### 4. Mobile app

The platform folders are not checked in, so generate them once.

```bash
cd SahYatri-MobileApp
flutter create .
flutter pub get
flutter run
```

The API URL is set in `lib/services/api_service.dart`.

### 5. Raspberry Pi

```bash
sudo apt install python3-picamera2
pip install flask requests opencv-python numpy geocoder RPLCD smbus2
python3 SahYatri-Hardware/capture.py
```

Set `API_URL` in `capture.py` to the address of the machine running the detection service. The local status page is on port 8001.

## Current limitations

- Location is city level, estimated from the Pi's IP address. It is shown on the Pi and is not yet sent to the server, so the web and mobile apps don't track bus position.
- Capacity is fixed at 40. The Bus API rejects counts above capacity, so over capacity readings are not stored.
- The APIs have no authentication, including the delete endpoint. Don't expose them publicly as they are.

## Team

| Name | Links |
|---|---|
| Yasharth Singh | [GitHub](https://github.com/yasharth-0910), [LinkedIn](https://www.linkedin.com/in/yasharth-singh-b2493b284/) |
| Rakshit Suneja | [GitHub](https://github.com/rakshit-21), [LinkedIn](https://www.linkedin.com/in/rakshit-suneja-03894b329) |
| Shivam Kashyap | [GitHub](https://github.com/Atom0204), [LinkedIn](https://linkedin.com/in/shivam-kashyap-1899222b9) |
| Aman Verma | [GitHub](https://github.com/AmanVerma1067), [LinkedIn](https://in.linkedin.com/in/amanverma1067) |
