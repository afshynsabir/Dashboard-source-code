import React from 'react';
import { topicWords } from '../data/mockData';
import '../styles/dashboard.css';

/**
 * TopicWordCloud component displays dominant topics as a text-based visualization
 * Word size represents importance/frequency with trend indicators
 * Compatible with React 19 and fully offline
 */
const TopicWordCloud = () => {
  // Calculate font sizes based on word values
  const getFontSize = (value) => {
    const minSize = 14;
    const maxSize = 48;
    const minValue = Math.min(...topicWords.map(w => w.value));
    const maxValue = Math.max(...topicWords.map(w => w.value));
    
    const normalized = (value - minValue) / (maxValue - minValue);
    return minSize + (maxSize - minSize) * normalized;
  };

  // Get color based on word importance and trend
  const getColor = (word) => {
    if (word.trend === 'up') return '#10b981'; // Green for up
    if (word.trend === 'down') return '#ef4444'; // Red for down
    return '#6b7280'; // Gray for stable
  };

  // Get trend icon
  const getTrendIcon = (trend) => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Dominant Topics</h3>
        <div className="trend-legend">
          <span className="trend-item">
            <span className="trend-icon up">↑</span> Rising
          </span>
          <span className="trend-item">
            <span className="trend-icon down">↓</span> Falling
          </span>
          <span className="trend-item">
            <span className="trend-icon stable">→</span> Stable
          </span>
        </div>
      </div>
      <div className="word-cloud-container">
        {topicWords.map((word, index) => (
          <div
            key={word.text}
            className="word-cloud-item"
            style={{
              fontSize: `${getFontSize(word.value)}px`,
              color: getColor(word),
              fontWeight: word.value > 40 ? 'bold' : 'normal',
              margin: '8px',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              opacity: 0.8 + (word.value / 100) * 0.2
            }}
            title={`${word.text}: ${word.value} mentions (${word.change})`}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.1)';
              e.target.style.opacity = '1';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.opacity = 0.8 + (word.value / 100) * 0.2;
            }}
          >
            <span>{word.text}</span>
            <span className="word-change" style={{ fontSize: '12px', opacity: 0.7 }}>
              {getTrendIcon(word.trend)} {word.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopicWordCloud;
