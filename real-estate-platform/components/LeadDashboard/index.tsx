/**
 * Lead Dashboard Component
 * 
 * View, filter, and manage all leads.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { Lead, LeadStatus, LeadSource } from '@/types/lead';
import { calculateLeadAnalytics, downloadLeadsCSV } from '@/lib/leadAnalytics';
import styles from './LeadDashboard.module.css';

export interface LeadDashboardProps {
  leads: Lead[];
  onLeadUpdate?: (leadId: string, updates: Partial<Lead>) => Promise<void>;
  onLeadDelete?: (leadId: string) => Promise<void>;
  onBulkAction?: (leadIds: string[], action: string) => Promise<void>;
}

const LeadDashboard: React.FC<LeadDashboardProps> = ({
  leads: initialLeads,
  onLeadUpdate,
  onLeadDelete,
  onBulkAction,
}) => {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>(initialLeads);
  const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<{
    status?: LeadStatus;
    source?: LeadSource;
    projectId?: string;
    search?: string;
  }>({});
  const [analytics] = useState(() => calculateLeadAnalytics(initialLeads));

  useEffect(() => {
    let filtered = leads;

    if (filters.status) {
      filtered = filtered.filter(lead => lead.status === filters.status);
    }

    if (filters.source) {
      filtered = filtered.filter(lead => lead.source === filters.source);
    }

    if (filters.projectId) {
      filtered = filtered.filter(lead => lead.projectId === filters.projectId);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchLower) ||
        lead.phone.includes(searchLower) ||
        lead.email?.toLowerCase().includes(searchLower)
      );
    }

    setFilteredLeads(filtered);
  }, [leads, filters]);

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    if (onLeadUpdate) {
      await onLeadUpdate(leadId, { status: newStatus });
    }
    setLeads(prev => prev.map(lead =>
      lead.id === leadId ? { ...lead, status: newStatus } : lead
    ));
  };

  const handleSelectLead = (leadId: string) => {
    setSelectedLeads(prev => {
      const newSet = new Set(prev);
      if (newSet.has(leadId)) {
        newSet.delete(leadId);
      } else {
        newSet.add(leadId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedLeads.size === filteredLeads.length) {
      setSelectedLeads(new Set());
    } else {
      setSelectedLeads(new Set(filteredLeads.map(l => l.id)));
    }
  };

  const handleBulkAction = async (action: string) => {
    if (selectedLeads.size === 0) return;

    if (onBulkAction) {
      await onBulkAction(Array.from(selectedLeads), action);
    }

    if (action === 'delete' && onLeadDelete) {
      for (const leadId of selectedLeads) {
        await onLeadDelete(leadId);
      }
      setLeads(prev => prev.filter(lead => !selectedLeads.has(lead.id)));
      setSelectedLeads(new Set());
    }
  };

  const handleExport = () => {
    downloadLeadsCSV(filteredLeads, `leads_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className={styles.dashboard}>
      {/* Analytics Summary */}
      <div className={styles.analyticsGrid}>
        <div className={styles.statCard}>
          <h3>Total Leads</h3>
          <p className={styles.statValue}>{analytics.totalLeads}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Conversion Rate</h3>
          <p className={styles.statValue}>{analytics.conversionRate.toFixed(1)}%</p>
        </div>
        <div className={styles.statCard}>
          <h3>Avg Lead Score</h3>
          <p className={styles.statValue}>{analytics.averageLeadScore.toFixed(0)}</p>
        </div>
        <div className={styles.statCard}>
          <h3>New Leads</h3>
          <p className={styles.statValue}>{analytics.leadsByStatus.new}</p>
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search leads..."
          value={filters.search || ''}
          onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          className={styles.searchInput}
        />
        <select
          value={filters.status || ''}
          onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value as LeadStatus || undefined }))}
          className={styles.filterSelect}
        >
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="converted">Converted</option>
          <option value="lost">Lost</option>
        </select>
        <select
          value={filters.source || ''}
          onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value as LeadSource || undefined }))}
          className={styles.filterSelect}
        >
          <option value="">All Sources</option>
          <option value="project_page">Project Page</option>
          <option value="property_type_page">Property Type</option>
          <option value="location_page">Location</option>
          <option value="google_search">Google Search</option>
        </select>
        <button onClick={handleExport} className={styles.exportButton}>
          Export CSV
        </button>
      </div>

      {/* Bulk Actions */}
      {selectedLeads.size > 0 && (
        <div className={styles.bulkActions}>
          <span>{selectedLeads.size} selected</span>
          <button onClick={() => handleBulkAction('email')} className={styles.bulkButton}>
            Send Email
          </button>
          <button onClick={() => handleBulkAction('whatsapp')} className={styles.bulkButton}>
            Send WhatsApp
          </button>
          <button onClick={() => handleBulkAction('assign')} className={styles.bulkButton}>
            Assign
          </button>
          <button onClick={() => handleBulkAction('delete')} className={styles.bulkButtonDanger}>
            Delete
          </button>
        </div>
      )}

      {/* Leads Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedLeads.size === filteredLeads.length && filteredLeads.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Name</th>
              <th>Contact</th>
              <th>Source</th>
              <th>Project</th>
              <th>Status</th>
              <th>Score</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedLeads.has(lead.id)}
                    onChange={() => handleSelectLead(lead.id)}
                  />
                </td>
                <td>{lead.name}</td>
                <td>
                  <div>{lead.phone}</div>
                  {lead.email && <div className={styles.email}>{lead.email}</div>}
                </td>
                <td>
                  <span className={styles.badge}>{lead.source}</span>
                </td>
                <td>{lead.projectId || '-'}</td>
                <td>
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                    className={styles.statusSelect}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                    <option value="nurturing">Nurturing</option>
                  </select>
                </td>
                <td>
                  <span className={styles.score}>{lead.score || 0}</span>
                </td>
                <td>{new Date(lead.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className={styles.actionButton}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredLeads.length === 0 && (
        <div className={styles.emptyState}>
          <p>No leads found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

export default LeadDashboard;

