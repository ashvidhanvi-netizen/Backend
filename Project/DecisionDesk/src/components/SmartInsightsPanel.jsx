import React from 'react';
import { Check, Lightbulb, Sparkles } from 'lucide-react';
import { evaluateDecisionInsights } from '../utils/insights';

export function SmartInsightsPanel({ items, category, selectedPriorities, onTogglePriority }) {
  const insights = evaluateDecisionInsights(items, selectedPriorities, category);

  return (
    <section className="insights-panel" aria-label="Smart decision insights">
      <div className="insights-header">
        <div className="insights-title-group">
          <div className="insights-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <h2>Smart Decision Insights</h2>
            <p>Select what matters most to see how these options align with your priorities.</p>
          </div>
        </div>
        <span className="badge badge-mint">Priority-Based Summary</span>
      </div>

      <div className="priority-chips" role="group" aria-label="Select decision priorities">
        {category.priorities.map((priority) => {
          const active = selectedPriorities.includes(priority.id);
          return (
            <button
              key={priority.id}
              type="button"
              className={`priority-chip ${active ? 'is-active' : ''}`}
              onClick={() => onTogglePriority(priority.id)}
              aria-pressed={active}
            >
              {active && <Check size={14} />}
              {priority.label}
            </button>
          );
        })}
      </div>

      {insights ? (
        <div className="insights-summary-box">
          <div>
            <div className="insights-leader-label">
              <Lightbulb size={14} />
              Suggested Match
            </div>
            <h3 className="insights-leader-name">{insights.leader.item.name}</h3>
            <p className="insights-text">{insights.toneSummary}</p>
            <div className="insights-tradeoff">{insights.tradeoffNote}</div>
          </div>

          <div className="insights-ranking-list" aria-label="Relative alignment ranking">
            {insights.ranked.map((entry, idx) => (
              <div key={entry.item.id} className={`rank-row ${idx === 0 ? 'is-top' : ''}`}>
                <div className="rank-row-head">
                  <span>
                    {idx + 1}. {entry.item.name}
                  </span>
                  <span>{entry.average}/100</span>
                </div>
                <div className="rank-bar-track">
                  <div className="rank-bar-fill" style={{ width: `${entry.average}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="alert alert-info">
          Select at least two options in the comparison table above to generate a priority-based summary.
        </div>
      )}

      <p className="insights-disclaimer">
        Note: Insights are calculated client-side from illustrative sample attributes to assist exploration.
        They are guidance only, not guaranteed facts or professional advice.
      </p>
    </section>
  );
}
