import React, { useState } from "react";

const TABS = [
  { key: "weather", label: "API 1: Weather", badge: "API 1 — WEATHER / ENVIRONMENT (Open-Meteo)" },
  { key: "country", label: "API 2: Country", badge: "API 2 — COUNTRY INFORMATION (REST Countries v3.1)" },
  { key: "news", label: "API 3: News", badge: "API 3 — HUMANITARIAN NEWS (Global Wire Feed)" },
  { key: "location", label: "API 4: Location", badge: "API 4 — GEOLOCATION & MAP COORDINATES (Open-Meteo)" },
  { key: "timezone", label: "API 5: Timezone", badge: "API 5 — TIME & GLOBAL CHRONOMETRY (Intl Engine)" },
];

function TelemetryDrawer({ isOpen, onClose, intelligence }) {
  const [activeTab, setActiveTab] = useState("weather");
  const [copied, setCopied] = useState(false);

  const activeData = intelligence?.[activeTab] || {
    status: "Initializing stream...",
  };
  const jsonString = JSON.stringify(activeData, null, 2);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(jsonString)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  };

  return (
    <aside
      id="telemetryDrawer"
      className={`telemetry-drawer ${isOpen ? "active" : ""}`}
      aria-label="Live Telemetry Inspector Drawer"
    >
      <div className="telemetry-drawer-inner">
        <div className="telemetry-drawer-header">
          <div className="telemetry-header-title">
            <span className="live-dot-pulse"></span>
            <span className="drawer-title">LIVE API TELEMETRY TERMINAL</span>
          </div>
          <button
            id="telemetryCloseBtn"
            className="drawer-close-btn"
            type="button"
            aria-label="Close telemetry drawer"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="telemetry-drawer-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`telemetry-tab-btn ${
                activeTab === tab.key ? "active" : ""
              }`}
              type="button"
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="telemetry-terminal-body">
          {TABS.map((tab) => (
            <div
              key={tab.key}
              className={`telemetry-tab-panel ${
                activeTab === tab.key ? "active" : ""
              }`}
            >
              <div className="terminal-badge">{tab.badge}</div>
              <pre>
                <code className="json-code-block">
                  {JSON.stringify(
                    intelligence?.[tab.key] || { status: "Loading..." },
                    null,
                    2
                  )}
                </code>
              </pre>
            </div>
          ))}
        </div>

        <div className="telemetry-drawer-footer">
          <span className="telemetry-foot-note">
            Logged directly to Developer Console (F12)
          </span>
          <button
            id="copyTelemetryBtn"
            className="btn-copy-telemetry"
            type="button"
            onClick={handleCopy}
            style={copied ? { background: "var(--status-stable)" } : undefined}
          >
            {copied ? "Copied! ✓" : "Copy JSON"}
          </button>
        </div>
      </div>
    </aside>
  );
}

export default TelemetryDrawer;
