import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2, Compass, ArrowRight } from 'lucide-react';
import { SAMPLE_PLACES } from '../data/places';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import PlaceCard from '../components/PlaceCard';
import ConfirmModal from '../components/ConfirmModal';

export default function SavedPlacesPage() {
  const { savedIds, clearSavedPlaces } = useAppData();
  const { showToast } = useToast();
  const [confirmClear, setConfirmClear] = useState(false);

  const savedPlaces = useMemo(() => {
    return savedIds
      .map((id) => SAMPLE_PLACES.find((p) => p.id === id))
      .filter(Boolean);
  }, [savedIds]);

  const handleClearAll = () => {
    clearSavedPlaces();
    setConfirmClear(false);
    showToast('Cleared all saved places from this browser.', 'info');
  };

  return (
    <div>
      <section className="page-header">
        <div className="container page-header__row">
          <div>
            <h1 className="page-header__title">Saved Places</h1>
            <p className="page-header__subtitle">
              Your personal accessibility shortlist stored locally in your browser using
              LocalStorage.
            </p>
          </div>

          {savedPlaces.length > 0 && (
            <button
              type="button"
              className="btn btn--danger btn--sm"
              onClick={() => setConfirmClear(true)}
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>Clear all ({savedPlaces.length})</span>
            </button>
          )}
        </div>
      </section>

      <div className="container" style={{ marginTop: 28 }}>
        {savedPlaces.length > 0 ? (
          <div className="places-grid">
            {savedPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Bookmark size={28} aria-hidden="true" />
            </div>
            <h2 className="empty-state__title">No saved places yet</h2>
            <p className="empty-state__desc">
              Explore hospitals, restaurants, hotels, transit hubs and more — click the bookmark
              icon on any card to keep it handy for your next outing.
            </p>
            <Link to="/explore" className="btn btn--primary">
              <Compass size={16} aria-hidden="true" />
              <span>Explore Places</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      <ConfirmModal
        open={confirmClear}
        title="Remove all saved places?"
        description="This will clear every bookmarked location from your demonstration account in this browser."
        confirmLabel="Clear all"
        tone="danger"
        onConfirm={handleClearAll}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
}
