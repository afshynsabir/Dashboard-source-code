import React from 'react';
import { contextMetrics, sentimentMetrics, intentMetrics } from '../data/mockData';

/**
 * Dynamic MetricsCards component
 * Shows different metrics based on selected analysis tab
 */
const MetricsCards = ({ activeAnalysis }) => {
  const getMetricsForAnalysis = () => {
    switch (activeAnalysis) {
      case 'context':
        return contextMetrics;
      case 'sentiment':
        return sentimentMetrics;
      case 'intent':
        return intentMetrics;
      default:
        return contextMetrics;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return '↑';
      case 'down':
        return '↓';
      default:
        return '→';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up':
        return '#10b981';
      case 'down':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const metrics = getMetricsForAnalysis();

  return (
    <div className="metrics-cards">
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-header">
              <span className="metric-icon">{metric.icon}</span>
              <span className="metric-title">{metric.title}</span>
            </div>
            
            <div className="metric-value">{metric.value}</div>
            
            <div className="metric-change" style={{ color: getTrendColor(metric.trend) }}>
              <span className="trend-icon">{getTrendIcon(metric.trend)}</span>
              <span className="change-text">{metric.change}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MetricsCards;
