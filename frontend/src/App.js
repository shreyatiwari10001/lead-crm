import React, { useState, useEffect, useCallback } from 'react';
import AddLeadForm from './components/AddLeadForm';
import LeadList from './components/LeadList';
import StatsBar from './components/StatsBar';
import { getLeads, getStats, addLead, updateStatus, deleteLead } from './api';
import './App.css';

export default function App() {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterSource, setFilterSource] = useState('');
  const [activeTab, setActiveTab] = useState('list');

  const fetchData = useCallback(async () => {
    try {
      const [leadsRes, statsRes] = await Promise.all([
        getLeads({ search, status: filterStatus, source: filterSource }),
        getStats(),
      ]);
      setLeads(leadsRes.data.data);
      setStats(statsRes.data.data);
      setError('');
    } catch {
      setError('Failed to connect to server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterSource]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAdd = async (form) => {
    await addLead(form);
    fetchData();
  };

  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    fetchData();
  };

  const handleDelete = async (id) => {
    await deleteLead(id);
    fetchData();
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-mark">◈</span>
            <div>
              <h1>LeadCRM</h1>
              <p>Mini Lead Management System</p>
            </div>
          </div>
          <div className="header-stat">
            <span className="header-total">{stats?.total ?? '–'}</span>
            <span>Total Leads</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        {error && <div className="global-error">⚠ {error}</div>}

        <StatsBar stats={stats} />

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            All Leads
          </button>
          <button
            className={`tab ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            + Add Lead
          </button>
        </div>

        {activeTab === 'add' && (
          <AddLeadForm onAdd={async (form) => { await handleAdd(form); setActiveTab('list'); }} />
        )}

        {activeTab === 'list' && (
          <>
            <div className="filters-bar">
              <input
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="🔍  Search by name or phone..."
              />
              <select
                className="filter-select"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option>Interested</option>
                <option>Not Interested</option>
                <option>Converted</option>
              </select>
              <select
                className="filter-select"
                value={filterSource}
                onChange={(e) => setFilterSource(e.target.value)}
              >
                <option value="">All Sources</option>
                <option>Call</option>
                <option>WhatsApp</option>
                <option>Field</option>
              </select>
            </div>

            {loading ? (
              <div className="loading-state">
                <div className="spinner" />
                <p>Loading leads...</p>
              </div>
            ) : (
              <LeadList
                leads={leads}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
