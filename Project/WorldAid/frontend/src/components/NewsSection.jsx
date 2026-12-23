import React from "react";

function NewsSection({ news }) {
  const lead = news?.leadStory || (news?.articles && news.articles[0]);
  const supporting = news?.articles ? news.articles.slice(1, 5) : [];

  return (
    <section
      id="humanitarianNewsSection"
      className="section-wrapper news-section-bg"
    >
      <div className="content-container">
        <div className="section-kicker kicker-coral">
          <span>● GLOBAL EYEWITNESS &amp; VERIFIED DISPATCHES</span>
        </div>
        <h2 className="section-heading">Stories That Matter</h2>
        <p className="section-desc">
          Curated humanitarian, planetary, and scientific dispatches delivered
          via our live news stream. Real events shaping communities across the
          globe.
        </p>

        <div className="news-editorial-layout" id="newsEditorialContainer">
          {/* Featured Lead Story */}
          <article className="news-lead-story glass-panel" id="featuredNewsArticle">
            <div className="news-img-holder">
              <img
                id="leadNewsImg"
                src={
                  lead?.imageUrl ||
                  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop"
                }
                alt="Global Relief"
                className="lead-news-img"
                loading="lazy"
              />
              <div className="news-category-badge" id="leadNewsCategory">
                GLOBAL DISPATCH
              </div>
            </div>
            <div className="lead-news-body">
              <div className="news-meta-row">
                <span className="news-source-tag" id="leadNewsSource">
                  {(lead?.source || "GLOBAL DISPATCH NETWORK").toUpperCase()}
                </span>
                <span className="news-date-tag" id="leadNewsDate">
                  {(lead?.date || "SEPTEMBER 14, 2026").toUpperCase()}
                </span>
              </div>
              <h3 className="lead-news-title" id="leadNewsTitle">
                <a
                  href={lead?.url || "https://reliefweb.int"}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="leadNewsLink"
                >
                  {lead?.title ||
                    "Cross-Border Aid Operations Mobilize Climate Resilience Measures Across Vulnerable Agricultural Corridors"}
                </a>
              </h3>
              <p className="lead-news-summary" id="leadNewsSummary">
                {lead?.summary ||
                  "International relief agencies and local community networks have deployed accelerated logistics channels and emergency weather surveillance to mitigate environmental stress on food supplies."}
              </p>
              <a
                href={lead?.url || "https://reliefweb.int"}
                target="_blank"
                rel="noopener noreferrer"
                className="read-dispatch-btn"
                id="leadNewsBtn"
              >
                <span>Read Full Dispatch</span>
                <span>→</span>
              </a>
            </div>
          </article>

          {/* Supporting Stories Feed */}
          <div className="news-supporting-feed" id="supportingNewsFeed">
            {supporting.length > 0 ? (
              supporting.map((art) => (
                <div key={art.id} className="news-support-card glass-panel">
                  <div className="news-meta-row">
                    <span className="news-source-tag">{art.source}</span>
                    <span className="news-date-tag">{art.date}</span>
                  </div>
                  <h4 className="support-title">
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {art.title}
                    </a>
                  </h4>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.45,
                    }}
                  >
                    {art.summary}
                  </p>
                </div>
              ))
            ) : (
              <div className="supporting-skeleton">
                Loading humanitarian dispatches...
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;
