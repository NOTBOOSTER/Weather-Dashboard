# WeatherDash

A real-time weather dashboard built with React and TypeScript, featuring air quality data, hourly forecasts, and historical weather trends.

![WeatherDash Screenshot](./public/image.png)

## Features

- **Current Weather** — temperature, humidity, wind, UV index, sunrise/sunset, precipitation
- **Air Quality** — European AQI, PM10, PM2.5, CO₂, CO, NO₂, SO₂ with color-coded badges
- **Hourly Charts** — temperature (°C/°F), humidity, precipitation, visibility, wind speed, particulate matter
- **Historical Trends** — up to 2 years of temperature, sunrise/sunset, precipitation, wind, and AQ data
- **Date Picker** — select any date for current-day view, or pick a range for historical analysis
- **Geolocation** — auto-detects your location, falls back to Delhi if denied
- **Dark Theme** — clean, responsive dark UI with `Geist`, `Bebas Neue`, and `DM Mono` fonts
- **Responsive** — works on mobile with horizontal chart scrolling

## Tech Stack

| Layer | Tech |
|----|----|
| Framework | React 19 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| HTTP | Axios |
| Validation | Zod |
| Charts | Recharts |
| Routing | React Router v7 |
| Date Picking | react-datepicker |
| Date Utils | Day.js |
| Icons | Lucide React |
| APIs | Open-Meteo (forecast + archive + air quality), Nominatim |

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

