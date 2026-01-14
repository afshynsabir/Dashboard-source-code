import React, { useState } from 'react';
import './styles/dashboard.css';

// Import analysis components
import AnalysisTabs from './components/AnalysisTabs';
import AnalysisViewToggle from './components/AnalysisViewToggle';
import ContextAnalysis from './components/ContextAnalysis';
import SentimentAnalysis from './components/SentimentAnalysis';
import IntentAnalysis from './components/IntentAnalysis';
import SentenceAnalysis from './components/SentenceAnalysis';
import CommentsAnalysis from './components/CommentsAnalysis';

// Import existing components
import MetricsCards from './components/MetricsCards';
import FilterBar from './components/FilterBar';

/**
 * Main App component for YouTube Analysis Dashboard
 * Enhanced with tab-based analysis switching, dynamic categories, date range, and detailed text analysis
 */
function App() {
  const [activeAnalysis, setActiveAnalysis] = useState('context');
  const [viewMode, setViewMode] = useState('charts');
  const [filters, setFilters] = useState({
    time: '30d',
    category: 'all',
    analysis: 'context',
    useDateRange: false,
    dateRange: null
  });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    console.log('Filters changed:', newFilters);
  };

  const renderAnalysisContent = () => {
    switch (viewMode) {
      case 'charts':
        switch (activeAnalysis) {
          case 'context':
            return <ContextAnalysis />;
          case 'sentiment':
            return <SentimentAnalysis />;
          case 'intent':
            return <IntentAnalysis />;
          default:
            return <ContextAnalysis />;
        }
      case 'sentences':
        return <SentenceAnalysis analysisType={activeAnalysis} />;
      case 'comments':
        // Only show CommentsAnalysis for sentiment and intent tabs
        if (activeAnalysis === 'context') {
          return <div className="no-comments-message">
            <h3>Comments Analysis Not Available</h3>
            <p>Comments analysis is only available for Sentiment and Intent Analysis tabs.</p>
            <p>Please switch to Sentiment Analysis or Intent Analysis to view comment-level insights.</p>
          </div>;
        }
        return <CommentsAnalysis analysisType={activeAnalysis} />;
      default:
        return <ContextAnalysis />;
    }
  };

  return (
    <div className="dashboard">
      {/* Header Section */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-text">
            <h1 className="dashboard-title">YouTube Video Analysis Dashboard</h1>
            <p className="dashboard-subtitle">
              Real-time insights into video sentiment, context, and intent analysis
            </p>
          </div>
          <div className="header-status">
            <span className="status-indicator online"></span>
            <span className="status-text">Live Data</span>
          </div>
        </div>
      </header>

      {/* Analysis Tabs */}
      <section className="analysis-tabs-section">
        <AnalysisTabs activeTab={activeAnalysis} onTabChange={setActiveAnalysis} />
      </section>

      {/* Filter Bar */}
      <section className="filter-section">
        <FilterBar onFilterChange={handleFilterChange} activeAnalysis={activeAnalysis} />
      </section>

      {/* Key Metrics */}
      <section className="metrics-section">
        <MetricsCards activeAnalysis={activeAnalysis} />
      </section>

      {/* View Toggle */}
      <section className="view-toggle-section">
        <AnalysisViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
      </section>

      {/* Analysis Content */}
      <main className="analysis-content">
        {renderAnalysisContent()}
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p className="footer-text">
            Last updated: {new Date().toLocaleString()}
          </p>
          <div className="footer-links">
            <span className="footer-link">Export Data</span>
            <span className="footer-link">Settings</span>
            <span className="footer-link">Help</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
