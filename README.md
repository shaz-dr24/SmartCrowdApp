# 🏙️ Smart Crowd App

An Android application that provides **real-time crowd density monitoring**, **weather-aware recommendations**, and **crowd movement predictions** for areas across Tamil Nadu — built with Kotlin, WebView, Leaflet.js, and OpenWeatherMap API.

---

## 🚀 Features

### 📍 Current Location
- Detects your exact GPS location automatically
- Displays a **real-time heatmap** (green → yellow → red) showing crowd density around your area
- Shows crowd count, next 2-hour prediction, live temperature, and comfort score
- **Crowd Movement Prediction** — animated flow arrows on the map showing which direction the crowd is moving
- Timeline prediction: now / 30 min / 1 hour / 2 hours ahead
- "Move to Safe Place" button — finds the nearest low-crowd zone and opens **Google Maps** with walking directions

### 🔍 Search a Place
- Search any area across Tamil Nadu by name (80+ locations in database)
- Live autocomplete suggestions as you type with bold-matched characters
- On selecting an area — loads a heatmap for that location with crowd density, weather, and comfort score
- Works for Chennai localities, district headquarters, and tourist spots

### 📅 Important Dates
- Lists upcoming public holidays and major festivals in Tamil Nadu
- Includes national holidays and regional festivals like Pongal, Maasi Magam, Panguni Uthiram, Kumbh Mela, and more

---

## 🧠 How the Crowd Engine Works

The app uses a **deterministic hash function** based on GPS coordinates to generate stable, realistic crowd values:

```
locHash(lat, lon) → 0..1
→ 0.00–0.35  : Green zone  (80–560 people)
→ 0.35–0.68  : Yellow zone (560–1140 people)
→ 0.68–1.00  : Red zone    (1140–2000 people)
```

- The same location always produces the same base crowd count across sessions
- A ±5 drift updates every 30 seconds to simulate real-time variation
- Heatmap uses a 9×9 grid over the current map view with organic scatter points near the user

### 🏹 Crowd Flow Prediction
The flow direction is computed using a 4-neighbour **density gradient**:

```
Flow vector = ∇(crowd density)  [high → low]
```

Animated amber arrows on the map canvas show the direction crowd is moving. The prediction card shows estimated crowd counts at 30 min / 1 hour / 2 hour intervals.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Language | Kotlin |
| UI | Jetpack Compose + WebView |
| Maps | Leaflet.js (OpenStreetMap tiles) |
| Heatmap | Leaflet.heat plugin |
| Weather | OpenWeatherMap API (free tier) |
| Geocoding | Nominatim (OpenStreetMap reverse geocode) |
| Navigation | Google Maps Intent |
| Database | Hardcoded Tamil Nadu area dataset (80+ locations) |

---

## 📂 Project Structure

```
SmartCrowdApp/
├── app/src/main/
│   ├── java/com/smartcrowd/smartcrowdapp/
│   │   ├── MainActivity.kt          # Home screen — 3 main buttons
│   │   ├── MapActivity.kt           # Current location + heatmap (WebView)
│   │   ├── SearchActivity.kt        # Search places (WebView)
│   │   └── HolidaysActivity.kt      # Important dates list
│   ├── assets/
│   │   ├── map.html                 # Leaflet map + crowd engine + flow arrows
│   │   └── search.html              # Search UI + area heatmap
│   ├── res/
│   └── AndroidManifest.xml
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Android Studio (latest stable)
- Android device or emulator (API 24+)
- Internet connection for weather API and map tiles

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/SmartCrowdApp.git
   cd SmartCrowdApp
   ```

2. **Open in Android Studio**
   - File → Open → select the `SmartCrowdApp` folder

3. **Build and Run**
   - Connect your Android device with USB debugging enabled
   - Click ▶ Run (or `Shift+F10`)

4. **Grant Permissions**
   - Allow location access when prompted — required for the Current Location feature

> No API key setup required. The OpenWeatherMap key is already embedded in the HTML files for demo use.

---

## 📡 APIs Used

| API | Purpose | Cost |
|---|---|---|
| [OpenWeatherMap](https://openweathermap.org/api) | Live temperature and weather condition | Free (1000 calls/day) |
| [Nominatim](https://nominatim.org/) | Reverse geocoding (lat/lon → place name) | Free |
| [OpenStreetMap](https://www.openstreetmap.org/) | Map tiles | Free |
| [Leaflet.js](https://leafletjs.com/) | Interactive map rendering | Free / Open Source |
| [Leaflet.heat](https://github.com/Leaflet/Leaflet.heat) | Heatmap overlay | Free / Open Source |

---

## 🗺️ Covered Areas

The search database includes **80+ locations** across Tamil Nadu:

**Chennai:** Perambur, Tondiarpet, T. Nagar, Velachery, Anna Nagar, Adyar, Tambaram, Guindy, Egmore, Kodambakkam, Kolathur, Vyasarpadi, Royapuram, Porur, Mogappair, Koyambedu, and more

**Other Districts:** Coimbatore, Madurai, Trichy, Salem, Tirunelveli, Erode, Vellore, Thanjavur, Tiruppur, Ooty, Kodaikanal, Tiruchendur, Puducherry, Hosur, Nagercoil, and more

---

## 🔮 Planned Features

- [ ] Historical crowd data viewer (month/year dropdown)
- [ ] Push notifications when current area becomes overcrowded
- [ ] PostgreSQL backend for storing user session data
- [ ] Festival-aware crowd surge prediction
- [ ] Offline mode with cached crowd patterns

---

## 📄 License

This project is built for academic and hackathon purposes.

---

## 👤 Author

**Shachindran H A**  
B.Tech Student  
GitHub: https://github.com/shaz-dr24
Linked In: https://www.linkedin.com/in/shachindran-h-a-55527a293/

---

> Built with ❤️ for smarter, safer crowd navigation across Tamil Nadu.
