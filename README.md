<div align="center">

<img src="SahYatri-MobileApp/assets/images/bus_logo.png" alt="SahYatri logo" width="160">

# SahYatri

**Know how crowded the bus is before it reaches your stop.**

A camera on the bus, a YOLO model that counts people, and a live count on web and mobile.

![Raspberry Pi](https://img.shields.io/badge/Raspberry_Pi_4-A22846?style=flat-square&logo=raspberrypi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=flat-square&logo=opencv&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white)

[Demo video](https://youtu.be/_tRNgMNWBdI) &nbsp;|&nbsp; [Web dashboard](https://sahyatri.yasharth.xyz/bus) &nbsp;|&nbsp; [How it works](#how-it-works) &nbsp;|&nbsp; [Setup](#setup)

**1st Prize, BITBOX 5.0** by GDG-JIIT-128

</div>

---

## Why

You usually can't tell if the next bus is empty or packed until it pulls up. That means guesswork for riders, and no record for operators of which buses are overcrowded. SahYatri puts a live head count on your phone.

## What you get

| | |
|---|---|
| **On the bus** | A photo every 5 seconds, the count on a 16x2 LCD, and a local status page with a video feed |
| **On the web** | All buses at a glance, occupancy filters, and a history chart for each bus |
| **On your phone** | Live occupancy cards, auto refresh, light and dark themes |
| **For privacy** | Photos are not sent to the cloud API, only the count is |

## Screenshots

<table>
  <tr>
    <th>Mobile app, light</th>
    <th>Mobile app, dark</th>
    <th>The prototype</th>
  </tr>
  <tr>
    <td><img src="SahYatri-MobileApp/demo/screenshot1.jpeg" alt="Mobile app in light theme" width="240"></td>
    <td><img src="SahYatri-MobileApp/demo/screenshot2.jpeg" alt="Mobile app in dark theme" width="240"></td>
    <td><img src="circuit.jpg" alt="Raspberry Pi with camera and LCD wired up" width="320"></td>
  </tr>
</table>

## How it works

```mermaid
flowchart LR
    pi(Pi 4 and camera<br>on the bus):::bus <-- photo / count --> ai(YOLOv5xu<br>local network):::ai
    pi --> lcd(16x2 LCD):::bus
    ai -- count only --> api(Bus API<br>cloud):::cloud
    api --> db[(PostgreSQL)]:::cloud
    api --> web(Web dashboard):::user
    api --> app(Mobile app):::user

    classDef bus fill:#d97706,stroke:#fbbf24,color:#fff
    classDef ai fill:#7c3aed,stroke:#a78bfa,color:#fff
    classDef cloud fill:#0e7490,stroke:#22d3ee,color:#fff
    classDef user fill:#15803d,stroke:#4ade80,color:#fff
```

1. The Pi takes a photo and sends it to the detection service.
2. The service counts the people and sends the number back to the Pi for the LCD.
3. It also posts the camera ID, count and capacity to the Bus API.
4. The dashboard and the app poll the Bus API for the latest records.

## Project layout

| Folder | What's in it | Built with |
|---|---|---|
| [`SahYatri-Hardware/`](SahYatri-Hardware/) | Capture script for the Pi | Python, Picamera2, OpenCV, Flask |
| [`SahYatri-DetectionAI/`](SahYatri-DetectionAI/) | People counting service | FastAPI, Ultralytics YOLO |
| [`SahYatri-BusApi/`](SahYatri-BusApi/) | REST API and storage | Node.js, Express, PostgreSQL |
| [`SahYatri-Website/`](SahYatri-Website/) | Web dashboard | Next.js, Tailwind CSS, Chart.js |
| [`SahYatri-MobileApp/`](SahYatri-MobileApp/) | Mobile app | Flutter |
| [`SahYatri-3DModel/`](SahYatri-3DModel/) | Enclosure for the hardware | STL, ready to 3D print |

## Hardware

- Raspberry Pi 4
- Pi Camera module
- 16x2 I2C LCD (PCF8574, address `0x27`)
- Power supply, cooling and the [3D printed enclosure](SahYatri-3DModel/)

## Setup

Start the services in the order below. Click a step to open it.

<details>
<summary><b>1. Bus API</b></summary>

Needs Node.js and a PostgreSQL database. Create the table and a `.env` file as described in [its README](SahYatri-BusApi/README.md).

```bash
cd SahYatri-BusApi
npm install
npm start          # port 3000
```

</details>

<details>
<summary><b>2. Detection service</b></summary>

```bash
cd SahYatri-DetectionAI
pip install -r requirement.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

It posts to a hosted Bus API by default. To use your local one, change `BUS_API_URL` in `main.py`.

</details>

<details>
<summary><b>3. Web dashboard</b></summary>

```bash
cd SahYatri-Website
npm install
echo "NEXT_PUBLIC_BUS_API_URL=http://localhost:3000/api/occupancy" > .env.local
npm run dev -- -p 3001
```

Open http://localhost:3001/bus.

</details>

<details>
<summary><b>4. Mobile app</b></summary>

The platform folders are not checked in, so generate them once.

```bash
cd SahYatri-MobileApp
flutter create .
flutter pub get
flutter run
```

The API URL is set in `lib/services/api_service.dart`.

</details>

<details>
<summary><b>5. Raspberry Pi</b></summary>

```bash
sudo apt install python3-picamera2
pip install flask requests opencv-python numpy geocoder RPLCD smbus2
python3 SahYatri-Hardware/capture.py
```

Set `API_URL` in `capture.py` to the address of the machine running the detection service. The local status page is on port 8001.

</details>

## Future work

- **GPS tracking.** We wired a GPS module on the prototype but couldn't get it working reliably. For now the Pi estimates its city from its IP address and shows it locally.
- **Live bus position** on the dashboard and app, once GPS works.
- **Capacity per bus.** It is fixed at 40 today, and readings above capacity are rejected instead of stored.
- **API authentication.** The endpoints are open right now, so don't expose your own copy publicly as is.

## Team

<table>
  <tr>
    <td align="center"><a href="https://github.com/yasharth-0910"><img src="https://github.com/yasharth-0910.png?size=100" width="80" alt=""><br><b>Yasharth Singh</b></a><br><a href="https://www.linkedin.com/in/yasharth-singh-b2493b284/">LinkedIn</a></td>
    <td align="center"><a href="https://github.com/rakshit-21"><img src="https://github.com/rakshit-21.png?size=100" width="80" alt=""><br><b>Rakshit Suneja</b></a><br><a href="https://www.linkedin.com/in/rakshit-suneja-03894b329">LinkedIn</a></td>
    <td align="center"><a href="https://github.com/Atom0204"><img src="https://github.com/Atom0204.png?size=100" width="80" alt=""><br><b>Shivam Kashyap</b></a><br><a href="https://linkedin.com/in/shivam-kashyap-1899222b9">LinkedIn</a></td>
    <td align="center"><a href="https://github.com/AmanVerma1067"><img src="https://github.com/AmanVerma1067.png?size=100" width="80" alt=""><br><b>Aman Verma</b></a><br><a href="https://in.linkedin.com/in/amanverma1067">LinkedIn</a></td>
  </tr>
</table>
