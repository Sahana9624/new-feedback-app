import React, { useState, useEffect } from 'react';
import './AgricultureLanding.css';

const AgricultureLanding = () => {
  const [feedbackEntries, setFeedbackEntries] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });

  // Load from localStorage on component mount
  useEffect(() => {
    const stored = localStorage.getItem('agri_feedback_app');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFeedbackEntries(parsed);
      } catch (e) {
        setFeedbackEntries([]);
      }
    } else {
      // Sample data
      const sampleData = [
        {
          id: Date.now() + 101,
          name: "Savitri Ben (Organic Farmer, Rajasthan)",
          message: "Using traditional millets saved our income during drought. Govt should promote millet-based PDS.",
          timestamp: new Date(Date.now() - 86400000).toLocaleString()
        },
        {
          id: Date.now() + 102,
          name: "Kisan Helpline Volunteer",
          message: "Soil health cards need regular updates. Many farmers lack access to labs. Let's create mobile soil testing vans.",
          timestamp: new Date(Date.now() - 172800000).toLocaleString()
        }
      ];
      setFeedbackEntries(sampleData);
      localStorage.setItem('agri_feedback_app', JSON.stringify(sampleData));
    }
  }, []);

  // Save to localStorage whenever feedbackEntries changes
  useEffect(() => {
    if (feedbackEntries.length > 0) {
      localStorage.setItem('agri_feedback_app', JSON.stringify(feedbackEntries));
    }
  }, [feedbackEntries]);

  const getCurrentTimestamp = () => {
    const now = new Date();
    return now.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id === 'feedbackName' ? 'name' : 'message']: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      alert("🌱 Please share your name and your valuable feedback!");
      return;
    }

    const newEntry = {
      id: Date.now(),
      name: formData.name.trim(),
      message: formData.message.trim(),
      timestamp: getCurrentTimestamp()
    };

    setFeedbackEntries(prev => [newEntry, ...prev]);
    setFormData({ name: '', message: '' });
  };

  const deleteFeedback = (id) => {
    setFeedbackEntries(prev => prev.filter(entry => entry.id !== id));
  };

  return (
    <div className="site-wrapper">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-seedling" style={{ marginRight: '6px' }}></i> #SowChangeNow
          </div>
          <h1>Nourishing <span className="hero-highlight">Tomorrow's Harvest</span><br /> Amidst Climate Shifts</h1>
          <p className="hero-description">
            From erratic monsoons to soil degradation — Indian farmers face unprecedented challenges.
            <strong> AgriVoice</strong> bridges the gap between rural wisdom and collective solutions.
            Share your insights, field stories, or suggestions below.
          </p>
          <div className="hero-stats">
            <div className="stat"><i className="fas fa-tractor"></i><span>68M+</span> small farms</div>
            <div className="stat"><i className="fas fa-cloud-rain"></i><span>34%</span> rainfall deficit</div>
            <div className="stat"><i className="fas fa-leaf"></i><span>120+</span> agro-eco zones</div>
          </div>
        </div>
        <div className="hero-image">
          <svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '320px' }}>
            <path fill="#c6dd9a" d="M30,160 L270,160 L250,200 L50,200 Z" />
            <path fill="#9cba6e" d="M80,160 L220,160 L200,200 L100,200 Z" />
            <circle fill="#F4D03F" cx="150" cy="100" r="28" />
            <path fill="#D35400" d="M150,72 L157,88 L174,88 L160,98 L165,114 L150,104 L135,114 L140,98 L126,88 L143,88 Z" />
            <rect fill="#AB7B4C" x="142" y="114" width="16" height="30" rx="3" />
            <path fill="#E6B17E" d="M40,150 L260,150 L270,160 L30,160 Z" />
            <path stroke="#6B4C2A" strokeWidth="2" fill="none" d="M70,130 L85,115 M100,120 L110,108 M190,115 L205,125 M225,118 L240,125" />
            <path fill="#F5CBA7" d="M50,135 L60,115 L70,130 L80,110 L90,130 L100,115 L110,130 L120,118 L130,135 L50,135Z" opacity="0.9" />
          </svg>
        </div>
      </div>

      {/* Challenge Cards */}
      <div className="challenge-section">
        <h2 className="section-title">🌾 Current Agricultural Reality</h2>
        <div className="cards-grid">
          <div className="info-card">
            <div className="info-icon"><i className="fas fa-temperature-high"></i></div>
            <h3>Heat Stress</h3>
            <p>Rising temperatures threaten wheat & pulses; adaptive strategies needed now.</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fas fa-water"></i></div>
            <h3>Water Scarcity</h3>
            <p>Groundwater depletion in 78% of districts — micro-irrigation can help.</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fas fa-chart-line"></i></div>
            <h3>Market Volatility</h3>
            <p>Price crashes & input costs: unite for policy voices & cooperative models.</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><i className="fas fa-hand-holding-heart"></i></div>
            <h3>Soil Revival</h3>
            <p>Organic farming & natural composting: farmers lead the change.</p>
          </div>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="feedback-showcase">
        <div className="feedback-header">
          <h2><i className="fas fa-comment-dots"></i> Farmers' & Supporters' Voice</h2>
          <p>Your feedback helps shape sustainable policies, innovative tools, and community resilience.</p>
        </div>
        <div className="feedback-app-container">
          {/* Form */}
          <div className="form-card">
            <h3><i className="fas fa-pen-alt"></i> Share your perspective</h3>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label><i className="far fa-user"></i> Your name / village / organization</label>
                <input
                  type="text"
                  id="feedbackName"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Ramesh from Punjab, or Jane Doe"
                />
              </div>
              <div className="input-group">
                <label><i className="far fa-comment"></i> What's on your mind about agriculture?</label>
                <textarea
                  id="feedbackMessage"
                  rows="3"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your insights, challenges, solutions, or encouragement..."
                ></textarea>
              </div>
              <button type="submit" className="btn-submit">
                <i className="fas fa-seedling"></i> Submit feedback
              </button>
            </form>
            <p style={{ fontSize: '0.7rem', marginTop: '0.8rem', color: '#7b6236', textAlign: 'center' }}>
              Every voice matters — we'll share insights with agri-networks.
            </p>
          </div>

          {/* Entries List */}
          <div className="entries-card">
            <div className="entries-header">
              <h3><i className="fas fa-list-ul"></i> Feedback entries</h3>
              <span className="count-badge">{feedbackEntries.length} {feedbackEntries.length === 1 ? 'entry' : 'entries'}</span>
            </div>
            <div className="feedback-list">
              {feedbackEntries.length === 0 ? (
                <div className="empty-message">
                  <i className="fas fa-leaf"></i> No feedback yet. Start the conversation!
                </div>
              ) : (
                feedbackEntries.map(entry => (
                  <div key={entry.id} className="feedback-item">
                    <div className="feedback-name">
                      <span><i className="fas fa-user-astronaut"></i> {entry.name}</span>
                      <span className="feedback-date"><i className="far fa-clock"></i> {entry.timestamp}</span>
                    </div>
                    <div className="feedback-text">💬 {entry.message}</div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
                      <button className="delete-feedback" onClick={() => deleteFeedback(entry.id)}>
                        <i className="fas fa-trash-alt"></i> Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-note">
        <i className="fas fa-globe-asia"></i> AgriVoice — Cultivating resilience through shared wisdom | Supported by smallholder collectives
      </div>
    </div>
  );
};

export default AgricultureLanding;