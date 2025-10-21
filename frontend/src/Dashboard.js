import React, { useState, useEffect } from 'react';
import { BarChart3, Users, TrendingUp, Eye, ArrowLeft } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

function Dashboard({ onBack, token }) {
  const [analytics, setAnalytics] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch analytics
      const analyticsRes = await fetch(`${BACKEND_URL}/api/analytics`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const analyticsData = await analyticsRes.json();
      setAnalytics(analyticsData);

      // Fetch leads
      const leadsRes = await fetch(`${BACKEND_URL}/api/leads`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const leadsData = await leadsRes.json();
      setLeads(leadsData.leads || []);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-sky flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-sky">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="glass-white p-3 rounded-xl hover:shadow-lg transition"
              data-testid="dashboard-back-btn"
            >
              <ArrowLeft className="w-6 h-6 text-midnight-blue" />
            </button>
            <h1 className="text-4xl font-poppins font-bold text-midnight-blue">Analytics Dashboard</h1>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="glass-white rounded-2xl p-6 hover:shadow-xl transition" data-testid="stat-taps">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10 text-sky-blue" />
              <span className="text-3xl font-bold text-midnight-blue">{analytics?.total_taps || 0}</span>
            </div>
            <p className="text-midnight-blue/70 font-semibold">Total Taps</p>
          </div>

          <div className="glass-white rounded-2xl p-6 hover:shadow-xl transition" data-testid="stat-views">
            <div className="flex items-center justify-between mb-4">
              <Eye className="w-10 h-10 text-sky-blue" />
              <span className="text-3xl font-bold text-midnight-blue">{analytics?.total_views || 0}</span>
            </div>
            <p className="text-midnight-blue/70 font-semibold">Total Views</p>
          </div>

          <div className="glass-white rounded-2xl p-6 hover:shadow-xl transition" data-testid="stat-leads">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-sky-blue" />
              <span className="text-3xl font-bold text-midnight-blue">{analytics?.total_leads || 0}</span>
            </div>
            <p className="text-midnight-blue/70 font-semibold">Total Leads</p>
          </div>

          <div className="glass-white rounded-2xl p-6 hover:shadow-xl transition" data-testid="stat-conversion">
            <div className="flex items-center justify-between mb-4">
              <BarChart3 className="w-10 h-10 text-sky-blue" />
              <span className="text-3xl font-bold text-midnight-blue">{analytics?.conversion_rate || 0}%</span>
            </div>
            <p className="text-midnight-blue/70 font-semibold">Conversion Rate</p>
          </div>
        </div>

        {/* Leads by Interest */}
        <div className="glass-white rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-midnight-blue mb-6">Leads by Plan Interest</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(analytics?.leads_by_interest || {}).map(([plan, count]) => (
              <div key={plan} className="glass-blue rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-sky-blue mb-2">{count}</p>
                <p className="text-midnight-blue font-semibold">{plan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="glass-white rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-midnight-blue mb-6">Recent Leads</h2>
          <div className="space-y-4">
            {leads.slice(0, 10).map((lead, idx) => (
              <div
                key={lead.id}
                className="glass-blue rounded-xl p-6 hover:shadow-lg transition"
                data-testid={`lead-${idx}`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-xl font-bold text-midnight-blue">{lead.name}</h3>
                    <p className="text-midnight-blue/70">{lead.email} • {lead.phone}</p>
                    {lead.company && (
                      <p className="text-midnight-blue/60 text-sm">{lead.company}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="bg-sky-blue text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {lead.interest}
                    </span>
                    <p className="text-midnight-blue/60 text-sm mt-2">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
