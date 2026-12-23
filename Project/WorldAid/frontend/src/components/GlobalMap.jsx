import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";

const TILE_PROVIDERS = {
  satellite: {
    name: "Satellite Earth",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    options: {
      maxZoom: 18,
      attribution: "ESRI World Imagery &copy; Earthstar Geographics",
    },
    cssFilter: "saturate(130%) contrast(110%) brightness(100%)",
    fallbackUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
  voyager: {
    name: "Vibrant Atlas",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}",
    options: {
      maxZoom: 16,
      maxNativeZoom: 12,
      attribution: "National Geographic &copy; Esri — DeLorme, NAVTEQ, USGS",
    },
    cssFilter: "saturate(140%) contrast(106%) brightness(102%)",
    fallbackUrl: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
  night: {
    name: "Earth at Night",
    baseMapUrl:
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    baseMapOptions: {
      maxZoom: 18,
      attribution: "Base: ESRI Satellite | Lights: NASA Earth Observatory",
    },
    baseCssFilter:
      "brightness(34%) contrast(150%) hue-rotate(205deg) saturate(180%)",
    lightsUrl:
      "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_CityLights_2012/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpg",
    lightsFallbackUrl:
      "https://map1.vis.earthdata.nasa.gov/wmts-webmerc/VIIRS_CityLights_2012/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpg",
  },
};

function createTriageIcon(tier, isNight = false) {
  let colorPrimary = "#10B981";
  let colorGlow = "rgba(16, 185, 129, 0.9)";
  let colorRing = "#34D399";

  if (tier === "red") {
    colorPrimary = "#EF4444";
    colorGlow = "rgba(239, 68, 68, 0.95)";
    colorRing = "#F87171";
  } else if (tier === "amber") {
    colorPrimary = "#F59E0B";
    colorGlow = "rgba(245, 158, 11, 0.95)";
    colorRing = "#FBBF24";
  }

  if (isNight) {
    colorGlow =
      "0 0 16px rgba(245, 158, 11, 0.95), 0 0 24px rgba(251, 191, 36, 0.6)";
  }

  return L.divIcon({
    className: "humanitarian-triage-marker",
    html: `
      <div style="position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;">
        <div style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background: ${colorRing}; opacity: 0.65; animation: pulseBeacon 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
        <div style="position: absolute; width: 16px; height: 16px; border-radius: 50%; background: ${colorPrimary}; border: 2.5px solid #FFFFFF; box-shadow: ${colorGlow};"></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18],
  });
}

function GlobalMap({ hubs, selectedLocation, onSelectCity }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const nightLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const [activeTheme, setActiveTheme] = useState("satellite");

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [15, 25],
      zoom: 2.3,
      minZoom: 2,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: false,
    });

    L.control.zoom({ position: "topright" }).addTo(map);
    const markersLayer = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    markersLayerRef.current = markersLayer;

    map.on("popupopen", () => {
      const btns = document.querySelectorAll(".map-popup-sync-btn");
      btns.forEach((btn) => {
        btn.onclick = () => {
          const cityName = btn.getAttribute("data-city");
          if (cityName && onSelectCity) onSelectCity(cityName);
          map.closePopup();
        };
      });
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      tileLayerRef.current = null;
      nightLayerRef.current = null;
    };
  }, []);

  // Apply tile theme whenever activeTheme changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const provider = TILE_PROVIDERS[activeTheme];
    if (!provider) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    if (activeTheme === "night") {
      tileLayerRef.current = L.tileLayer(
        provider.baseMapUrl,
        provider.baseMapOptions
      ).addTo(map);

      const tilePane = map.getPane("tilePane");
      if (tilePane) {
        tilePane.style.filter = provider.baseCssFilter || "none";
        tilePane.style.webkitFilter = provider.baseCssFilter || "none";
        tilePane.style.transition = "filter 0.4s ease";
      }

      if (!map.getPane("nightLightsPane")) {
        const p = map.createPane("nightLightsPane");
        p.style.zIndex = 220;
        p.style.mixBlendMode = "screen";
        p.style.pointerEvents = "none";
      }

      if (!nightLayerRef.current) {
        const nightLayer = L.tileLayer(provider.lightsUrl, {
          pane: "nightLightsPane",
          maxZoom: 16,
          maxNativeZoom: 8,
          attribution: "NASA Earth Observatory / NOAA NGDC",
        });

        nightLayer.on("tileerror", (error) => {
          if (error.tile && !error.tile.getAttribute("data-fallback-tried")) {
            error.tile.setAttribute("data-fallback-tried", "true");
            const z = Math.min(error.coords.z, 8);
            error.tile.src = provider.lightsFallbackUrl
              .replace("{z}", z)
              .replace("{x}", error.coords.x)
              .replace("{y}", error.coords.y);
          }
        });

        nightLayer.addTo(map);
        nightLayerRef.current = nightLayer;
      }
    } else {
      if (nightLayerRef.current) {
        map.removeLayer(nightLayerRef.current);
        nightLayerRef.current = null;
      }

      const layer = L.tileLayer(provider.url, provider.options);
      if (provider.fallbackUrl) {
        layer.on("tileerror", (error) => {
          if (error.tile && !error.tile.getAttribute("data-fallback-tried")) {
            error.tile.setAttribute("data-fallback-tried", "true");
            const maxZ = provider.options.maxNativeZoom || 18;
            const z = Math.min(error.coords.z, maxZ);
            error.tile.src = provider.fallbackUrl
              .replace("{z}", z)
              .replace("{x}", error.coords.x)
              .replace("{y}", error.coords.y);
          }
        });
      }

      layer.addTo(map);
      tileLayerRef.current = layer;

      const tilePane = map.getPane("tilePane");
      if (tilePane) {
        tilePane.style.filter = provider.cssFilter || "none";
        tilePane.style.webkitFilter = provider.cssFilter || "none";
        tilePane.style.transition = "filter 0.4s ease";
      }
    }
  }, [activeTheme]);

  // Render triage beacons whenever hubs or night theme change
  useEffect(() => {
    const markersLayer = markersLayerRef.current;
    if (!markersLayer || !Array.isArray(hubs)) return;

    markersLayer.clearLayers();
    const isNight = activeTheme === "night";

    hubs.forEach((loc) => {
      const marker = L.marker([loc.lat, loc.lon], {
        icon: createTriageIcon(loc.tier, isNight),
      });

      let statusBadge = '<span class="status-green">🟢 COORDINATION HUB</span>';
      if (loc.tier === "red") {
        statusBadge = '<span class="status-red">🔴 CRITICAL PRIORITY</span>';
      } else if (loc.tier === "amber") {
        statusBadge = '<span class="status-amber">🟠 SPECIAL ATTENTION</span>';
      }

      const popupContent = `
        <div class="map-custom-popup-content">
          <div style="margin-bottom: 6px;">${statusBadge}</div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
            <span class="map-popup-title">${loc.name}</span>
            <span style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--color-sky-blue); font-weight: bold;">${loc.temp}</span>
          </div>
          <div style="font-size: 0.82rem; color: #CBD5E1; margin-bottom: 4px;">${loc.country} • Pop: ${loc.pop}</div>
          <div style="font-size: 0.78rem; color: #94A3B8; margin-bottom: 10px; line-height: 1.35;">${loc.desc}</div>
          <button class="map-popup-sync-btn" data-city="${loc.name}">Coordinate Response →</button>
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.addTo(markersLayer);
    });
  }, [hubs, activeTheme]);

  // Fly smoothly to newly selected city coordinates
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (
      map &&
      selectedLocation &&
      typeof selectedLocation.latitude === "number" &&
      typeof selectedLocation.longitude === "number"
    ) {
      map.flyTo([selectedLocation.latitude, selectedLocation.longitude], 5, {
        duration: 1.8,
        easeLinearity: 0.25,
      });
    }
  }, [selectedLocation]);

  return (
    <section id="globalDataMapSection" className="map-section-wrapper">
      <div className="content-container">
        <div className="map-section-header">
          <div>
            <div className="section-kicker">
              <span>● CENTRAL GEOSPATIAL INTELLIGENCE LAYER</span>
            </div>
            <h2 className="section-heading">The World, Connected.</h2>
            <p className="section-desc">
              Explore global conditions, humanitarian hubs, and emergency tiers
              across our interactive planet. Click any pulsing aid beacon to
              inspect ground reality and synchronize all five live data streams.
            </p>
          </div>

          <div className="map-theme-controls">
            <button
              className={`map-theme-pill ${
                activeTheme === "satellite" ? "active" : ""
              }`}
              type="button"
              title="Photorealistic Orbital Daytime Earth"
              onClick={() => setActiveTheme("satellite")}
            >
              <span>🛰️ Satellite Earth</span>
            </button>
            <button
              className={`map-theme-pill ${
                activeTheme === "voyager" ? "active" : ""
              }`}
              type="button"
              title="National Geographic Physical & Political Atlas"
              onClick={() => setActiveTheme("voyager")}
            >
              <span>🗺️ Vibrant Atlas</span>
            </button>
            <button
              className={`map-theme-pill ${
                activeTheme === "night" ? "active" : ""
              }`}
              type="button"
              title="NASA Earth at Night with Visible Continents & Glittering City Lights"
              onClick={() => setActiveTheme("night")}
            >
              <span>🌃 Earth at Night</span>
            </button>
          </div>
        </div>

        <div className="map-viewport-card glass-panel">
          <div
            ref={mapContainerRef}
            id="worldAidLeafletMap"
            className="leaflet-map-canvas"
          ></div>

          <div className="map-legend-overlay">
            <div className="legend-item">
              <span className="legend-dot red-pulse"></span>
              <span>🔴 Critical Priority</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot amber-pulse"></span>
              <span>🟠 Special Attention</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot green-pulse"></span>
              <span>🟢 Coordination Hub</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlobalMap;
