import React from 'react';

export default function StatsBar({ stats }) {
  if (!stats) return null;

  const items = [
    { label: 'Total Leads', value: stats.total, color: 'var(--accent)', icon: '◈' },
    { label: 'Interested', value: stats.interested, color: '#22c55e', icon: '◉' },
    { label: 'Converted', value: stats.converted, color: '#f59e0b', icon: '★' },
    { label: 'Not Interested', value: stats.not_interested, color: '#ef4444', icon: '○' },
  ];

  return (
    <div className="stats-bar">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <span className="stat-icon" style={{ color: item.color }}>{item.icon}</span>
          <span className="stat-value" style={{ color: item.color }}>{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
      <div className="stat-card source-breakdown">
        <span className="stat-label mb">By Source</span>
        <div className="source-stats">
          <span>📞 {stats.from_call}</span>
          <span>💬 {stats.from_whatsapp}</span>
          <span>🚶 {stats.from_field}</span>
        </div>
      </div>
    </div>
  );
}
