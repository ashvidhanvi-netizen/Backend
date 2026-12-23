import React from "react";

const PRIORITY_HUBS = [
  { city: "Nairobi", label: "🇰🇪 Nairobi" },
  { city: "Port-au-Prince", label: "🇭🇹 Port-au-Prince" },
  { city: "Kyiv", label: "🇺🇦 Kyiv" },
  { city: "Chennai", label: "🇮🇳 Chennai" },
  { city: "Dhaka", label: "🇧🇩 Dhaka" },
  { city: "Manila", label: "🇵🇭 Manila" },
  { city: "Istanbul", label: "🇹🇷 Istanbul" },
  { city: "Lima", label: "🇵🇪 Lima" },
  { city: "Geneva", label: "🇨🇭 Geneva" },
];

function SearchTerminal({
  searchQuery,
  onSearchQueryChange,
  activeCity,
  coordsLabel,
  isLoading,
  onSubmitSearch,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmitSearch(searchQuery, true);
    }
  };

  return (
    <section id="worldAidExplorer" className="explorer-input-section">
      <div className="content-container">
        <div className="search-terminal-card glass-panel">
          <div className="terminal-header-bar">
            <div className="terminal-title-group">
              <span className="terminal-status-light"></span>
              <span className="terminal-title">
                HUMANITARIAN LOCATION INTELLIGENCE EXPLORER
              </span>
            </div>
            <div className="terminal-meta-tag">
              <span id="terminalCurrentCoords">{coordsLabel}</span>
            </div>
          </div>

          <div className="terminal-input-row">
            <div className="input-icon-wrapper">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="search-icon"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <input
              type="text"
              id="searchCityInput"
              className="terminal-text-input"
              placeholder="Search any city or country (e.g., Nairobi, Port-au-Prince, Kyiv, Chennai, Manila)..."
              aria-label="Search global location"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              id="searchSubmitBtn"
              className="terminal-submit-btn"
              type="button"
              disabled={isLoading}
              onClick={() => onSubmitSearch(searchQuery, true)}
            >
              {isLoading ? (
                <span>Synchronizing Telemetry...</span>
              ) : (
                <>
                  <span>Retrieve Intelligence</span>
                  <span className="btn-arrow">➔</span>
                </>
              )}
            </button>
          </div>

          <div className="terminal-presets-row">
            <span className="preset-label">PRIORITY HUBS:</span>
            <div className="preset-chips-scroll" id="presetChipsContainer">
              {PRIORITY_HUBS.map((hub) => {
                const isActive =
                  activeCity.toLowerCase().includes(hub.city.toLowerCase()) ||
                  hub.city.toLowerCase().includes(activeCity.toLowerCase());
                return (
                  <button
                    key={hub.city}
                    className={`chip-btn ${isActive ? "active" : ""}`}
                    type="button"
                    onClick={() => onSubmitSearch(hub.city, true)}
                  >
                    {hub.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SearchTerminal;
