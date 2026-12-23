import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Globe,
  Bookmark,
  ShieldCheck,
  MessageSquarePlus,
  Star,
  ChevronRight,
  ArrowLeft,
  Info,
  Copy,
  Check,
  Trash2,
  Send,
} from 'lucide-react';
import { getPlaceById } from '../data/places';
import {
  getCategoryById,
  ACCESSIBILITY_FEATURES,
  CONFIRMATION_STATUSES,
  FACILITY_STATES,
} from '../data/categories';
import { formatDisplayDate, getAverageRating, countAvailableFeatures } from '../utils/accessibility';
import { useAppData } from '../context/AppDataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import StatusBadge from '../components/StatusBadge';
import IconMapper from '../components/IconMapper';

const ENQUIRY_TOPICS = [
  'Entrance ramp incline & width',
  'Lift dimensions & working status',
  'Accessible washroom layout',
  'Parking & step-free drop-off',
  'Staff assistance availability',
  'Quiet hours / sensory seating',
];

export default function PlaceDetailsPage() {
  const { placeId } = useParams();
  const place = useMemo(() => getPlaceById(placeId), [placeId]);

  const { user } = useAuth();
  const {
    isPlaceSaved,
    toggleSavePlace,
    recordPlaceView,
    getReviewsForPlace,
    addReview,
    deleteReview,
    enquiries,
    saveEnquiry,
    deleteEnquiry,
  } = useAppData();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(0);

  // Enquiry builder state
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [preferredContact, setPreferredContact] = useState('phone');
  const [copiedId, setCopiedId] = useState(null);

  // Review form state
  const [rating, setRating] = useState(5);
  const [visitDate, setVisitDate] = useState('');
  const [reviewHighlights, setReviewHighlights] = useState([]);
  const [comment, setComment] = useState('');
  const [tip, setTip] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setActiveImage(0);
    if (place) {
      recordPlaceView(place.id);
    }
  }, [place, recordPlaceView]);

  if (!place) {
    return (
      <div className="container" style={{ paddingTop: 48 }}>
        <div className="empty-state">
          <h1 className="empty-state__title">Place not found</h1>
          <p className="empty-state__desc">
            This sample listing could not be found. Browse all available locations on the Explore
            Places page.
          </p>
          <Link to="/explore" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Explore Places</span>
          </Link>
        </div>
      </div>
    );
  }

  const category = getCategoryById(place.category);
  const statusMeta = CONFIRMATION_STATUSES[place.confirmationStatus] || CONFIRMATION_STATUSES.unknown;
  const saved = isPlaceSaved(place.id);
  const availableCount = countAvailableFeatures(place);
  const reviews = getReviewsForPlace(place.id);
  const avgRating = getAverageRating(reviews);
  const placeEnquiries = enquiries.filter((e) => e.placeId === place.id);

  const handleToggleSave = () => {
    const added = toggleSavePlace(place.id);
    showToast(
      added ? `Saved "${place.name}".` : `Removed "${place.name}" from saved places.`,
      added ? 'success' : 'info'
    );
  };

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const buildDraftMessage = () => {
    const topicLines = selectedTopics.length
      ? `Specifically, could you please confirm:\n- ${selectedTopics.join('\n- ')}\n\n`
      : '';
    const extra = enquiryMsg.trim() ? `${enquiryMsg.trim()}\n\n` : '';
    return `Hello ${place.name} team,\n\nI am planning a visit and would like to confirm current accessibility arrangements before travelling.\n\n${topicLines}${extra}Thank you very much,\n${user?.fullName || 'AccessAble Visitor'}`;
  };

  const handleSaveEnquiry = (e) => {
    e.preventDefault();
    if (!selectedTopics.length && !enquiryMsg.trim()) {
      showToast('Select at least one question topic or add a note.', 'error');
      return;
    }
    const drafted = buildDraftMessage();
    saveEnquiry({
      placeId: place.id,
      placeName: place.name,
      topics: selectedTopics,
      message: drafted,
      preferredContact,
    });
    setSelectedTopics([]);
    setEnquiryMsg('');
    showToast('Enquiry draft saved locally (not sent to the venue).', 'success');
  };

  const handleCopyDraft = async (draft) => {
    try {
      await navigator.clipboard.writeText(draft.message);
      setCopiedId(draft.id);
      showToast('Enquiry questions copied to clipboard.', 'success');
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast('Could not copy automatically — select the text manually.', 'info');
    }
  };

  const toggleReviewHighlight = (label) => {
    setReviewHighlights((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewError('');
    if (comment.trim().length < 10) {
      setReviewError('Please share at least 10 characters about your accessibility experience.');
      return;
    }
    const res = addReview({
      placeId: place.id,
      rating,
      visitDate,
      highlights: reviewHighlights,
      comment,
      tip,
    });
    if (!res.ok) {
      setReviewError(res.error);
      return;
    }
    setRating(5);
    setVisitDate('');
    setReviewHighlights([]);
    setComment('');
    setTip('');
    showToast('Your local demonstration review has been added.', 'success');
  };

  return (
    <div className="container">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/dashboard">Dashboard</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link to="/explore">Explore Places</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link to={`/explore?category=${place.category}`}>{category.label}</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{place.name}</span>
      </nav>

      {/* Top Sample Disclaimer */}
      <div className="sample-banner" style={{ marginBottom: 20 }} role="note">
        <Info size={17} aria-hidden="true" />
        <span>
          <strong>Demonstration Record:</strong> Facility availability and status labels below are
          sample frontend data only and have not been officially verified with this venue.
        </span>
      </div>

      {/* Hero Split: Gallery + Summary */}
      <section className="detail-hero">
        <div className="gallery-card">
          <div className="gallery-main">
            <img
              src={place.images[activeImage] || place.images[0]}
              alt={place.imageAlts?.[activeImage] || `${place.name} view ${activeImage + 1}`}
            />
          </div>
          {place.images.length > 1 && (
            <div className="gallery-thumbs" role="tablist" aria-label="Place images">
              {place.images.map((img, idx) => (
                <button
                  key={`${place.id}-img-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeImage}
                  aria-label={`View image ${idx + 1} of ${place.images.length}`}
                  className={`gallery-thumb ${idx === activeImage ? 'is-active' : ''}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-summary">
          <div className="detail-summary__badges">
            <span
              className="badge"
              style={{ backgroundColor: category.bg, color: category.accent }}
            >
              <IconMapper name={category.icon} size={13} />
              {category.label}
            </span>
            <StatusBadge status={place.confirmationStatus} />
            <span className="badge badge--demo">Sample data</span>
          </div>

          <h1 className="detail-summary__title">{place.name}</h1>

          {avgRating !== null && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="place-card__rating">
                <Star size={14} fill="currentColor" aria-hidden="true" />
                {avgRating.toFixed(1)}
              </span>
              <span className="field__hint">
                Based on {reviews.length} local/sample {reviews.length === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          )}

          <p className="detail-summary__desc">{place.description}</p>

          <div className="detail-meta-list">
            <div className="detail-meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>
                <strong>{place.city}, {place.country}</strong>
                <br />
                {place.address}
              </span>
            </div>
            <div className="detail-meta-item">
              <Clock size={17} aria-hidden="true" />
              <span>{place.openingHours || 'Opening hours not listed in sample data'}</span>
            </div>
            {place.contact?.phone && (
              <div className="detail-meta-item">
                <Phone size={17} aria-hidden="true" />
                <span>{place.contact.phone} (Sample contact)</span>
              </div>
            )}
            {place.contact?.email && (
              <div className="detail-meta-item">
                <Mail size={17} aria-hidden="true" />
                <span>{place.contact.email}</span>
              </div>
            )}
            {place.contact?.website && (
              <div className="detail-meta-item">
                <Globe size={17} aria-hidden="true" />
                <span>{place.contact.website}</span>
              </div>
            )}
          </div>

          {place.tags?.length > 0 && (
            <div className="detail-tags">
              {place.tags.map((tag) => (
                <span key={tag} className="place-card__chip">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="detail-summary__actions">
            <button
              type="button"
              className={`btn ${saved ? 'btn--pink' : 'btn--primary'}`}
              onClick={handleToggleSave}
              aria-pressed={saved}
            >
              <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
              <span>{saved ? 'Saved in your list' : 'Save place'}</span>
            </button>
            <a href="#accessibility-confirmation" className="btn btn--secondary">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Check confirmation</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Detail Grid */}
      <div className="detail-body-grid">
        <div>
          {/* Accessibility Facilities */}
          <section className="detail-panel" aria-labelledby="facilities-heading">
            <h2 id="facilities-heading" className="detail-panel__title">
              <ShieldCheck size={20} color="#6C43B5" aria-hidden="true" />
              Accessibility facilities ({availableCount}/8 listed available)
            </h2>
            <p className="detail-panel__subtitle">
              We never label a place fully accessible without supporting confirmation details.
            </p>

            <div className="facilities-grid">
              {ACCESSIBILITY_FEATURES.map((feat) => {
                const stateKey = place.facilities?.[feat.key] || 'unknown';
                const state = FACILITY_STATES[stateKey] || FACILITY_STATES.unknown;
                return (
                  <div
                    key={feat.key}
                    className={`facility-item facility-item--${state.tone}`}
                  >
                    <span className="facility-item__icon">
                      <IconMapper name={feat.icon} size={17} />
                    </span>
                    <div>
                      <div className="facility-item__name">{feat.label}</div>
                      <div className={`facility-item__state facility-item__state--${state.tone}`}>
                        {state.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {place.accessibilityNotes && (
              <div className="alert alert--info" style={{ marginTop: 18 }}>
                <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <strong>Additional sample notes:</strong> {place.accessibilityNotes}
                </div>
              </div>
            )}
          </section>

          {/* Reviews & Experiences */}
          <section className="detail-panel" aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" className="detail-panel__title">
              <MessageSquarePlus size={20} color="#B85784" aria-hidden="true" />
              Accessibility reviews &amp; experiences
            </h2>
            <p className="detail-panel__subtitle">
              Share helpful visiting notes. Submitted reviews are stored locally in this browser
              and labelled as demonstration content.
            </p>

            <form className="review-form" onSubmit={handleReviewSubmit} noValidate>
              <h3 style={{ fontSize: '1rem', color: 'var(--color-primary-deep)' }}>
                Write a demonstration review
              </h3>

              {reviewError && (
                <div className="alert alert--error" role="alert">
                  <span>{reviewError}</span>
                </div>
              )}

              <div className="form-two-col">
                <div className="field">
                  <span className="field__label">Accessibility rating</span>
                  <div className="star-picker" role="group" aria-label="Select rating from 1 to 5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={`star-btn ${value <= rating ? 'is-active' : ''}`}
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5`}
                        aria-pressed={value === rating}
                      >
                        <Star
                          size={18}
                          fill={value <= rating ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="review-date" className="field__label">
                    Visit date (optional)
                  </label>
                  <input
                    id="review-date"
                    type="date"
                    className="input"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <span className="field__label">Facilities observed</span>
                <div className="topic-pills">
                  {ACCESSIBILITY_FEATURES.map((feat) => {
                    const selected = reviewHighlights.includes(feat.label);
                    return (
                      <button
                        key={feat.key}
                        type="button"
                        className={`topic-pill ${selected ? 'is-selected' : ''}`}
                        onClick={() => toggleReviewHighlight(feat.label)}
                        aria-pressed={selected}
                      >
                        {feat.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="field">
                <label htmlFor="review-comment" className="field__label">
                  Your accessibility experience
                </label>
                <textarea
                  id="review-comment"
                  className="textarea"
                  placeholder="Describe entrances, ramps, lifts, floor surfaces, seating space, washrooms, or staff support…"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="review-tip" className="field__label">
                  Useful tip for future visitors (optional)
                </label>
                <input
                  id="review-tip"
                  type="text"
                  className="input"
                  placeholder="e.g., Quietest entry time, closest drop-off gate…"
                  value={tip}
                  onChange={(e) => setTip(e.target.value)}
                />
              </div>

              <div>
                <button type="submit" className="btn btn--primary">
                  <Send size={15} aria-hidden="true" />
                  <span>Submit Demo Review</span>
                </button>
              </div>
            </form>

            <div className="reviews-list">
              {reviews.length > 0 ? (
                reviews.map((rev) => {
                  const canDelete = !rev.isDemoSeed && rev.authorId === user?.id;
                  return (
                    <article key={rev.id} className="review-card">
                      <div className="review-card__head">
                        <div>
                          <div className="review-card__author">{rev.authorName}</div>
                          <div className="review-card__meta">
                            Visited {formatDisplayDate(rev.visitDate)} ·{' '}
                            {rev.isDemoSeed
                              ? 'Seeded sample review'
                              : 'Stored locally in your browser'}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className="review-card__stars"
                            aria-label={`Rated ${rev.rating} out of 5`}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                size={14}
                                fill={n <= rev.rating ? 'currentColor' : 'none'}
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                          {canDelete && (
                            <button
                              type="button"
                              className="btn btn--ghost btn--sm"
                              onClick={() => {
                                deleteReview(rev.id);
                                showToast('Local review removed.', 'info');
                              }}
                              aria-label="Delete your review"
                              style={{ padding: 6 }}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>

                      {rev.highlights?.length > 0 && (
                        <div className="review-card__chips">
                          {rev.highlights.map((h) => (
                            <span key={h} className="badge badge--lavender">
                              {h}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="review-card__text">{rev.comment}</p>

                      {rev.tip && (
                        <p className="review-card__tip">
                          <strong>Visitor tip:</strong> {rev.tip}
                        </p>
                      )}
                    </article>
                  );
                })
              ) : (
                <div className="empty-state" style={{ padding: '28px 18px' }}>
                  <p className="empty-state__desc">
                    No demonstration reviews yet for this place. Add the first experience note above!
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Accessibility Confirmation & Enquiry Builder */}
        <aside id="accessibility-confirmation">
          <section className="detail-panel" aria-labelledby="confirm-heading">
            <h2 id="confirm-heading" className="detail-panel__title">
              <ShieldCheck size={20} color="#6C43B5" aria-hidden="true" />
              Accessibility confirmation
            </h2>
            <p className="detail-panel__subtitle">{statusMeta.description}</p>

            <div style={{ marginTop: 14 }}>
              <StatusBadge status={place.confirmationStatus} />
            </div>

            <div className="confirm-box">
              <div className="confirm-kv">
                <span>Information source</span>
                <strong>{place.informationSource}</strong>
              </div>
              <div className="confirm-kv">
                <span>Last updated</span>
                <strong>{formatDisplayDate(place.lastUpdated)}</strong>
              </div>
              <div className="confirm-kv">
                <span>Facilities confirmed in sample</span>
                <strong>{availableCount} of 8</strong>
              </div>
              <div className="confirm-kv">
                <span>Sample contact</span>
                <strong>{place.contact?.phone || place.contact?.email || 'Not listed'}</strong>
              </div>
            </div>
          </section>

          <section className="detail-panel" aria-labelledby="enquiry-heading">
            <h2 id="enquiry-heading" className="detail-panel__title">
              <Mail size={20} color="#B85784" aria-hidden="true" />
              Prepare an enquiry
            </h2>
            <p className="detail-panel__subtitle">
              Demonstration tool to draft questions before calling or emailing. Drafts are saved
              locally and are never sent to a real business.
            </p>

            <form className="enquiry-form" onSubmit={handleSaveEnquiry}>
              <div className="field">
                <span className="field__label">What would you like to confirm?</span>
                <div className="topic-pills">
                  {ENQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        className={`topic-pill ${active ? 'is-selected' : ''}`}
                        onClick={() => toggleTopic(topic)}
                        aria-pressed={active}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="field">
                <label htmlFor="enquiry-note" className="field__label">
                  Custom questions (optional)
                </label>
                <textarea
                  id="enquiry-note"
                  className="textarea"
                  placeholder="Add any specific requirements such as turning radius, seating height, or companion access…"
                  value={enquiryMsg}
                  onChange={(e) => setEnquiryMsg(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="enquiry-method" className="field__label">
                  Preferred contact method
                </label>
                <select
                  id="enquiry-method"
                  className="select"
                  value={preferredContact}
                  onChange={(e) => setPreferredContact(e.target.value)}
                >
                  <option value="phone">Phone call</option>
                  <option value="email">Email</option>
                  <option value="in-person">Ask at reception</option>
                </select>
              </div>

              <button type="submit" className="btn btn--secondary btn--block">
                Save Enquiry Draft Locally
              </button>
            </form>

            {placeEnquiries.length > 0 && (
              <div className="saved-enquiries">
                <h3 style={{ fontSize: '0.9rem', color: 'var(--color-primary-deep)' }}>
                  Your saved drafts ({placeEnquiries.length})
                </h3>
                {placeEnquiries.map((draft) => (
                  <div key={draft.id} className="enquiry-draft">
                    <div className="enquiry-draft__top">
                      <span className="badge badge--demo">Local draft</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => handleCopyDraft(draft)}
                          aria-label="Copy enquiry draft"
                          style={{ padding: 5 }}
                        >
                          {copiedId === draft.id ? (
                            <Check size={14} color="#146c43" aria-hidden="true" />
                          ) : (
                            <Copy size={14} aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => {
                            deleteEnquiry(draft.id);
                            showToast('Enquiry draft deleted.', 'info');
                          }}
                          aria-label="Delete enquiry draft"
                          style={{ padding: 5 }}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p style={{ whiteSpace: 'pre-line', color: 'var(--color-text-muted)' }}>
                      {draft.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
