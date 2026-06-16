# GeoTrack - IP Address Tracker

A modern and responsive IP Address Tracker application that allows users to search for IP addresses or domain names and instantly view geolocation information on an interactive map.

Built with React, Vite, Tailwind CSS, LeafletJS, and the IPify Geolocation API, GeoTrack provides accurate location data with a clean and intuitive user experience.

---

## Features

### IP & Domain Search

Search using:

- IPv4 Addresses
- IPv6 Addresses
- Domain Names

Examples:

- 8.8.8.8
- 1.1.1.1
- google.com
- github.com

---

### Geolocation Information

View detailed information including:

- IP Address
- ISP Provider
- City
- Region
- Country
- Postal Code
- Timezone
- Latitude
- Longitude

---

### Interactive Map

Powered by LeafletJS.

Features:

- Dynamic marker positioning
- Automatic map centering
- Zoom controls
- Interactive popups
- Smooth map transitions

---

### Automatic Location Detection

On initial page load:

- Detects the user's public IP address
- Retrieves geolocation information
- Displays the location on the map automatically

---

### Favorites

Save frequently used:

- IP Addresses
- Domain Names

Features:

- Quick access
- Remove favorites
- Persistent local storage support

---

### Search History

Maintain recently searched:

- IP Addresses
- Domains

Users can:

- Revisit searches
- Clear history
- Access previous results instantly

---

### Dark Mode Support

Optional theme switching:

- Light Mode
- Dark Mode

User preference is saved automatically.

---

### Modern User Experience

- Smooth animations
- Responsive layouts
- Hover effects
- Loading states
- Error handling
- Accessible design

---

## Tech Stack

### Frontend

- React 19
- Vite
- Tailwind CSS
- JavaScript (ES6+)

### APIs

- IPify Geolocation API

### Mapping

- LeafletJS
- React Leaflet

### Libraries

- Framer Motion
- React Icons

---

## Project Structure

```text
src/
├── assets/
├── api/
│   └── ipifyApi.js
├── components/
│   ├── SearchBar.jsx
│   ├── LocationCard.jsx
│   ├── MapView.jsx
│   ├── Favorites.jsx
│   ├── SearchHistory.jsx
│   ├── ThemeToggle.jsx
│   ├── LoadingSkeleton.jsx
│   └── ErrorState.jsx
├── hooks/
│   ├── useGeolocation.js
│   ├── useFavorites.js
│   ├── useSearchHistory.js
│   └── useLocalStorage.js
├── context/
│   └── AppContext.jsx
├── pages/
│   └── Home.jsx
├── App.jsx
├── main.jsx
└── index.css
```

---

## Getting Started

### Clone Repository

```bash
git clone https://github.com/johndilipkumar/GeoTrack.git
```

### Navigate to Project

```bash
cd GeoTrack
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Environment Variables

Create a `.env` file:

```env
VITE_IPIFY_API_KEY=YOUR_API_KEY
```

Get your API key from IPify.

---

## API Integration

This project uses the IPify Geolocation API to retrieve:

- IP Address Details
- ISP Information
- Geographical Coordinates
- Timezone Data
- Regional Information

---

## Responsive Design

Optimized for:

- Mobile Devices
- Tablets
- Laptops
- Desktop Computers
- Ultra-Wide Displays

Built with a mobile-first approach.

---

## Accessibility

Includes:

- Semantic HTML
- Keyboard Navigation
- ARIA Labels
- Focus States
- Screen Reader Support

---

## Performance Optimizations

- Lazy-loaded Map Components
- Debounced Search Requests
- Local Storage Caching
- Optimized React Rendering
- Reusable Components

---


## Author

JohnDilip

GitHub: https://github.com/johndilipkumar

---
