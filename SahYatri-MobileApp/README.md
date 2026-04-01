# SahYatri Mobile App (Flutter)

Commuter-facing mobile app for viewing live bus occupancy from the SahYatri pipeline.

## Features

- Live occupancy feed from Bus API
- Auto-refresh every 5 seconds
- Pull-to-refresh support
- Light/Dark theme toggle
- Occupancy progress indicator per bus card
- Formatted last-updated timestamps
- Show more / show less list behavior

## Tech Stack

- Flutter (Dart)
- HTTP API integration (`http`)
- Date formatting (`intl`)
- Shared preferences (`shared_preferences`)

## Screenshots

<p align="center">
  <img src="demo/screenshot1.jpeg" width="250" alt="App screenshot 1" />
  <img src="demo/screenshot2.jpeg" width="250" alt="App screenshot 2" />
  <img src="demo/screenshot3.jpeg" width="250" alt="App screenshot 3" />
</p>

## Prerequisites

- Flutter SDK (3.x)
- Android Studio or VS Code with Flutter extension
- Emulator or Android device

## Setup

```bash
flutter pub get
flutter run
```

## API Configuration

Current API endpoint is defined in `lib/services/api_service.dart`:

```dart
static const String apiUrl = "https://bus-api-ihcu.onrender.com/api/occupancy";
```

If you are running backend locally, replace it with:

```dart
static const String apiUrl = "http://<your-local-ip>:3000/api/occupancy";
```

## Folder Structure

```text
lib/
├── main.dart
├── models/
│   └── bus_occupancy.dart
├── screens/
│   └── occupancy_screen.dart
├── services/
│   └── api_service.dart
└── widgets/
    └── occupancy_card.dart
```

## Role in SahYatri System

This app is the passenger-facing surface for quick occupancy awareness before boarding.
