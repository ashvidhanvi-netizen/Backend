import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SearchTerminal from "./components/SearchTerminal";
import StreamCards from "./components/StreamCards";
import GlobalMap from "./components/GlobalMap";
import LiveConditions from "./components/LiveConditions";
import GlobalSnapshot from "./components/GlobalSnapshot";
import CountryDossier from "./components/CountryDossier";
import NewsSection from "./components/NewsSection";
import GlobalClocks from "./components/GlobalClocks";
import ResourcesSection from "./components/ResourcesSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import TelemetryDrawer from "./components/TelemetryDrawer";

const API_BASE_URL = "http://localhost:5002";

const DEFAULT_HUBS = [
  { name: "Nairobi", country: "Kenya", lat: -1.2921, lon: 36.8219, tier: "green", desc: "East African Logistics Gateway & UNON Hub", temp: "24°C", pop: "54M" },
  { name: "Geneva", country: "Switzerland", lat: 46.2044, lon: 6.1432, tier: "green", desc: "International Humanitarian Secretariat & ICRC HQ", temp: "16°C", pop: "8.8M" },
  { name: "New York", country: "United States", lat: 40.7128, lon: -74.006, tier: "green", desc: "United Nations World Headquarters & OCHA Directorate", temp: "22°C", pop: "335M" },
  { name: "New Delhi", country: "India", lat: 28.6139, lon: 77.209, tier: "green", desc: "South Asian Disaster Management & Logistics Hub", temp: "32°C", pop: "1.4B" },
  { name: "Tokyo", country: "Japan", lat: 35.6895, lon: 139.6917, tier: "green", desc: "Asia-Pacific Early Warning & Disaster Resilience Center", temp: "22°C", pop: "125M" },
  { name: "London", country: "United Kingdom", lat: 51.5074, lon: -0.1278, tier: "green", desc: "DEC & International Relief Procurement Meridian", temp: "15°C", pop: "67M" },
  { name: "Port-au-Prince", country: "Haiti", lat: 18.5944, lon: -72.3074, tier: "red", desc: "Critical Urban Healthcare & Hurricane Flood Risk", temp: "29°C", pop: "11.6M" },
  { name: "Goma", country: "DR Congo", lat: -1.6792, lon: 29.2228, tier: "red", desc: "Emergency Displacement & Nutrition Corridor", temp: "21°C", pop: "100M" },
  { name: "Damascus", country: "Syria", lat: 33.5138, lon: 36.2765, tier: "red", desc: "Complex Emergency Water Infrastructure Oversight", temp: "28°C", pop: "22M" },
  { name: "Sana'a", country: "Yemen", lat: 15.3694, lon: 44.191, tier: "red", desc: "Urgent Malnutrition & Food Security Pipeline", temp: "26°C", pop: "33M" },
  { name: "Kyiv", country: "Ukraine", lat: 50.4501, lon: 30.5234, tier: "amber", desc: "Civilian Winterization & Heating Infrastructure Care", temp: "11°C", pop: "38M" },
  { name: "Dhaka", country: "Bangladesh", lat: 23.8103, lon: 90.4125, tier: "amber", desc: "Delta Flood Mitigation & Refugee WASH Network", temp: "30°C", pop: "170M" },
  { name: "Manila", country: "Philippines", lat: 14.5995, lon: 120.9842, tier: "amber", desc: "Typhoon Preparedness & Coastal Evacuation Network", temp: "29°C", pop: "115M" },
  { name: "Lima", country: "Peru", lat: -12.0464, lon: -77.0428, tier: "amber", desc: "Andean Mountain Water Logistics & Seismic Readiness", temp: "19°C", pop: "34M" },
  { name: "Istanbul", country: "Turkey", lat: 41.0082, lon: 28.9784, tier: "amber", desc: "Eurasian Cross-Continental Disaster Supply Depot", temp: "21°C", pop: "85M" },
];

function App() {
  const [searchQuery, setSearchQuery] = useState("Nairobi");
  const [activeCity, setActiveCity] = useState("Nairobi");
  const [intelligence, setIntelligence] = useState(null);
  const [hubs, setHubs] = useState(DEFAULT_HUBS);
  const [isLoading, setIsLoading] = useState(false);
  const [telemetryOpen, setTelemetryOpen] = useState(false);

  // Query all 5 streams through the Express backend
  async function executeSearch(cityQuery = "Nairobi", shouldScroll = false) {
    const trimmed = String(cityQuery || "").trim();
    if (!trimmed) return;

    setSearchQuery(trimmed);
    setActiveCity(trimmed);
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/intelligence?city=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();

      if (data && data.success) {
        setIntelligence(data);

        // Preserve evaluation console logs
        console.log("WORLD AID — API 1 WEATHER:", data.weather);
        console.log("WORLD AID — API 2 COUNTRY:", data.country);
        console.log("WORLD AID — API 3 NEWS:", data.news);
        console.log("WORLD AID — API 4 LOCATION:", data.location);
        console.log("WORLD AID — API 5 TIMEZONE:", data.timezone);
        console.log("WorldAid: All five APIs initialized successfully.");
      }

      if (shouldScroll) {
        const streamSection = document.getElementById("liveStreamsContainer");
        if (streamSection) {
          streamSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } catch (error) {
      console.warn("WorldAid backend request notice:", error);
    } finally {
      setIsLoading(false);
    }
  }

  // Startup: fetch map hubs + initial Nairobi intelligence
  useEffect(() => {
    async function loadHubs() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/hubs`);
        const data = await res.json();
        if (data.success && Array.isArray(data.hubs)) {
          setHubs(data.hubs);
        }
      } catch {
        // Keep default hubs if backend starts after frontend
      }
    }

    loadHubs();
    executeSearch("Nairobi", false);
  }, []);

  const loc = intelligence?.location;
  const latDir = loc && loc.latitude >= 0 ? "N" : "S";
  const lonDir = loc && loc.longitude >= 0 ? "E" : "W";
  const coordsLabel = loc
    ? `LAT ${Math.abs(loc.latitude).toFixed(4)}° ${latDir} • LON ${Math.abs(
        loc.longitude
      ).toFixed(4)}° ${lonDir}`
    : "LAT 1.2921° S • LON 36.8219° E";

  return (
    <>
      <Navbar onOpenTelemetry={() => setTelemetryOpen(true)} />

      <main id="mainContent">
        <HeroSection
          liveZone={loc?.city || "Nairobi"}
          liveTemp={
            intelligence?.weather ? `${intelligence.weather.temperature}°C` : "24°C"
          }
        />

        <SearchTerminal
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          activeCity={activeCity}
          coordsLabel={coordsLabel}
          isLoading={isLoading}
          onSubmitSearch={executeSearch}
        />

        <StreamCards intelligence={intelligence} />

        <GlobalMap
          hubs={hubs}
          selectedLocation={loc}
          onSelectCity={(city) => executeSearch(city, true)}
        />

        <LiveConditions onSelectCity={executeSearch} />

        <GlobalSnapshot />

        <CountryDossier country={intelligence?.country} />

        <NewsSection news={intelligence?.news} />

        <GlobalClocks onSelectCity={executeSearch} />

        <ResourcesSection />

        <AboutSection />
      </main>

      <Footer onOpenTelemetry={() => setTelemetryOpen(true)} />

      <TelemetryDrawer
        isOpen={telemetryOpen}
        onClose={() => setTelemetryOpen(false)}
        intelligence={intelligence}
      />
    </>
  );
}

export default App;
