// Mock data for different analysis types
// Context Analysis Data
export const contextCategories = [
  { name: 'Technology', value: 35, fill: '#3b82f6' },
  { name: 'Business', value: 25, fill: '#10b981' },
  { name: 'Education', value: 20, fill: '#f59e0b' },
  { name: 'Politics', value: 12, fill: '#ef4444' },
  { name: 'Social', value: 8, fill: '#8b5cf6' }
];

export const contextTrendsOverTime = [
  { date: '2024-01-01', Technology: 30, Business: 22, Education: 18, Politics: 15, Social: 10 },
  { date: '2024-01-15', Technology: 32, Business: 24, Education: 19, Politics: 14, Social: 9 },
  { date: '2024-02-01', Technology: 35, Business: 25, Education: 20, Politics: 12, Social: 8 },
  { date: '2024-02-15', Technology: 38, Business: 26, Education: 21, Politics: 10, Social: 7 },
  { date: '2024-03-01', Technology: 40, Business: 27, Education: 22, Politics: 8, Social: 6 },
  { date: '2024-03-15', Technology: 42, Business: 28, Education: 23, Politics: 7, Social: 5 }
];

export const contextVsEngagement = [
  { context: 'Technology', engagement: 85, views: 4500, category: 'Tech' },
  { context: 'Business', engagement: 72, views: 3200, category: 'Business' },
  { context: 'Education', engagement: 68, views: 2800, category: 'Education' },
  { context: 'Politics', engagement: 91, views: 5100, category: 'Politics' },
  { context: 'Social', engagement: 76, views: 2400, category: 'Social' },
  { context: 'Technology', engagement: 88, views: 4800, category: 'Tech' },
  { context: 'Business', engagement: 75, views: 3500, category: 'Business' },
  { context: 'Education', engagement: 70, views: 3000, category: 'Education' }
];

// Sentiment Analysis Data (reuse existing with enhancements)
export const sentimentDistribution = [
  { name: 'Positive', value: 45, fill: '#10b981' },
  { name: 'Negative', value: 25, fill: '#ef4444' },
  { name: 'Neutral', value: 30, fill: '#6b7280' }
];

export const sentimentTrendsOverTime = [
  { date: '2024-01-01', Positive: 40, Negative: 30, Neutral: 30 },
  { date: '2024-01-15', Positive: 42, Negative: 28, Neutral: 30 },
  { date: '2024-02-01', Positive: 45, Negative: 25, Neutral: 30 },
  { date: '2024-02-15', Positive: 48, Negative: 22, Neutral: 30 },
  { date: '2024-03-01', Positive: 50, Negative: 20, Neutral: 30 },
  { date: '2024-03-15', Positive: 52, Negative: 18, Neutral: 30 }
];

// Intent Analysis Data
export const intentDistribution = [
  { name: 'Threat', value: 35, fill: '#ef4444' },
  { name: 'Hate Speech', value: 25, fill: '#dc2626' },
  { name: 'Misinformation', value: 30, fill: '#f59e0b' },
  { name: 'Harassment', value: 10, fill: '#991b1b' }
];

export const intentHeatmapData = [
  { time: 'Morning', Threat: 20, HateSpeech: 15, Misinformation: 25, Harassment: 8 },
  { time: 'Afternoon', Threat: 35, HateSpeech: 28, Misinformation: 40, Harassment: 12 },
  { time: 'Evening', Threat: 45, HateSpeech: 35, Misinformation: 35, Harassment: 15 },
  { time: 'Night', Threat: 30, HateSpeech: 22, Misinformation: 20, Harassment: 10 }
];

export const intentComparisonData = [
  { category: 'Technology', Threat: 25, HateSpeech: 15, Misinformation: 35, Harassment: 8 },
  { category: 'Business', Threat: 20, HateSpeech: 10, Misinformation: 25, Harassment: 5 },
  { category: 'Education', Threat: 15, HateSpeech: 8, Misinformation: 20, Harassment: 3 },
  { category: 'Politics', Threat: 50, HateSpeech: 45, Misinformation: 40, Harassment: 25 },
  { category: 'Social', Threat: 30, HateSpeech: 25, Misinformation: 30, Harassment: 15 }
];

// Dynamic category filters based on analysis type
export const getDynamicCategories = (analysisType) => {
  switch (analysisType) {
    case 'context':
      return [
        { value: 'all', label: 'All Contexts' },
        { value: 'technology', label: 'Technology' },
        { value: 'business', label: 'Business' },
        { value: 'education', label: 'Education' },
        { value: 'politics', label: 'Politics' },
        { value: 'social', label: 'Social' }
      ];
    case 'sentiment':
      return [
        { value: 'all', label: 'All Sentiments' },
        { value: 'positive', label: 'Positive' },
        { value: 'negative', label: 'Negative' },
        { value: 'neutral', label: 'Neutral' }
      ];
    case 'intent':
      return [
        { value: 'all', label: 'All Intents' },
        { value: 'threat', label: 'Threat' },
        { value: 'hate-speech', label: 'Hate Speech' },
        { value: 'misinformation', label: 'Misinformation' },
        { value: 'harassment', label: 'Harassment' }
      ];
    default:
      return [
        { value: 'all', label: 'All Categories' },
        { value: 'tech', label: 'Technology' },
        { value: 'business', label: 'Business' },
        { value: 'education', label: 'Education' },
        { value: 'news', label: 'News' }
      ];
  }
};
