import React, { useEffect, useRef, useState } from "react";

function AnimatedNumber({ target, suffix = "" }) {
  const [value, setValue] = useState(0);
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                setValue(target);
                clearInterval(timer);
              } else {
                setValue(current);
              }
            }, 25);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={elRef} className="snapshot-num">
      {value.toLocaleString()}
      {suffix}
    </div>
  );
}

function GlobalSnapshot() {
  return (
    <section className="snapshot-section" id="snapshotSection">
      <div className="content-container">
        <div className="snapshot-inner-card glass-panel">
          <div className="snapshot-header-row">
            <div>
              <div className="section-kicker kicker-coral">
                <span>● VERIFIED PLATFORM CAPACITY</span>
              </div>
              <h2 className="section-heading" style={{ marginBottom: 0 }}>
                A Global Snapshot
              </h2>
            </div>
            <div className="snapshot-time-sync">
              <span>● LIVE TELEMETRY SYNCHRONIZED</span>
            </div>
          </div>

          <div className="snapshot-metrics-grid">
            <div className="snapshot-cell">
              <AnimatedNumber target={195} />
              <div className="snapshot-lbl">Countries Monitored</div>
              <div className="snapshot-desc">
                Official sovereign state dossiers with flag, population, and
                regional data via REST Countries.
              </div>
            </div>

            <div className="snapshot-cell">
              <AnimatedNumber target={5} />
              <div className="snapshot-lbl">Real-Time Data Streams</div>
              <div className="snapshot-desc">
                Weather, sovereign info, global dispatches, geocoding
                coordinates, and atomic chronometry.
              </div>
            </div>

            <div className="snapshot-cell">
              <AnimatedNumber target={24} />
              <div className="snapshot-lbl">Time Meridians Coordinated</div>
              <div className="snapshot-desc">
                Active dynamic local clock calculations across all global
                humanitarian response sectors.
              </div>
            </div>

            <div className="snapshot-cell">
              <AnimatedNumber target={100} suffix="%" />
              <div className="snapshot-lbl">Public Transparent Feeds</div>
              <div className="snapshot-desc">
                Zero synthetic data. All telemetry verified in real-time in both
                UI and Express backend.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlobalSnapshot;
