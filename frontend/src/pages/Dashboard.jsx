import { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
    // Refresh every 30 seconds
    const interval = setInterval(fetchAnalytics, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics/summary');
      setSummary(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      // Set default empty data to prevent crashes
      setSummary({
        today: {},
        allTime: {},
        recentContacts: [],
        popularProducts: [],
        pageViews: {}
      });
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="container">
          <div className="loading">Loading analytics...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <section className="dashboard-header">
        <div className="container">
          <h1>📊 Analytics Dashboard</h1>
          <p>Track your website performance and customer interactions</p>
        </div>
      </section>

      <section className="dashboard-content">
        <div className="container">
          {/* Today's Stats */}
          <div className="stats-section">
            <h2>📅 Today's Activity</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👁️</div>
                <div className="stat-info">
                  <h3>{summary?.today?.page_view || 0}</h3>
                  <p>Page Views</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📦</div>
                <div className="stat-info">
                  <h3>{summary?.today?.product_view || 0}</h3>
                  <p>Product Views</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💬</div>
                <div className="stat-info">
                  <h3>{summary?.today?.contact_submit || 0}</h3>
                  <p>Contact Forms</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📞</div>
                <div className="stat-info">
                  <h3>{summary?.today?.phone_click || 0}</h3>
                  <p>Phone Clicks</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💚</div>
                <div className="stat-info">
                  <h3>{summary?.today?.whatsapp_click || 0}</h3>
                  <p>WhatsApp Clicks</p>
                </div>
              </div>
            </div>
          </div>

          {/* All Time Stats */}
          <div className="stats-section">
            <h2>🌐 All Time Statistics</h2>
            <div className="stats-grid">
              <div className="stat-card all-time">
                <div className="stat-icon">👁️</div>
                <div className="stat-info">
                  <h3>{summary?.allTime?.page_view || 0}</h3>
                  <p>Total Page Views</p>
                </div>
              </div>
              <div className="stat-card all-time">
                <div className="stat-icon">📦</div>
                <div className="stat-info">
                  <h3>{summary?.allTime?.product_view || 0}</h3>
                  <p>Total Product Views</p>
                </div>
              </div>
              <div className="stat-card all-time">
                <div className="stat-icon">💬</div>
                <div className="stat-info">
                  <h3>{summary?.allTime?.contact_submit || 0}</h3>
                  <p>Total Contacts</p>
                </div>
              </div>
              <div className="stat-card all-time">
                <div className="stat-icon">📞</div>
                <div className="stat-info">
                  <h3>{summary?.allTime?.phone_click || 0}</h3>
                  <p>Total Phone Clicks</p>
                </div>
              </div>
              <div className="stat-card all-time">
                <div className="stat-icon">💚</div>
                <div className="stat-info">
                  <h3>{summary?.allTime?.whatsapp_click || 0}</h3>
                  <p>Total WhatsApp Clicks</p>
                </div>
              </div>
            </div>
          </div>

          {/* Page Views Breakdown */}
          <div className="stats-section">
            <h2>📄 Page Views Breakdown</h2>
            <div className="page-views-list">
              {summary?.pageViews && Object.entries(summary.pageViews).length > 0 ? (
                Object.entries(summary.pageViews).map(([page, count]) => (
                  <div key={page} className="page-view-item">
                    <span className="page-name">{page}</span>
                    <span className="page-count">{count} views</span>
                  </div>
                ))
              ) : (
                <p className="no-data">No page views yet</p>
              )}
            </div>
          </div>

          {/* Recent Contacts */}
          <div className="stats-section">
            <h2>📨 Recent Contact Submissions</h2>
            <div className="contacts-list">
              {summary?.recentContacts?.length > 0 ? (
                summary.recentContacts.map((contact, index) => (
                  <div key={index} className="contact-item">
                    <div className="contact-info">
                      <h4>{contact.metadata?.name || 'Anonymous'}</h4>
                      <p>Event Type: {contact.metadata?.eventType || 'Not specified'}</p>
                      <p>Event Date: {contact.metadata?.eventDate || 'Not specified'}</p>
                    </div>
                    <div className="contact-time">
                      {new Date(contact.time).toLocaleString()}
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-data">No contacts yet</p>
              )}
            </div>
          </div>

          {/* Popular Products */}
          <div className="stats-section">
            <h2>🔥 Most Viewed Products</h2>
            <div className="products-list">
              {summary?.popularProducts?.length > 0 ? (
                summary.popularProducts.map((product, index) => (
                  <div key={index} className="product-item">
                    <span className="product-rank">#{index + 1}</span>
                    <span className="product-name">{product.name || 'Unknown Product'}</span>
                    <span className="product-views">{product.count} views</span>
                  </div>
                ))
              ) : (
                <p className="no-data">No product views yet</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;