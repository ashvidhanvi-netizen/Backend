import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MapPin, Search, X, ChevronDown, Navigation } from 'lucide-react';
import { MAJOR_CITIES, SUGGESTED_CUSTOM_CITIES, normalizeCityName } from '../data/cities';
import { getCityCounts } from '../data/places';

export default function LocationSearchBar({
  value = '',
  onChange,
  onSubmit,
  placeholder = 'Select or type a city (Chennai, Bangalore, Mumbai…)',
  compact = false,
  showSuggestionsHint = false,
  submitLabel = 'Explore City',
}) {
  const [inputValue, setInputValue] = useState(value);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const cityCounts = useMemo(() => getCityCounts(), []);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredCities = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return MAJOR_CITIES;
    return MAJOR_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.aliases.some((a) => a.toLowerCase().includes(q))
    );
  }, [inputValue]);

  const matchingCustomHints = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return [];
    return SUGGESTED_CUSTOM_CITIES.filter((c) => c.toLowerCase().includes(q));
  }, [inputValue]);

  const commitCity = (cityText) => {
    const normalized = normalizeCityName(cityText);
    setInputValue(normalized);
    setOpen(false);
    if (onChange) onChange(normalized);
    if (onSubmit) onSubmit(normalized);
  };

  const handleClear = () => {
    setInputValue('');
    if (onChange) onChange('');
    setOpen(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    commitCity(inputValue);
  };

  return (
    <div ref={wrapRef} className={`loc-picker ${compact ? 'loc-picker--compact' : ''}`}>
      <form className="loc-bar" onSubmit={handleFormSubmit} role="search" aria-label="Choose location">
        <span className="loc-bar__pin" aria-hidden="true">
          <MapPin size={compact ? 17 : 20} />
        </span>

        <label htmlFor={compact ? 'explore-location-input' : 'dash-location-input'} className="sr-only">
          Select or type your city
        </label>
        <input
          id={compact ? 'explore-location-input' : 'dash-location-input'}
          type="text"
          className="loc-bar__input"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls="location-suggestions-list"
        />

        {inputValue && (
          <button
            type="button"
            className="loc-bar__clear"
            onClick={handleClear}
            aria-label="Clear selected location"
            title="Clear location"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          className="loc-bar__chevron"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? 'Hide city suggestions' : 'Show city suggestions'}
          tabIndex={-1}
        >
          <ChevronDown size={17} aria-hidden="true" />
        </button>

        {!compact && (
          <button type="submit" className="btn btn--primary loc-bar__submit">
            <Search size={16} aria-hidden="true" />
            <span>{submitLabel}</span>
          </button>
        )}
      </form>

      {open && (
        <div
          id="location-suggestions-list"
          className="loc-dropdown"
          role="listbox"
          aria-label="City suggestions"
        >
          <div className="loc-dropdown__head">
            <span>Major cities with sample records</span>
            <button
              type="button"
              className="loc-dropdown__all"
              onClick={() => commitCity('')}
            >
              Show all cities
            </button>
          </div>

          <div className="loc-dropdown__grid">
            {filteredCities.map((c) => {
              const isSelected = normalizeCityName(value).toLowerCase() === c.name.toLowerCase();
              return (
                <button
                  key={c.name}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`loc-option ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => commitCity(c.name)}
                >
                  <MapPin size={14} aria-hidden="true" />
                  <span className="loc-option__body">
                    <strong>{c.name}</strong>
                    <small>{c.state}</small>
                  </span>
                  <span className="loc-option__count">{cityCounts[c.name] || 0}</span>
                </button>
              );
            })}
          </div>

          {inputValue.trim() && (
            <div className="loc-dropdown__custom">
              <button
                type="button"
                className="loc-custom-btn"
                onClick={() => commitCity(inputValue)}
              >
                <Navigation size={14} aria-hidden="true" />
                <span>
                  Search custom city: <strong>“{inputValue.trim()}”</strong>
                </span>
              </button>
              {matchingCustomHints.length > 0 && (
                <div className="loc-custom-hints">
                  {matchingCustomHints.map((hint) => (
                    <button
                      key={hint}
                      type="button"
                      className="quick-chip"
                      onClick={() => commitCity(hint)}
                    >
                      {hint}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {showSuggestionsHint && (
        <div className="loc-quick-chips" aria-label="Popular city shortcuts">
          <span className="dash-hero__quick-label">Popular cities:</span>
          {['Chennai', 'Bangalore', 'Hyderabad', 'Mumbai', 'Coimbatore', 'Delhi', 'Pune'].map(
            (cityName) => {
              const active = normalizeCityName(value).toLowerCase() === cityName.toLowerCase();
              return (
                <button
                  key={cityName}
                  type="button"
                  className={`quick-chip ${active ? 'is-active' : ''}`}
                  onClick={() => commitCity(cityName)}
                  aria-pressed={active}
                >
                  {cityName}
                </button>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}
