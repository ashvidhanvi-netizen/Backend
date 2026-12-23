import React, { useEffect, useState } from "react";

const CLOCK_HUBS = [
  { name: "NAIROBI", query: "Nairobi", tz: "Africa/Nairobi", utc: "UTC +3", status: "ACTIVE OPERATIONS", statusClass: "status-tag-green" },
  { name: "GENEVA", query: "Geneva", tz: "Europe/Zurich", utc: "UTC +2", status: "HQ COORDINATION", statusClass: "status-tag-green" },
  { name: "NEW YORK", query: "New York", tz: "America/New_York", utc: "UTC -4", status: "MORNING BRIEFING", statusClass: "status-tag-amber" },
  { name: "NEW DELHI", query: "New Delhi", tz: "Asia/Kolkata", utc: "UTC +5:30", status: "EVENING HANDOFF", statusClass: "status-tag-green" },
  { name: "TOKYO", query: "Tokyo", tz: "Asia/Tokyo", utc: "UTC +9", status: "NIGHT STANDBY", statusClass: "status-tag-blue" },
  { name: "LONDON", query: "London", tz: "Europe/London", utc: "UTC +1", status: "FIELD COMMS OPEN", statusClass: "status-tag-green" },
];

function GlobalClocks({ onSelectCity }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (tz) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
    } catch {
      return "--:--:--";
    }
  };

  const formatDate = (tz) => {
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "short",
        month: "short",
        day: "numeric",
      }).format(now);
    } catch {
      return "";
    }
  };

  return (
    <section id="globalClockSection" className="section-wrapper">
      <div className="content-container">
        <div className="section-kicker">
          <span>● OPERATIONAL CHRONOMETRY &amp; TIME ZONES</span>
        </div>
        <h2 className="section-heading">The World Never Stops</h2>
        <p className="section-desc">
          Humanitarian action requires precise temporal synchronization across
          headquarters and field stations. Live atomic clocks ticking
          synchronously via our Timezone Engine.
        </p>

        <div className="world-clock-matrix">
          {CLOCK_HUBS.map((hub) => (
            <div
              key={hub.name}
              className="clock-hub-card glass-panel"
              style={{ cursor: "pointer" }}
              title="Click to focus WorldAid on this operational hub"
              onClick={() => onSelectCity(hub.query, true)}
            >
              <div className="clock-card-top">
                <span className="clock-hub-name">{hub.name}</span>
                <span className="clock-utc-tag">{hub.utc}</span>
              </div>
              <div className="clock-hub-time">{formatTime(hub.tz)}</div>
              <div className="clock-hub-date">{formatDate(hub.tz)}</div>
              <div className={`clock-hub-status ${hub.statusClass}`}>
                {hub.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GlobalClocks;
