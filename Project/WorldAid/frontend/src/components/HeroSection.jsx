import React, { useEffect, useRef, useState } from "react";

function HeroSection({ liveZone, liveTemp }) {
  const canvasRef = useRef(null);
  const [nationsCount, setNationsCount] = useState(0);

  // Animate 0 -> 195 counter on mount
  useEffect(() => {
    let current = 0;
    const target = 195;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setNationsCount(target);
        clearInterval(timer);
      } else {
        setNationsCount(current);
      }
    }, 25);
    return () => clearInterval(timer);
  }, []);

  // Animated Hero Planetary Coordinate Mesh Canvas (preserved verbatim from original)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    const numPoints = 48;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.2 + 1,
        isCoral: Math.random() > 0.82,
      });
    }

    let animationFrameId;
    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < numPoints; i++) {
        for (let j = i + 1; j < numPoints; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            const alpha = 1 - dist / 140;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.strokeStyle =
              points[i].isCoral || points[j].isCoral
                ? `rgba(255, 107, 107, ${alpha * 0.28})`
                : `rgba(56, 189, 248, ${alpha * 0.18})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      points.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isCoral ? "#FF6B6B" : "#38BDF8";
        ctx.shadowColor = p.isCoral
          ? "rgba(255, 107, 107, 0.8)"
          : "rgba(56, 189, 248, 0.8)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="heroSection" className="hero-section">
      <canvas
        ref={canvasRef}
        id="heroMeshCanvas"
        className="hero-mesh-canvas"
        aria-hidden="true"
      />

      <div className="hero-glow-layer"></div>

      <div className="hero-content-wrapper">
        <div className="hero-badge-pill">
          <span className="hero-badge-dot"></span>
          <span>HUMANITARIAN SITUATION AWARENESS MATRIX</span>
          <span className="badge-accent-tag">LIVE FEED</span>
        </div>

        <h1 className="hero-title">
          WHEN THE WORLD NEEDS HELP,
          <br />
          <span className="gradient-text-coral">KNOW WHERE TO LOOK.</span>
        </h1>

        <p className="hero-subtitle">
          WorldAid unifies global environmental conditions, geographic context,
          crisis news, and regional chronometry into one clear operational
          perspective. Connecting people, information, and action across a
          changing world.
        </p>

        <div className="hero-cta-group">
          <a href="#globalDataMapSection" className="btn-hero-primary">
            <span>Explore the World</span>
            <span className="arrow-icon">➔</span>
          </a>
          <a href="#worldAidExplorer" className="btn-hero-secondary">
            <span>View Live Data</span>
            <span className="stream-icon">⚡</span>
          </a>
        </div>

        <div className="hero-telemetry-strip">
          <div className="hero-stat-cell">
            <span className="stat-num">{nationsCount}</span>
            <span className="stat-label">Sovereign Nations Covered</span>
          </div>
          <div className="hero-stat-cell">
            <span className="stat-num" id="heroLiveZone">
              {liveZone}
            </span>
            <span className="stat-label">Active Coordination Hub</span>
          </div>
          <div className="hero-stat-cell">
            <span className="stat-num" id="heroLiveTemp">
              {liveTemp}
            </span>
            <span className="stat-label">Local Environmental Metric</span>
          </div>
          <div className="hero-stat-cell">
            <span className="stat-num status-tag-green">READY</span>
            <span className="stat-label">Rapid Response Status</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
