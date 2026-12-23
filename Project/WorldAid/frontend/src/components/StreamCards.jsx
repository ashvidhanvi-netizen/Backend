import React from "react";

function StreamCards({ intelligence }) {
  const weather = intelligence?.weather;
  const country = intelligence?.country;
  const location = intelligence?.location;
  const timezone = intelligence?.timezone;
  const news = intelligence?.news;
  const capacity = intelligence?.capacity || {
    food: 82,
    medical: 74,
    wash: 68,
    airBridge: 90,
  };

  const latDir = location && location.latitude >= 0 ? "N" : "S";
  const lonDir = location && location.longitude >= 0 ? "E" : "W";
  const formattedCoords = location
    ? `${Math.abs(location.latitude).toFixed(4)}° ${latDir}, ${Math.abs(
        location.longitude
      ).toFixed(4)}° ${lonDir}`
    : "1.2921° N, 36.8219° E";

  // Humanitarian access tier styling
  let accessTierText = "OPEN HUMANITARIAN CORRIDOR";
  let accessTierClass = "readiness-val status-tag-green";
  if (
    country &&
    (country.name === "Haiti" ||
      country.name === "Syria" ||
      country.name === "Yemen")
  ) {
    accessTierText = "HIGH PRIORITY DISASTER CORRIDOR";
    accessTierClass = "readiness-val status-tag-red";
  } else if (
    country &&
    (country.name === "Ukraine" || country.name === "Bangladesh")
  ) {
    accessTierText = "SPECIAL MONITORING ACCESS";
    accessTierClass = "readiness-val status-tag-amber";
  }

  return (
    <section className="live-streams-section" id="liveStreamsContainer">
      <div className="content-container">
        <div className="streams-dashboard-grid">
          {/* Card 1: API 1 — Weather & Environmental Stress */}
          <div
            className="stream-card weather-card glass-panel"
            id="weatherCardContainer"
          >
            <div
              className={`card-atmospheric-backdrop ${
                weather?.atmosphereClass || "atmosphere-sunny"
              }`}
              id="weatherBackdrop"
            ></div>

            <div className="stream-card-header">
              <div className="stream-tag coral-tag">
                <span className="tag-pulse"></span>
                <span>API 1 • ENVIRONMENTAL STRESS &amp; CLIMATE</span>
              </div>
              <div
                className={`stream-status-badge ${
                  weather?.alertClass || "green-dot"
                }`}
                id="weatherAlertBadge"
              >
                <span className="badge-dot green-dot"></span>
                <span id="weatherAlertText">
                  {weather?.alertLevel || "STABLE CONDITIONS"}
                </span>
              </div>
            </div>

            <div className="weather-hero-row">
              <div className="weather-temp-block">
                <div className="weather-temp-number" id="weatherTempVal">
                  {weather ? `${weather.temperature}°` : "24°"}
                </div>
                <div className="weather-city-country" id="weatherCityCountry">
                  {location
                    ? `${location.city}, ${location.country}`
                    : "Nairobi, Kenya"}
                </div>
                <div className="weather-condition-pill" id="weatherConditionPill">
                  <span id="weatherConditionIcon">{weather?.icon || "☀"}</span>
                  <span id="weatherConditionText">
                    {weather?.condition || "Clear Sky"}
                  </span>
                </div>
              </div>
              <div className="weather-visual-container">
                <div className="weather-dynamic-icon" id="weatherVisualIcon">
                  {weather?.icon || "🌤"}
                </div>
                <div className="weather-feels-like" id="weatherFeelsLike">
                  Feels like {weather ? `${weather.feelsLike}°C` : "25°C"}
                </div>
              </div>
            </div>

            <div className="weather-metrics-deck">
              <div className="metric-cell">
                <span className="metric-lbl">HUMIDITY</span>
                <span className="metric-val" id="weatherHumidityVal">
                  {weather ? `${weather.humidity}%` : "54%"}
                </span>
                <span className="metric-sub">Moisture Index</span>
              </div>
              <div className="metric-cell">
                <span className="metric-lbl">WIND SPEED</span>
                <span className="metric-val" id="weatherWindVal">
                  {weather ? `${weather.windSpeed} km/h` : "12 km/h"}
                </span>
                <span className="metric-sub">Surface Airflow</span>
              </div>
              <div className="metric-cell">
                <span className="metric-lbl">PRECIPITATION</span>
                <span className="metric-val" id="weatherPrecipVal">
                  {weather ? `${weather.precipitation} mm` : "0.0 mm"}
                </span>
                <span className="metric-sub">Rainfall Risk</span>
              </div>
              <div className="metric-cell">
                <span className="metric-lbl">SUN CYCLE</span>
                <span className="metric-val" id="weatherSunCycle">
                  {weather
                    ? `${weather.sunrise} / ${weather.sunset}`
                    : "06:21 / 18:32"}
                </span>
                <span className="metric-sub">Dawn / Dusk</span>
              </div>
            </div>

            <div className="weather-advisory-box" id="weatherAdvisoryBox">
              <span className="advisory-icon">🛡️</span>
              <span className="advisory-text" id="weatherAdvisoryText">
                {weather?.advisory ||
                  "Moderate diurnal temperature profile. Roadways and outdoor logistics operational without atmospheric delays."}
              </span>
            </div>
          </div>

          {/* Card 2: API 2 — Country Sovereign Profile */}
          <div
            className="stream-card country-card glass-panel"
            id="countryCardContainer"
          >
            <div className="stream-card-header">
              <div className="stream-tag royal-tag">
                <span className="tag-pulse"></span>
                <span>API 2 • COUNTRY CONTEXT &amp; SOVEREIGN PROFILE</span>
              </div>
              <span className="card-iso-tag" id="countryIsoTag">
                ISO:{" "}
                {country
                  ? country.name.slice(0, 3).toUpperCase()
                  : "KEN"}
              </span>
            </div>

            <div className="country-profile-header">
              <img
                id="countryFlagImg"
                className="country-flag-display"
                src={country?.flagUrl || "https://flagcdn.com/ke.svg"}
                alt="Official National Flag"
                loading="lazy"
              />
              <div className="country-titles-block">
                <h3 id="countryNameDisplay">{country?.name || "Kenya"}</h3>
                <span id="countryOfficialName">
                  {country?.officialName || "Republic of Kenya"}
                </span>
              </div>
            </div>

            <div className="country-facts-grid">
              <div className="country-fact-cell">
                <span className="lbl">CAPITAL CITY</span>
                <span className="val" id="countryCapitalVal">
                  {country?.capital || "Nairobi"}
                </span>
              </div>
              <div className="country-fact-cell">
                <span className="lbl">POPULATION REACH</span>
                <span className="val" id="countryPopulationVal">
                  {country?.population || "54,000,000"}
                </span>
              </div>
              <div className="country-fact-cell">
                <span className="lbl">GEOGRAPHIC REGION</span>
                <span className="val" id="countryRegionVal">
                  {country
                    ? `${country.region} (${country.subregion})`
                    : "Eastern Africa"}
                </span>
              </div>
              <div className="country-fact-cell">
                <span className="lbl">OFFICIAL LANGUAGES</span>
                <span className="val" id="countryLanguagesVal">
                  {country?.languages || "Swahili, English"}
                </span>
              </div>
              <div className="country-fact-cell">
                <span className="lbl">NATIONAL CURRENCY</span>
                <span className="val" id="countryCurrencyVal">
                  {country
                    ? `${country.currencyCode} (${country.currencySymbol})`
                    : "KES (KSh)"}
                </span>
              </div>
              <div className="country-fact-cell">
                <span className="lbl">NEIGHBORING BORDERS</span>
                <span className="val" id="countryBordersVal">
                  {country?.borders || "ETH, SOM, SSD, TZA, UGA"}
                </span>
              </div>
            </div>

            <div className="country-readiness-banner">
              <span className="readiness-lbl">HUMANITARIAN ACCESS TIER:</span>
              <span className={accessTierClass} id="countryAccessTier">
                {accessTierText}
              </span>
            </div>
          </div>

          {/* Card 3: API 4 & 5 — Location Geocoding & Operational Chronometer */}
          <div className="stream-card location-time-card glass-panel">
            <div className="stream-card-header">
              <div className="stream-tag sky-tag">
                <span className="tag-pulse"></span>
                <span>API 4 &amp; 5 • LOCATION &amp; CHRONOMETER</span>
              </div>
              <span className="live-clock-badge">DYNAMIC CLOCK</span>
            </div>

            <div className="location-summary-block">
              <div className="clock-label-sub">LOCAL OPERATIONAL TIME</div>
              <div className="live-digital-clock" id="liveDigitalClock">
                {timezone?.localTime || "14:32:10"}
              </div>
              <div className="live-date-str" id="liveDateStr">
                {timezone?.localDate || "Monday, September 14, 2026"}
              </div>
            </div>

            <div className="location-coords-box">
              <div className="coord-item">
                <span className="k">COORDINATES</span>
                <span className="v" id="locationCoordsStr">
                  {formattedCoords}
                </span>
              </div>
              <div className="coord-item">
                <span className="k">TIMEZONE IDENTIFIER</span>
                <span className="v" id="locationTimezoneStr">
                  {location
                    ? `${location.timezone} (${timezone?.utcOffset || "UTC"})`
                    : "Africa/Nairobi (UTC +3)"}
                </span>
              </div>
              <div className="coord-item">
                <span className="k">REGIONAL ELEVATION</span>
                <span className="v" id="locationElevationStr">
                  {location ? `${location.elevation} m above sea` : "1,795 m above sea"}
                </span>
              </div>
              <div className="coord-item">
                <span className="k">OPERATIONAL SHIFT</span>
                <span className="v" id="operationalShiftStr">
                  {timezone?.operationalShift || "DAYLIGHT OPERATIONS (ACTIVE)"}
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Aid Resources & Supply Chain Capacity */}
          <div className="stream-card aid-capacity-card glass-panel">
            <div className="stream-card-header">
              <div className="stream-tag orange-tag">
                <span className="tag-pulse"></span>
                <span>FIELD CAPACITY • LOGISTICS MATRIX</span>
              </div>
              <span className="status-tag-amber" id="supplyStatusTag">
                VERIFIED
              </span>
            </div>

            <div className="capacity-meters-stack">
              <div className="capacity-meter-item">
                <div className="meter-header">
                  <span className="meter-lbl">FOOD &amp; NUTRITION RESERVES</span>
                  <span className="meter-pct" id="meterFoodVal">
                    {capacity.food}%
                  </span>
                </div>
                <div className="meter-bar-track">
                  <div
                    className="meter-bar-fill fill-green"
                    style={{ width: `${capacity.food}%` }}
                  ></div>
                </div>
              </div>

              <div className="capacity-meter-item">
                <div className="meter-header">
                  <span className="meter-lbl">EMERGENCY MEDICAL SUPPLIES</span>
                  <span className="meter-pct" id="meterMedVal">
                    {capacity.medical}%
                  </span>
                </div>
                <div className="meter-bar-track">
                  <div
                    className="meter-bar-fill fill-blue"
                    style={{ width: `${capacity.medical}%` }}
                  ></div>
                </div>
              </div>

              <div className="capacity-meter-item">
                <div className="meter-header">
                  <span className="meter-lbl">
                    CLEAN WATER (WASH) ACCESSIBILITY
                  </span>
                  <span className="meter-pct" id="meterWashVal">
                    {capacity.wash}%
                  </span>
                </div>
                <div className="meter-bar-track">
                  <div
                    className="meter-bar-fill fill-amber"
                    style={{ width: `${capacity.wash}%` }}
                  ></div>
                </div>
              </div>

              <div className="capacity-meter-item">
                <div className="meter-header">
                  <span className="meter-lbl">
                    AIR BRIDGE &amp; TRANSPORT CORRIDORS
                  </span>
                  <span className="meter-pct" id="meterAirVal">
                    {capacity.airBridge}%
                  </span>
                </div>
                <div className="meter-bar-track">
                  <div
                    className="meter-bar-fill fill-green"
                    style={{ width: `${capacity.airBridge}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="air-bridge-note">
              <span>
                ✈ Regional Air Hub: {location?.city || "Nairobi"} Corridor
              </span>
              <span className="air-bridge-status">OPEN</span>
            </div>
          </div>

          {/* Card 5: API 3 — World News & Field Dispatches */}
          <div className="stream-card news-preview-card glass-panel">
            <div className="stream-card-header">
              <div className="stream-tag coral-tag">
                <span className="tag-pulse"></span>
                <span>API 3 • HUMANITARIAN WIRE DISPATCHES</span>
              </div>
              <a href="#humanitarianNewsSection" className="view-all-news-link">
                All Stories →
              </a>
            </div>

            <div className="news-preview-feed" id="newsPreviewFeed">
              {news && Array.isArray(news.articles) && news.articles.length > 0 ? (
                news.articles.slice(0, 3).map((art) => (
                  <div key={art.id} className="news-preview-item">
                    <div className="news-prev-source">
                      {art.source} &bull; {art.date}
                    </div>
                    <div className="news-prev-title">
                      <a
                        href={art.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {art.title}
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="news-preview-skeleton">
                  <div className="skeleton-line" style={{ width: "40%" }}></div>
                  <div className="skeleton-line" style={{ width: "85%" }}></div>
                  <div className="skeleton-line" style={{ width: "65%" }}></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StreamCards;
