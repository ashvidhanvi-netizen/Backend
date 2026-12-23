import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bookmark, ArrowRight, Star } from 'lucide-react';
import { getCategoryById, ACCESSIBILITY_FEATURES } from '../data/categories';
import { countAvailableFeatures, getAverageRating } from '../utils/accessibility';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import StatusBadge from './StatusBadge';
import IconMapper from './IconMapper';

export default function PlaceCard({ place, showSampleTag = true }) {
  const { isPlaceSaved, toggleSavePlace, getReviewsForPlace } = useAppData();
  const { showToast } = useToast();

  const saved = isPlaceSaved(place.id);
  const category = getCategoryById(place.category);
  const availableCount = countAvailableFeatures(place);
  const reviews = getReviewsForPlace(place.id);
  const avgRating = getAverageRating(reviews);

  const highlightFeatures = ACCESSIBILITY_FEATURES.filter(
    (feat) => place.facilities?.[feat.key] === 'yes'
  ).slice(0, 3);

  const handleToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleSavePlace(place.id);
    showToast(
      added ? `Saved "${place.name}" to your list.` : `Removed "${place.name}" from saved places.`,
      added ? 'success' : 'info'
    );
  };

  return (
    <article className="place-card">
      <div className="place-card__media">
        <Link
          to={`/places/${place.id}`}
          className="place-card__img-link"
          aria-label={`View accessibility details for ${place.name}`}
        >
          <img
            src={place.images[0]}
            alt={place.imageAlts?.[0] || `${place.name} in ${place.city}`}
            className="place-card__img"
            loading="lazy"
          />
        </Link>
        <div className="place-card__top-bar">
          <span
            className="place-card__cat"
            style={{ backgroundColor: category.bg, color: category.accent }}
          >
            <IconMapper name={category.icon} size={13} />
            <span>{category.shortLabel}</span>
          </span>
          <button
            type="button"
            className={`place-card__save ${saved ? 'is-saved' : ''}`}
            onClick={handleToggleSave}
            aria-label={saved ? `Remove ${place.name} from saved places` : `Save ${place.name}`}
            aria-pressed={saved}
            title={saved ? 'Remove from saved' : 'Save place'}
          >
            <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>
        {showSampleTag && (
          <span className="place-card__sample-pill" title="Illustrative demonstration record">
            Sample data
          </span>
        )}
      </div>

      <div className="place-card__body">
        <div className="place-card__status-row">
          <StatusBadge status={place.confirmationStatus} compact />
          {avgRating !== null && (
            <span className="place-card__rating" aria-label={`Sample rating ${avgRating} out of 5`}>
              <Star size={13} fill="currentColor" aria-hidden="true" />
              {avgRating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="place-card__title">
          <Link to={`/places/${place.id}`}>{place.name}</Link>
        </h3>

        <p className="place-card__location">
          <MapPin size={14} aria-hidden="true" />
          <span>
            {place.neighborhood ? `${place.neighborhood}, ` : ''}
            {place.city}, {place.country}
          </span>
        </p>

        <div className="place-card__chips" aria-label="Sample accessibility highlights">
          {highlightFeatures.length > 0 ? (
            highlightFeatures.map((feat) => (
              <span key={feat.key} className="place-card__chip">
                <IconMapper name={feat.icon} size={12} />
                <span>{feat.shortLabel}</span>
              </span>
            ))
          ) : (
            <span className="place-card__chip place-card__chip--muted">
              Details pending confirmation
            </span>
          )}
        </div>

        <div className="place-card__footer">
          <span className="place-card__count">
            <strong>{availableCount}/8</strong> facilities listed
          </span>
          <Link to={`/places/${place.id}`} className="btn btn--secondary btn--sm place-card__btn">
            <span>View Details</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
