import React from "react";

function AboutSection() {
  return (
    <section id="aboutSection" className="section-wrapper">
      <div className="content-container">
        <div className="about-hero-grid glass-panel">
          <div className="about-text-column">
            <div className="section-kicker kicker-coral">
              <span>● THE WORLDAID MANDATE</span>
            </div>
            <h2
              className="section-heading"
              style={{ fontSize: "2.2rem", marginBottom: "16px" }}
            >
              Technology Serving Humanity
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: "20px",
              }}
            >
              WorldAid was conceived with a clear principle:{" "}
              <strong>to know where help is needed before it is too late</strong>.
              In times of compounding climate stress, natural disasters, and
              displacement, fragmented information costs lives.
            </p>
            <p
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: "28px",
              }}
            >
              By combining real-time meteorological feeds, verified sovereign
              demographics, frontline dispatches, precision geospatial mapping,
              and synchronized chronometry through React and Express, WorldAid
              transforms raw data into compassionate, operational awareness.
            </p>

            <div className="core-values-matrix">
              <div className="value-item">
                <span className="value-bullet">✦</span>
                <div>
                  <strong>Humanity First:</strong> Every data point represents
                  living communities, families, and futures.
                </div>
              </div>
              <div className="value-item">
                <span className="value-bullet">✦</span>
                <div>
                  <strong>Absolute Transparency:</strong> 100% public,
                  verifiable API streams routed through Express. No fabricated
                  metrics.
                </div>
              </div>
              <div className="value-item">
                <span className="value-bullet">✦</span>
                <div>
                  <strong>Hope &amp; Action:</strong> Focused not merely on
                  catastrophe, but on resilience, preparedness, and response.
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual-column">
            <div className="about-image-card">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop"
                alt="Humanitarian Aid Workers"
                className="about-photo"
                loading="lazy"
              />
              <div className="about-photo-quote">
                “Connecting people, information, and action across a changing
                world.”
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
