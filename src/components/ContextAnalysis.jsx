import React from 'react';
import { Treemap, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts';
import { contextCategories, contextTrendsOverTime, contextVsEngagement } from '../data/analysisData';

/**
 * ContextAnalysis component displays context-related visualizations
 * Treemap, Line Chart, and Scatter Plot for context analysis
 */
const ContextAnalysis = () => {
  // Custom colors for treemap
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Custom tooltip for scatter plot
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e2e8f0',
          padding: '12px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{data.context}</p>
          <p style={{ margin: '4px 0', fontSize: '12px', color: '#64748b' }}>
            Engagement: {data.engagement}%
          </p>
          <p style={{ margin: '4px 0', fontSize: '12px', color: '#64748b' }}>
            Views: {data.views.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  // Color based on engagement
  const getEngagementColor = (engagement) => {
    if (engagement > 80) return '#10b981';
    if (engagement > 60) return '#3b82f6';
    if (engagement > 40) return '#f59e0b';
    return '#ef4444';
  };

  // Format date for display
  const formatTrendsData = contextTrendsOverTime.map(item => ({
    ...item,
    displayDate: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));

  return (
    <div className="analysis-grid">
      {/* Treemap - Dominant Context Categories */}
      <div className="chart-container">
        <h3>Dominant Context Categories</h3>
        <ResponsiveContainer width="100%" height={300}>
          <Treemap
            data={[{ name: 'Context', children: contextCategories }]}
            dataKey="value"
            aspectRatio={4 / 3}
            stroke="#fff"
            fill="#8884d8"
          >
            {contextCategories.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />
            ))}
          </Treemap>
        </ResponsiveContainer>
      </div>

      {/* Line Chart - Context Trends Over Time */}
      <div className="chart-container">
        <h3>Context Trends Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatTrendsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="displayDate" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Technology" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="Business" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="Education" stroke="#f59e0b" strokeWidth={2} />
            <Line type="monotone" dataKey="Politics" stroke="#ef4444" strokeWidth={2} />
            <Line type="monotone" dataKey="Social" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Scatter Plot - Context vs Engagement */}
      <div className="chart-container full-width">
        <h3>Context vs Engagement</h3>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              type="category" 
              dataKey="context" 
              name="Context"
              label={{ value: 'Context Category', position: 'insideBottom', offset: -10 }}
            />
            <YAxis 
              type="number" 
              dataKey="engagement" 
              name="Engagement"
              domain={[0, 100]}
              label={{ value: 'Engagement Rate (%)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter name="Context Data" data={contextVsEngagement}>
              {contextVsEngagement.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getEngagementColor(entry.engagement)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ContextAnalysis;
