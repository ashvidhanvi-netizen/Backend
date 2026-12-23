import React from "react";

const STORY_CARDS = [
  {
    city: "Nairobi",
    title: "Nairobi, Kenya",
    img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
    alt: "Nairobi Savanna Sun",
    statusClass: "status-green",
    statusLabel: "🟢 COORDINATION HUB",
    condition: "☀ Sunny & Warm • 24°C",
    desc: "High-altitude sunshine across the Rift Valley. Central logistics hub for East African humanitarian distribution.",
    humidity: "54%",
    wind: "12 km/h",
  },
  {
    city: "Port-au-Prince",
    title: "Port-au-Prince, Haiti",
    img: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=800&auto=format&fit=crop",
    alt: "Port-au-Prince Storm",
    statusClass: "status-red",
    statusLabel: "🔴 CRITICAL ATTENTION",
    condition: "🌧 Tropical Rain • 29°C",
    desc: "Caribbean storm showers and saturated soils require ongoing drainage oversight and flood mitigation.",
    humidity: "84%",
    wind: "22 km/h",
  },
  {
    city: "Kyiv",
    title: "Kyiv, Ukraine",
    img: "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=800&auto=format&fit=crop",
    alt: "Kyiv Winter Fog",
    statusClass: "status-amber",
    statusLabel: "🟠 HEATING PRIORITY",
    condition: "❄ Chilly Mist • 11°C",
    desc: "Autumn-winter transition across the Dnieper basin. Energy infrastructure and thermal shelter priority.",
    humidity: "78%",
    wind: "16 km/h",
  },
  {
    city: "Chennai",
    title: "Chennai, India",
    img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop",
    alt: "Chennai Coast",
    statusClass: "status-green",
    statusLabel: "🟢 MONITORING",
    condition: "☀ Coastal Sun • 31°C",
    desc: "Warm maritime breezes sweep the Bay of Bengal coastline. Early warning cyclone preparedness active.",
    humidity: "72%",
    wind: "18 km/h",
  },
];

function LiveConditions({ onSelectCity }) {
  return (
    <section id="liveConditionsSection" className="section-wrapper">
      <div className="content-container">
        <div className="section-kicker">
          <span>● ENVIRONMENTAL REALITY ON THE GROUND</span>
        </div>
        <h2 className="section-heading">What&apos;s Happening Now</h2>
        <p className="section-desc">
          Live environmental data from our global weather network. Distinct
          atmospheric visuals calibrated to actual weather conditions affecting
          communities worldwide. Click any card to explore.
        </p>

        <div className="weather-stories-grid">
          {STORY_CARDS.map((card) => (
            <div
              key={card.city}
              className="weather-story-card"
              onClick={() => onSelectCity(card.city, true)}
            >
              <img
                src={card.img}
                alt={card.alt}
                className="story-img"
                loading="lazy"
              />
              <div className="story-gradient-overlay"></div>
              <div className="story-content-body">
                <div className={`story-status-pill ${card.statusClass}`}>
                  {card.statusLabel}
                </div>
                <div className="story-city-name">{card.title}</div>
                <div className="story-condition-str">{card.condition}</div>
                <p className="story-desc-text">{card.desc}</p>
                <div className="story-metrics-mini">
                  <span>Humidity: {card.humidity}</span> &bull;{" "}
                  <span>Wind: {card.wind}</span>
                </div>
                <span className="story-link-cta">
                  Inspect Ground Conditions →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LiveConditions;
