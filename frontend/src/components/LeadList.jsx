import React, { useState } from 'react';

const STATUSES = ['Interested', 'Not Interested', 'Converted'];

const statusColor = {
  'Interested': '#22c55e',
  'Not Interested': '#ef4444',
  'Converted': '#f59e0b',
};

const sourceIcon = { Call: '📞', WhatsApp: '💬', Field: '🚶' };

export default function LeadList({ leads, onStatusChange, onDelete }) {
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    await onStatusChange(id, status);
    setUpdatingId(null);
  };

  const handleDelete = async (id) => {
    if (confirmDelete !== id) {
      setConfirmDelete(id);
      return;
    }
    setDeletingId(id);
    setConfirmDelete(null);
    await onDelete(id);
    setDeletingId(null);
  };

  if (!leads.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◌</div>
        <p>No leads found. Add your first lead!</p>
      </div>
    );
  }

  return (
    <div className="lead-list">
      {leads.map((lead) => (
        <div
          key={lead.id}
          className={`lead-card ${deletingId === lead.id ? 'deleting' : ''}`}
          style={{ '--status-color': statusColor[lead.status] }}
        >
          <div className="lead-left">
            <div className="lead-avatar">
              {lead.name.charAt(0).toUpperCase()}
            </div>
            <div className="lead-info">
              <h3>{lead.name}</h3>
              <a href={`tel:${lead.phone}`} className="lead-phone">{lead.phone}</a>
              {lead.notes && <p className="lead-notes">{lead.notes}</p>}
              <div className="lead-meta">
                <span className="source-badge">{sourceIcon[lead.source]} {lead.source}</span>
                <span className="lead-date">
                  {new Date(lead.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="lead-right">
            <div className="status-badge" style={{ background: statusColor[lead.status] + '22', color: statusColor[lead.status] }}>
              {lead.status}
            </div>

            <select
              value={lead.status}
              onChange={(e) => handleStatusChange(lead.id, e.target.value)}
              disabled={updatingId === lead.id}
              className="status-select"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <button
              onClick={() => handleDelete(lead.id)}
              className={`delete-btn ${confirmDelete === lead.id ? 'confirm' : ''}`}
              title={confirmDelete === lead.id ? 'Click again to confirm' : 'Delete lead'}
            >
              {confirmDelete === lead.id ? '⚠ Confirm?' : '✕'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
