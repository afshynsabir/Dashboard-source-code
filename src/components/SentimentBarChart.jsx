import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { sentimentDistribution } from '../data/mockData';

/**
 * SentimentBarChart component displays the distribution of sentiment categories
 * Shows Positive, Negative, and Neutral sentiment counts
 */
const SentimentBarChart = () => {
  return (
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
  );
};

export default SentimentBarChart;
