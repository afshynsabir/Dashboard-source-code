import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { sentimentOverTime } from '../data/mockData';

/**
 * SentimentLineChart component displays sentiment scores over time
 * X-axis: Dates, Y-axis: Sentiment score (-1 to +1)
 */
const SentimentLineChart = () => {
  // Format date for better display
  const formattedData = sentimentOverTime.map(item => ({
    ...item,
    displayDate: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));

  return (
    <div className="chart-container">
      <h3>Sentiment Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="displayDate" />
          <YAxis domain={[-1, 1]} />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="sentiment" 
            stroke="#8884d8" 
            strokeWidth={2}
            dot={{ fill: '#8884d8' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentLineChart;
