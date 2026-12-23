import React from "react";

function CountryDossier({ country }) {
  const handleCenterOnMap = () => {
    const mapSec = document.getElementById("globalDataMapSection");
    if (mapSec) {
      mapSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="countryExplorerSection" className="section-wrapper">
      <div className="content-container">
        <div className="section-kicker">
          <span>● SOVEREIGN CONTEXT &amp; DEMOGRAPHICS</span>
        </div>
        <h2 className="section-heading">Country Intelligence Dossier</h2>
        <p className="section-desc">
          Context is critical for aid delivery. Examine official demographics,
          regional groupings, currencies, and languages for any sovereign
          nation.
        </p>

        <div className="country-explorer-showcase glass-panel">
          <div className="explorer-hero-banner">
            <div className="explorer-flag-wrapper">
              <img
                id="explorerDossierFlag"
                src={country?.flagUrl || "https://flagcdn.com/ke.svg"}
                alt="National Flag"
                className="dossier-flag-large"
              />
            </div>
            <div className="explorer-hero-text">
              <div
                className="explorer-status-badge status-green"
                id="dossierStatusBadge"
              >
                🟢 UN MEMBER STATE
              </div>
              <h3 className="explorer-country-title" id="dossierCountryTitle">
                {country ? country.name.toUpperCase() : "KENYA"}
              </h3>
              <p className="explorer-country-sub" id="dossierCountrySub">
                {country
                  ? `${country.officialName} • ${country.region}`
                  : "Republic of Kenya • Eastern Africa"}
              </p>
            </div>
          </div>

          <div className="dossier-detail-grid">
            <div className="dossier-field">
              <span className="lbl">CAPITAL CITY</span>
              <span className="val" id="dossierCapital">
                {country?.capital || "Nairobi"}
              </span>
            </div>
            <div className="dossier-field">
              <span className="lbl">TOTAL POPULATION</span>
              <span className="val" id="dossierPopulation">
                {country?.population || "54,000,000"}
              </span>
            </div>
            <div className="dossier-field">
              <span className="lbl">CONTINENTAL REGION</span>
              <span className="val" id="dossierRegion">
                {country
                  ? `${country.region} — ${country.subregion}`
                  : "Africa (Sub-Saharan)"}
              </span>
            </div>
            <div className="dossier-field">
              <span className="lbl">OFFICIAL CURRENCY</span>
              <span className="val" id="dossierCurrency">
                {country
                  ? `${country.currencyCode} — ${country.currencyName} (${country.currencySymbol})`
                  : "KES — Kenyan Shilling (KSh)"}
              </span>
            </div>
            <div className="dossier-field">
              <span className="lbl">PRIMARY LANGUAGES</span>
              <span className="val" id="dossierLanguages">
                {country?.languages || "Swahili, English"}
              </span>
            </div>
            <div className="dossier-field">
              <span className="lbl">LAND &amp; MARITIME BORDERS</span>
              <span className="val" id="dossierBorders">
                {country?.borders ||
                  "Ethiopia, Somalia, South Sudan, Tanzania, Uganda"}
              </span>
            </div>
          </div>

          <div className="dossier-footer-bar">
            <div className="dossier-source-tag">
              <span>
                Source: REST Countries v3.1 via Express Backend • Verified Schema
              </span>
            </div>
            <button
              className="btn-dossier-sync"
              id="dossierSyncMapBtn"
              type="button"
              onClick={handleCenterOnMap}
            >
              <span>Center on Map ➔</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountryDossier;
