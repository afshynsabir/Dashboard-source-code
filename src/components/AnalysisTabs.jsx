import React from 'react';

/**
 * AnalysisTabs component provides tab navigation for different analysis types
 * Context Analysis, Sentiment Analysis, Intent Analysis
 */
const AnalysisTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'context', label: 'Context Analysis', icon: '📊' },
    { id: 'sentiment', label: 'Sentiment Analysis', icon: '😊' },
    { id: 'intent', label: 'Intent Analysis', icon: '🎯' }
  ];

  return (
    <div className="analysis-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`analysis-tab ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
          <span className="tab-label">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default AnalysisTabs;
