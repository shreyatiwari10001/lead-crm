import React, { useState } from 'react';

const SOURCES = ['Call', 'WhatsApp', 'Field'];

export default function AddLeadForm({ onAdd }) {
  const [form, setForm] = useState({ name: '', phone: '', source: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = 'Name must be at least 2 characters';
    if (!form.phone.trim() || !/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim()))
      e.phone = 'Enter a valid phone number';
    if (!form.source) e.source = 'Please select a source';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((err) => ({ ...err, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await onAdd(form);
      setForm({ name: '', phone: '', source: '', notes: '' });
      setErrors({});
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors) {
        const mapped = {};
        serverErrors.forEach((msg) => {
          if (msg.toLowerCase().includes('name')) mapped.name = msg;
          else if (msg.toLowerCase().includes('phone')) mapped.phone = msg;
          else if (msg.toLowerCase().includes('source')) mapped.source = msg;
        });
        setErrors(mapped);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card">
      <div className="card-header">
        <span className="card-icon">✦</span>
        <h2>Add New Lead</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <div className={`field ${errors.name ? 'has-error' : ''}`}>
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              autoComplete="off"
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className={`field ${errors.phone ? 'has-error' : ''}`}>
            <label>Phone Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              autoComplete="off"
            />
            {errors.phone && <span className="error-msg">{errors.phone}</span>}
          </div>

          <div className={`field ${errors.source ? 'has-error' : ''}`}>
            <label>Lead Source</label>
            <div className="source-buttons">
              {SOURCES.map((src) => (
                <button
                  key={src}
                  type="button"
                  className={`source-btn ${form.source === src ? 'active' : ''}`}
                  onClick={() => {
                    setForm((f) => ({ ...f, source: src }));
                    setErrors((e) => ({ ...e, source: undefined }));
                  }}
                >
                  {src === 'Call' && '📞'}
                  {src === 'WhatsApp' && '💬'}
                  {src === 'Field' && '🚶'}
                  {' '}{src}
                </button>
              ))}
            </div>
            {errors.source && <span className="error-msg">{errors.source}</span>}
          </div>

          <div className="field">
            <label>Notes <span className="optional">(optional)</span></label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Any additional info..."
              rows={3}
            />
          </div>
        </div>

        <button type="submit" className={`submit-btn ${loading ? 'loading' : ''} ${success ? 'success' : ''}`} disabled={loading}>
          {loading ? 'Adding...' : success ? '✓ Lead Added!' : 'Add Lead →'}
        </button>
      </form>
    </div>
  );
}
