import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ContactPage() {
  const { addToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid email is required.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please enter a message.';
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted(true);
    addToast(
      'Demo inquiry recorded locally (no email sent — frontend only).',
      'info'
    );
  }

  return (
    <section className="hf-pub-section">
      <div className="hf-pub-container hf-pub-stack">
        <div className="hf-section-head">
          <span className="hf-section-eyebrow">Contact Us</span>
          <h1>Get in Touch with the HireFlow Team</h1>
          <p>
            Questions about multi-company workspaces, onboarding, or custom
            enterprise deployments? Send us a message.
          </p>
        </div>

        <div className="hf-grid-1-2">
          <div className="hf-card hf-pub-contact-info">
            <h3 className="hf-section-heading">Sample Demonstration Contact Info</h3>
            <p className="hf-muted-text" style={{ marginTop: 0, fontSize: '12.5px' }}>
              Illustrative demo contact details for this frontend-only project.
            </p>
            <ul className="hf-info-list">
              <li>
                <Mail size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Demo Email (Illustrative)</span>
                  <span className="hf-info-value">hello@hireflow.in</span>
                </div>
              </li>
              <li>
                <Phone size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Demo Phone (Illustrative)</span>
                  <span className="hf-info-value">+91 44 4812 9000</span>
                </div>
              </li>
              <li>
                <MapPin size={16} className="hf-muted-icon" />
                <div>
                  <span className="hf-info-label">Sample Location</span>
                  <span className="hf-info-value">
                    Tidel Park IT Corridor, Chennai, Tamil Nadu
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="hf-card">
            {submitted ? (
              <div className="hf-empty-state">
                <div className="hf-empty-icon">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="hf-empty-title">Demo Inquiry Preview Recorded</h3>
                <p className="hf-empty-desc">
                  Thank you, {form.name}. This frontend-only demonstration validated
                  and displayed your inquiry locally — no email was sent and no server
                  request was made.
                </p>
                <button
                  type="button"
                  className="hf-btn hf-btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', company: '', message: '' });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="hf-form-grid" noValidate>
                <div className="hf-field">
                  <label htmlFor="contact-name">
                    Full Name <span className="hf-req">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    className={errors.name ? 'hf-input-error' : ''}
                  />
                  {errors.name && <span className="hf-error-msg">{errors.name}</span>}
                </div>

                <div className="hf-field">
                  <label htmlFor="contact-email">
                    Work Email <span className="hf-req">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.in"
                    className={errors.email ? 'hf-input-error' : ''}
                  />
                  {errors.email && (
                    <span className="hf-error-msg">{errors.email}</span>
                  )}
                </div>

                <div className="hf-field hf-field-full">
                  <label htmlFor="contact-company">Company Name</label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="e.g. ABC Technologies"
                  />
                </div>

                <div className="hf-field hf-field-full">
                  <label htmlFor="contact-msg">
                    Message <span className="hf-req">*</span>
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your hiring team and goals..."
                    className={errors.message ? 'hf-input-error' : ''}
                  />
                  {errors.message && (
                    <span className="hf-error-msg">{errors.message}</span>
                  )}
                </div>

                <div className="hf-field-full">
                  <button type="submit" className="hf-btn hf-btn-icy">
                    <Send size={15} /> Submit Demo Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
