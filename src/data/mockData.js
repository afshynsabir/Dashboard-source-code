// Mock data for YouTube video analysis dashboard
// This file contains dummy data for all visualizations

export const sentimentDistribution = [
  { name: 'Positive', value: 45, fill: '#10b981' },
  { name: 'Negative', value: 25, fill: '#ef4444' },
  { name: 'Neutral', value: 30, fill: '#6b7280' }
];

export const sentimentOverTime = [
  { date: '2024-01-01', sentiment: 0.2, videos: 45 },
  { date: '2024-01-15', sentiment: 0.35, videos: 52 },
  { date: '2024-02-01', sentiment: 0.15, videos: 38 },
  { date: '2024-02-15', sentiment: -0.1, videos: 41 },
  { date: '2024-03-01', sentiment: 0.4, videos: 58 },
  { date: '2024-03-15', sentiment: 0.3, videos: 63 },
  { date: '2024-04-01', sentiment: 0.25, videos: 55 },
  { date: '2024-04-15', sentiment: 0.45, videos: 67 },
  { date: '2024-05-01', sentiment: 0.5, videos: 72 },
  { date: '2024-05-15', sentiment: 0.35, videos: 61 }
];

export const topicWords = [
  { text: 'AI', value: 64, trend: 'up', change: '+12%' },
  { text: 'Jobs', value: 52, trend: 'up', change: '+8%' },
  { text: 'Automation', value: 48, trend: 'down', change: '-3%' },
  { text: 'Future', value: 45, trend: 'up', change: '+5%' },
  { text: 'Technology', value: 42, trend: 'stable', change: '0%' },
  { text: 'Machine Learning', value: 38, trend: 'up', change: '+7%' },
  { text: 'Robotics', value: 35, trend: 'up', change: '+4%' },
  { text: 'Innovation', value: 32, trend: 'down', change: '-2%' },
  { text: 'Digital', value: 30, trend: 'up', change: '+6%' },
  { text: 'Data', value: 28, trend: 'stable', change: '0%' },
  { text: 'Software', value: 25, trend: 'up', change: '+3%' },
  { text: 'Programming', value: 22, trend: 'down', change: '-1%' },
  { text: 'Cloud', value: 20, trend: 'up', change: '+2%' },
  { text: 'Security', value: 18, trend: 'up', change: '+1%' },
  { text: 'Network', value: 15, trend: 'stable', change: '0%' }
];

export const intentCategories = [
  { name: 'Informational', value: 35, fill: '#3b82f6' },
  { name: 'Educational', value: 30, fill: '#8b5cf6' },
  { name: 'Fear-Inducing', value: 20, fill: '#f59e0b' },
  { name: 'Promotional', value: 15, fill: '#ec4899' }
];

export const sentimentVsViews = [
  { views: 1000, sentiment: 0.8, title: 'AI Revolution', engagement: 85 },
  { views: 2500, sentiment: 0.6, title: 'Future of Work', engagement: 72 },
  { views: 800, sentiment: -0.3, title: 'Job Market Crisis', engagement: 91 },
  { views: 3200, sentiment: 0.4, title: 'Tech Innovation', engagement: 68 },
  { views: 1500, sentiment: 0.7, title: 'Machine Learning Basics', engagement: 78 },
  { views: 900, sentiment: -0.5, title: 'Automation Threats', engagement: 88 },
  { views: 2800, sentiment: 0.3, title: 'Digital Transformation', engagement: 65 },
  { views: 1200, sentiment: 0.9, title: 'AI Opportunities', engagement: 82 },
  { views: 600, sentiment: -0.7, title: 'Tech Unemployment', engagement: 94 },
  { views: 2000, sentiment: 0.5, title: 'Cloud Computing', engagement: 70 },
  { views: 1700, sentiment: 0.2, title: 'Data Science', engagement: 75 },
  { views: 1100, sentiment: -0.2, title: 'Privacy Concerns', engagement: 83 },
  { views: 3500, sentiment: 0.6, title: 'Robotics Future', engagement: 69 },
  { views: 750, sentiment: -0.4, title: 'Digital Divide', engagement: 89 },
  { views: 2300, sentiment: 0.8, title: 'Innovation Hub', engagement: 73 }
];

// Key metrics for different analysis types
export const contextMetrics = [
  {
    title: 'Videos Analyzed',
    value: '1,234',
    change: '+8.2%',
    trend: 'up',
    icon: '📊'
  },
  {
    title: 'Categories Found',
    value: '5',
    change: '+0',
    trend: 'stable',
    icon: '🏷️'
  },
  {
    title: 'Accuracy Rate',
    value: '96.3%',
    change: '+1.8%',
    trend: 'up',
    icon: '✅'
  },
  {
    title: 'Processing Speed',
    value: '2.1s',
    change: '-0.3s',
    trend: 'up',
    icon: '⚡'
  }
];

export const sentimentMetrics = [
  {
    title: 'Comments Analyzed',
    value: '45.2K',
    change: '+18.3%',
    trend: 'up',
    icon: '💬'
  },
  {
    title: 'Positive Rate',
    value: '68.4%',
    change: '+5.2%',
    trend: 'up',
    icon: '😊'
  },
  {
    title: 'Negative Rate',
    value: '12.7%',
    change: '-3.1%',
    trend: 'down',
    icon: '😔'
  },
  {
    title: 'Neutral Rate',
    value: '18.9%',
    change: '-2.1%',
    trend: 'down',
    icon: '😐'
  }
];

export const intentMetrics = [
  {
    title: 'Threats Detected',
    value: '342',
    change: '+12.5%',
    trend: 'up',
    icon: '⚠️'
  },
  {
    title: 'Hate Speech',
    value: '128',
    change: '+8.3%',
    trend: 'up',
    icon: '🚫'
  },
  {
    title: 'Misinformation',
    value: '256',
    change: '+15.7%',
    trend: 'up',
    icon: '📰'
  },
  {
    title: 'Harassment',
    value: '89',
    change: '+6.2%',
    trend: 'up',
    icon: '🚨'
  }
];

// Default metrics for fallback
export const keyMetrics = contextMetrics;

// Time filter options
export const timeFilters = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
  { value: '1y', label: 'Last Year' },
  { value: 'all', label: 'All Time' }
];

// Category filters
export const categoryFilters = [
  { value: 'all', label: 'All Categories' },
  { value: 'tech', label: 'Technology' },
  { value: 'business', label: 'Business' },
  { value: 'education', label: 'Education' },
  { value: 'news', label: 'News' }
];
