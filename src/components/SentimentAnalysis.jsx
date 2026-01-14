import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { sentimentDistribution, sentimentTrendsOverTime } from '../data/analysisData';

/**
 * SentimentAnalysis component displays sentiment-related visualizations
 * Bar Chart and Line Chart for sentiment analysis
 */
const SentimentAnalysis = () => {
  // Format date for display
  const formatTrendsData = sentimentTrendsOverTime.map(item => ({
    ...item,
    displayDate: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));

  return (
    <div className="analysis-grid">
      {/* Bar Chart - Sentiment Distribution */}
      <div className="chart-container">
        <h3>Sentiment Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sentimentDistribution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart - Sentiment Trend Over Time */}
      <div className="chart-container">
        <h3>Sentiment Trend Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={formatTrendsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="displayDate" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Positive" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="Negative" stroke="#ef4444" strokeWidth={2} />
            <Line type="monotone" dataKey="Neutral" stroke="#6b7280" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentAnalysis;
