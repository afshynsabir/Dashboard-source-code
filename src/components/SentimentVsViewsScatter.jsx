import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { sentimentVsViews } from '../data/mockData';

/**
 * SentimentVsViewsScatter component displays relationship between sentiment and view counts
 * X-axis: View count, Y-axis: Sentiment score
 * Enhanced with engagement rate visualization
 */
const SentimentVsViewsScatter = () => {
  // Custom tooltip to show video details
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e2e8f0',
          padding: '12px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          minWidth: '200px'
        }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 'bold', fontSize: '14px' }}>
            {data.title}
          </p>
          <div style={{ fontSize: '12px', lineHeight: '1.4' }}>
            <p style={{ margin: '4px 0', color: '#64748b' }}>
              <strong>Views:</strong> {data.views.toLocaleString()}
            </p>
            <p style={{ margin: '4px 0', color: '#64748b' }}>
              <strong>Sentiment:</strong> {data.sentiment.toFixed(2)}
            </p>
            <p style={{ margin: '4px 0', color: '#64748b' }}>
              <strong>Engagement:</strong> {data.engagement}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Color based on sentiment with better color scheme
  const getSentimentColor = (sentiment) => {
    if (sentiment > 0.5) return '#10b981'; // Strong positive - green
    if (sentiment > 0.1) return '#3b82f6'; // Mild positive - blue
    if (sentiment > -0.1) return '#6b7280'; // Neutral - gray
    if (sentiment > -0.5) return '#f59e0b'; // Mild negative - orange
    return '#ef4444'; // Strong negative - red
  };

  // Size based on engagement rate
  const getPointSize = (engagement) => {
    const minSize = 60;
    const maxSize = 200;
    const normalized = engagement / 100;
    return minSize + (maxSize - minSize) * normalized;
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Sentiment vs Views Analysis</h3>
        <div className="chart-info">
          <span className="info-text">Bubble size represents engagement rate</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            type="number" 
            dataKey="views" 
            name="Views"
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            label={{ value: 'View Count (thousands)', position: 'insideBottom', offset: -10 }}
            stroke="#64748b"
          />
          <YAxis 
            type="number" 
            dataKey="sentiment" 
            name="Sentiment"
            domain={[-1, 1]}
            label={{ value: 'Sentiment Score', angle: -90, position: 'insideLeft' }}
            stroke="#64748b"
          />
          <Tooltip content={<CustomTooltip />} />
          <Scatter 
            name="Videos" 
            data={sentimentVsViews} 
            fill="#8884d8"
          >
            {sentimentVsViews.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={getSentimentColor(entry.sentiment)}
                size={getPointSize(entry.engagement)}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentVsViewsScatter;
