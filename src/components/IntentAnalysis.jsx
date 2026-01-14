import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { intentDistribution, intentHeatmapData, intentComparisonData } from '../data/analysisData';

/**
 * IntentAnalysis component displays intent-related visualizations
 * Pie Chart, Heatmap (simulated with BarChart), and Stacked Bar Chart
 */
const IntentAnalysis = () => {
  // Custom label for pie chart
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="14"
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Transform heatmap data for bar chart visualization
  const heatmapDataForBar = intentHeatmapData.flatMap(time => 
    ['Threat', 'HateSpeech', 'Misinformation', 'Harassment'].map(intent => ({
      time: time.time,
      intent,
      intensity: time[intent] || 0
    }))
  );

  return (
    <div className="analysis-grid">
      {/* Pie Chart - Intent Distribution */}
      <div className="chart-container">
        <h3>Intent Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={intentDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {intentDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Heatmap (simulated with BarChart) - Intent Intensity Across Time */}
      <div className="chart-container">
        <h3>Intent Intensity Across Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={heatmapDataForBar}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="intensity" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stacked Bar Chart - Intent Comparison */}
      <div className="chart-container full-width">
        <h3>Intent Comparison by Category</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={intentComparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Threat" stackId="a" fill="#ef4444" />
            <Bar dataKey="HateSpeech" stackId="a" fill="#dc2626" />
            <Bar dataKey="Misinformation" stackId="a" fill="#f59e0b" />
            <Bar dataKey="Harassment" stackId="a" fill="#991b1b" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default IntentAnalysis;
