import React from "react";

function ResourcesSection() {
  return (
    <section
      id="resourcesSection"
      className="section-wrapper resources-section-bg"
    >
      <div className="content-container">
        <div className="section-kicker kicker-coral">
          <span>● EMERGENCY PILLARS &amp; ACTION CORRIDORS</span>
        </div>
        <h2 className="section-heading">Essential Humanitarian Resources</h2>
        <p className="section-desc">
          Standardized action frameworks deployed by global humanitarian
          agencies. When an alert triggers, these operational channels ensure
          aid reaches communities rapidly.
        </p>

        <div className="resources-four-grid">
          <div className="resource-card glass-panel">
            <div className="resource-icon-box coral-icon">🌾</div>
            <h3 className="resource-title">Food Security &amp; Nutrition</h3>
            <p className="resource-desc">
              Emergency rations, therapeutic malnutrition care for infants,
              grain strategic reserves, and agricultural climate insurance for
              vulnerable smallholders.
            </p>
            <ul className="resource-bullets">
              <li>Emergency Food Assistance (WFP protocols)</li>
              <li>Community Nutrition Screening</li>
              <li>Drought-Resilient Seed Distribution</li>
            </ul>
          </div>

          <div className="resource-card glass-panel">
            <div className="resource-icon-box blue-icon">🏥</div>
            <h3 className="resource-title">Emergency Healthcare</h3>
            <p className="resource-desc">
              Mobile triage clinics, trauma kits, cold-chain immunization
              preservation, maternal emergency obstetrics, and disease outbreak
              containment.
            </p>
            <ul className="resource-bullets">
              <li>Rapid Response Medical Units</li>
              <li>Epidemic Early Warning (WHO alerts)</li>
              <li>Essential Medication Supply Line</li>
            </ul>
          </div>

          <div className="resource-card glass-panel">
            <div className="resource-icon-box cyan-icon">💧</div>
            <h3 className="resource-title">Water &amp; Sanitation (WASH)</h3>
            <p className="resource-desc">
              Immediate water purification chemicals, solar-powered boreholes,
              emergency latrines, and cholera transmission barrier
              installations.
            </p>
            <ul className="resource-bullets">
              <li>Bulk Safe Water Trucking</li>
              <li>Aquatab Purification Logistics</li>
              <li>Hygiene &amp; Sanitation Field Kits</li>
            </ul>
          </div>

          <div className="resource-card glass-panel">
            <div className="resource-icon-box green-icon">🏕️</div>
            <h3 className="resource-title">Shelter &amp; Rapid Logistics</h3>
            <p className="resource-desc">
              All-weather refugee tents, emergency tarpaulins, solar lanterns,
              thermal blankets, and chartered air bridge humanitarian corridors.
            </p>
            <ul className="resource-bullets">
              <li>Rapid Displacement Tents</li>
              <li>UNHAS Air Mobility Logistics</li>
              <li>Non-Food Item (NFI) Distribution</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResourcesSection;
