# SahYatri: Real-Time Smart Bus Occupancy & Passenger Awareness System

SahYatri is an end-to-end hardware + AI + software platform that measures live bus occupancy and GPS location, making buses visible to commuters and operators in real time.
It combines on-bus edge capture, person detection, live location tracking, cloud APIs, and web/mobile dashboards to reduce uncertainty, crowding, and waiting time.

## 🏆 Achievement

**1st Prize Winner – BITBOX 5.0** (organized by **GDG-JIIT-128**)  
**Prize Money:** ₹20,000

## 🚀 Why this project matters

Public transport users often do not know whether an incoming bus is empty, crowded, or full, or where exactly it is on route. This causes inefficient travel choices, uncomfortable rides, and uneven passenger distribution.

SahYatri solves this by giving live occupancy visibility and GPS-based bus tracking before boarding, similar to modern private bus apps.

## 🧠 Challenge Fit (EW Project Challenge 2026)

This project aligns directly with:

- **IoT & Edge AI**
- **Smart Mobility / Open Innovation**
- **Robotics & Automation** (automated sensing + reporting pipeline)

It is a hardware-focused solution with embedded systems, image processing, and full-stack interfaces.

## 🏗️ Complete Repository Structure

| Module | Purpose |
|---|---|
| `SahYatri-Hardware/` | Raspberry Pi capture system, local LCD status, and on-device monitoring |
| `SahYatri-DetectionAI/` | FastAPI + YOLO-based people detection service |
| `SahYatri-BusApi/` | Node.js + Express + PostgreSQL data ingestion and retrieval API |
| `SahYatri-Website/` | Next.js dashboard for operators and analytics view |
| `SahYatri-MobileApp/` | Flutter app for commuter-facing occupancy view |
| `SahYatri-3DModel/` | 3D printable enclosure (`SahYatri-3DPrint.stl`) |

## 🔄 How the system works (Step-by-step)

1. Camera captures a frame on the bus at fixed intervals.
2. The frame is sent to the detection API.
3. YOLO model detects people and computes occupancy count.
4. GPS/location information is captured from the onboard device.
5. Count data (`camera_id`, `occupancy`, `capacity`) is posted to Bus API.
6. Bus API stores records in PostgreSQL.
7. Web and mobile clients fetch latest records and show live occupancy + trackable bus presence.
8. Local LCD/web status on device displays occupancy, location, and system health.

## 🧰 Hardware & Components Used

- Raspberry Pi 4
- Camera module (Pi camera)
- 16x2 I2C LCD
- GPS/IP-based location support
- Power setup + cooling + 3D-printed enclosure

## 💻 Software Stack

- **Edge Device:** Python, Flask, OpenCV, Picamera2
- **AI Service:** FastAPI, Ultralytics YOLO, Pillow, Torch
- **Backend API:** Node.js, Express, PostgreSQL
- **Web App:** Next.js, React, Tailwind CSS, Chart.js
- **Mobile App:** Flutter (Dart)

## 📷 Project Assets

### System Flow
![System Design Flowchart](flowchart.jpeg)

### Hardware Circuit / Setup
![Circuit Image](circuit.jpg)

### Demo Video
- Local demo file: `video.mp4`

> For competition submission, upload this demo to YouTube/Vimeo and add that public link here.

## 🛠️ Quick Start

Each module has its own setup guide:

- `SahYatri-Hardware/` (hardware capture service)
- `SahYatri-DetectionAI/README.md`
- `SahYatri-BusApi/README.md`
- `SahYatri-Website/README.md`
- `SahYatri-MobileApp/README.md`

Recommended run order:
1. Start `SahYatri-BusApi`
2. Start `SahYatri-DetectionAI`
3. Start `SahYatri-Website`
4. Start `SahYatri-MobileApp`
5. Run `SahYatri-Hardware/capture.py` on Raspberry Pi

## 🏷️ Suggested Competition Keywords

`Public Transport` · `Crowd Monitoring` · `Passenger Safety` · `Real-Time Analytics` · `Edge AI` · `Smart City` · `IoT Monitoring`

## 🛰️ Real-World Use Case

SahYatri can make government buses digitally trackable (like redBus-style visibility) while also showing real-time crowd levels, helping citizens plan smarter and safer travel.

## 👥 Team

- **Yasharth Singh** – [GitHub](https://github.com/yasharth-0910) · [LinkedIn](https://www.linkedin.com/in/yasharth-singh-b2493b284/)
- **Rakshit Suneja** – [GitHub](https://github.com/rakshit-21) · [LinkedIn](https://www.linkedin.com/in/rakshit-suneja-03894b329)
- **Shivam Kashyap** – [GitHub](https://github.com/Atom0204) · [LinkedIn](http://linkedin.com/in/shivam-kashyap-1899222b9)
- **Aman Verma** – [GitHub](https://github.com/AmanVerma1067) · [LinkedIn](https://in.linkedin.com/in/amanverma1067)

## 📄 License

Open-source project for educational and social impact use.
