// Enhanced mock data with video transcriptions and comments
// Includes realistic examples for sentence-level and comment analysis

// Video transcription data with sentence-level analysis
import { 
  contextVsEngagement, 
  intentHeatmapData, 
  intentComparisonData 
} from './analysisData';
export const videoTranscriptions = {
  context: [
    {
      id: 'v1',
      videoId: 'dQw4w9WgXcQ',
      title: 'AI Revolution in Healthcare',
      sentences: [
        { 
          text: 'Artificial intelligence is transforming medical diagnosis with unprecedented accuracy.', 
          classification: 'educational', 
          timestamp: '00:15',
          color: '#3b82f6',
          confidence: 0.92
        },
        { 
          text: 'Machine learning algorithms can now detect cancer cells better than human radiologists.', 
          classification: 'educational', 
          timestamp: '00:45',
          color: '#3b82f6',
          confidence: 0.88
        },
        { 
          text: 'The healthcare industry is investing billions in AI research and development.', 
          classification: 'business', 
          timestamp: '01:20',
          color: '#10b981',
          confidence: 0.95
        },
        { 
          text: 'Political debates are ongoing about AI regulation in medicine.', 
          classification: 'political', 
          timestamp: '02:10',
          color: '#ef4444',
          confidence: 0.87
        },
        { 
          text: 'Social implications of AI in healthcare must be carefully considered.', 
          classification: 'social', 
          timestamp: '02:45',
          color: '#8b5cf6',
          confidence: 0.91
        },
        { 
          text: 'New technologies are emerging for personalized treatment plans.', 
          classification: 'technology', 
          timestamp: '03:15',
          color: '#f59e0b',
          confidence: 0.89
        },
        { 
          text: 'Educational institutions are updating their curricula to include AI studies.', 
          classification: 'educational', 
          timestamp: '03:50',
          color: '#3b82f6',
          confidence: 0.93
        },
        { 
          text: 'Business models are being disrupted by AI-powered solutions.', 
          classification: 'business', 
          timestamp: '04:25',
          color: '#10b981',
          confidence: 0.90
        },
        { 
          text: 'Technology companies are leading the innovation in medical AI.', 
          classification: 'technology', 
          timestamp: '05:00',
          color: '#f59e0b',
          confidence: 0.94
        },
        { 
          text: 'Social acceptance of AI in healthcare is growing steadily.', 
          classification: 'social', 
          timestamp: '05:35',
          color: '#8b5cf6',
          confidence: 0.86
        }
      ]
    },
    {
      id: 'v2',
      videoId: 'jNQXAC9IVRw',
      title: 'Climate Change Solutions',
      sentences: [
        { 
          text: 'Renewable energy technologies are becoming more efficient and affordable.', 
          classification: 'technology', 
          timestamp: '00:30',
          color: '#f59e0b',
          confidence: 0.91
        },
        { 
          text: 'Government policies are crucial for implementing green energy initiatives.', 
          classification: 'political', 
          timestamp: '01:15',
          color: '#ef4444',
          confidence: 0.88
        },
        { 
          text: 'Educational programs are raising awareness about environmental conservation.', 
          classification: 'educational', 
          timestamp: '02:00',
          color: '#3b82f6',
          confidence: 0.92
        },
        { 
          text: 'Business investments in sustainable practices are increasing.', 
          classification: 'business', 
          timestamp: '02:45',
          color: '#10b981',
          confidence: 0.89
        },
        { 
          text: 'Social movements are driving demand for climate action.', 
          classification: 'social', 
          timestamp: '03:30',
          color: '#8b5cf6',
          confidence: 0.87
        }
      ]
    }
  ],
  sentiment: [
    {
      id: 'v3',
      videoId: '9bZkp7q19f0',
      title: 'Customer Service Experiences',
      sentences: [
        { 
          text: 'The customer support team was incredibly helpful and resolved my issue quickly.', 
          classification: 'positive', 
          timestamp: '00:20',
          color: '#10b981',
          confidence: 0.94
        },
        { 
          text: 'I am extremely satisfied with the quality of service provided.', 
          classification: 'positive', 
          timestamp: '00:55',
          color: '#10b981',
          confidence: 0.96
        },
        { 
          text: 'The waiting time was unacceptable and the staff was rude.', 
          classification: 'negative', 
          timestamp: '01:30',
          color: '#ef4444',
          confidence: 0.91
        },
        { 
          text: 'Overall, the experience was neither good nor bad.', 
          classification: 'neutral', 
          timestamp: '02:05',
          color: '#6b7280',
          confidence: 0.85
        },
        { 
          text: 'Excellent product quality and fast shipping made me very happy.', 
          classification: 'positive', 
          timestamp: '02:40',
          color: '#10b981',
          confidence: 0.93
        },
        { 
          text: 'The packaging was damaged and the product arrived broken.', 
          classification: 'negative', 
          timestamp: '03:15',
          color: '#ef4444',
          confidence: 0.89
        },
        { 
          text: 'Standard service with no exceptional features to mention.', 
          classification: 'neutral', 
          timestamp: '03:50',
          color: '#6b7280',
          confidence: 0.82
        },
        { 
          text: 'Outstanding customer service that exceeded all my expectations.', 
          classification: 'positive', 
          timestamp: '04:25',
          color: '#10b981',
          confidence: 0.95
        }
      ]
    }
  ],
  intent: [
    {
      id: 'v4',
      videoId: 'kJQP7kiw5Fk',
      title: 'Online Safety Discussion',
      sentences: [
        { 
          text: 'I will find out where you live and make you regret this.', 
          classification: 'threat', 
          timestamp: '00:45',
          color: '#ef4444',
          confidence: 0.97
        },
        { 
          text: 'People like you don\'t deserve to exist in our society.', 
          classification: 'hate-speech', 
          timestamp: '01:20',
          color: '#dc2626',
          confidence: 0.94
        },
        { 
          text: 'This vaccine causes autism and the government is hiding the truth.', 
          classification: 'misinformation', 
          timestamp: '02:00',
          color: '#f59e0b',
          confidence: 0.92
        },
        { 
          text: 'You should be ashamed of yourself for spreading such lies.', 
          classification: 'harassment', 
          timestamp: '02:35',
          color: '#991b1b',
          confidence: 0.89
        },
        { 
          text: 'I know where your children go to school.', 
          classification: 'threat', 
          timestamp: '03:10',
          color: '#ef4444',
          confidence: 0.96
        },
        { 
          text: 'All immigrants are criminals and should be deported immediately.', 
          classification: 'hate-speech', 
          timestamp: '03:45',
          color: '#dc2626',
          confidence: 0.95
        },
        { 
          text: 'The earth is flat and NASA has been lying to us for decades.', 
          classification: 'misinformation', 
          timestamp: '04:20',
          color: '#f59e0b',
          confidence: 0.91
        },
        { 
          text: 'Nobody likes you and you should just disappear.', 
          classification: 'harassment', 
          timestamp: '04:55',
          color: '#991b1b',
          confidence: 0.88
        },
        { 
          text: 'I will hack your computer and expose all your personal information.', 
          classification: 'threat', 
          timestamp: '05:30',
          color: '#ef4444',
          confidence: 0.93
        },
        { 
          text: 'Your opinion is worthless and you have no right to speak.', 
          classification: 'harassment', 
          timestamp: '06:05',
          color: '#991b1b',
          confidence: 0.87
        }
      ]
    }
  ]
};

// Comments data with sentiment and intent analysis
export const videoComments = {
  sentiment: [
    {
      videoId: 'dQw4w9WgXcQ',
      videoTitle: 'AI Revolution in Healthcare',
      comments: [
        {
          id: 'c1',
          author: 'TechEnthusiast92',
          text: 'This is exactly what we need! AI in healthcare will save millions of lives.',
          classification: 'positive',
          color: '#10b981',
          confidence: 0.91,
          likes: 245,
          timestamp: '2 days ago'
        },
        {
          id: 'c2',
          author: 'SkepticalDoctor',
          text: 'I\'m concerned about the ethical implications and potential job losses for medical professionals.',
          classification: 'negative',
          color: '#ef4444',
          confidence: 0.87,
          likes: 89,
          timestamp: '1 day ago'
        },
        {
          id: 'c3',
          author: 'NeutralObserver',
          text: 'The technology shows promise but requires careful implementation.',
          classification: 'neutral',
          color: '#6b7280',
          confidence: 0.83,
          likes: 156,
          timestamp: '12 hours ago'
        },
        {
          id: 'c4',
          author: 'AIResearcher2023',
          text: 'Amazing breakthrough! This research will revolutionize medical diagnosis.',
          classification: 'positive',
          color: '#10b981',
          confidence: 0.94,
          likes: 312,
          timestamp: '6 hours ago'
        },
        {
          id: 'c5',
          author: 'ConcernedCitizen',
          text: 'What about data privacy and security of patient information?',
          classification: 'negative',
          color: '#ef4444',
          confidence: 0.85,
          likes: 67,
          timestamp: '3 hours ago'
        },
        {
          id: 'c6',
          author: 'MedicalStudent',
          text: 'This is interesting content for my studies in healthcare technology.',
          classification: 'neutral',
          color: '#6b7280',
          confidence: 0.79,
          likes: 98,
          timestamp: '1 hour ago'
        },
        {
          id: 'c7',
          author: 'TechOptimist',
          text: 'The future of medicine is here! So excited about these innovations.',
          classification: 'positive',
          color: '#10b981',
          confidence: 0.92,
          likes: 189,
          timestamp: '30 minutes ago'
        },
        {
          id: 'c8',
          author: 'PolicyAnalyst',
          text: 'We need proper regulations before widespread adoption.',
          classification: 'neutral',
          color: '#6b7280',
          confidence: 0.81,
          likes: 134,
          timestamp: '15 minutes ago'
        }
      ]
    }
  ],
  intent: [
    {
      videoId: 'kJQP7kiw5Fk',
      videoTitle: 'Online Safety Discussion',
      comments: [
        {
          id: 'c9',
          author: 'AnonymousUser123',
          text: 'I will find you and make you pay for what you said.',
          classification: 'threat',
          color: '#ef4444',
          confidence: 0.96,
          likes: 2,
          timestamp: '1 hour ago'
        },
        {
          id: 'c10',
          author: 'HateSpreader',
          text: 'People from that country are all criminals and terrorists.',
          classification: 'hate-speech',
          color: '#dc2626',
          confidence: 0.94,
          likes: 5,
          timestamp: '2 hours ago'
        },
        {
          id: 'c11',
          author: 'ConspiracyTheorist',
          text: 'The vaccine contains microchips for government tracking.',
          classification: 'misinformation',
          color: '#f59e0b',
          confidence: 0.91,
          likes: 12,
          timestamp: '3 hours ago'
        },
        {
          id: 'c12',
          author: 'Bully2023',
          text: 'You\'re so stupid, nobody cares about your opinion.',
          classification: 'harassment',
          color: '#991b1b',
          confidence: 0.88,
          likes: 3,
          timestamp: '4 hours ago'
        },
        {
          id: 'c13',
          author: 'AggressiveUser',
          text: 'I know where you live, watch your back.',
          classification: 'threat',
          color: '#ef4444',
          confidence: 0.95,
          likes: 1,
          timestamp: '5 hours ago'
        },
        {
          id: 'c14',
          author: 'RacistCommenter',
          text: 'Your ethnicity makes you inferior to everyone else.',
          classification: 'hate-speech',
          color: '#dc2626',
          confidence: 0.97,
          likes: 4,
          timestamp: '6 hours ago'
        },
        {
          id: 'c15',
          author: 'FakeNewsSpreader',
          text: 'Climate change is a hoax created by scientists to get funding.',
          classification: 'misinformation',
          color: '#f59e0b',
          confidence: 0.89,
          likes: 8,
          timestamp: '7 hours ago'
        },
        {
          id: 'c16',
          author: 'OnlineBully',
          text: 'Kill yourself, nobody would miss you anyway.',
          classification: 'harassment',
          color: '#991b1b',
          confidence: 0.93,
          likes: 2,
          timestamp: '8 hours ago'
        },
        {
          id: 'c17',
          author: 'ThreatMaker',
          text: 'I will hack your accounts and ruin your life.',
          classification: 'threat',
          color: '#ef4444',
          confidence: 0.92,
          likes: 1,
          timestamp: '9 hours ago'
        },
        {
          id: 'c18',
          author: 'DiscriminatoryUser',
          text: 'Women shouldn\'t be allowed to work in tech industries.',
          classification: 'hate-speech',
          color: '#dc2626',
          confidence: 0.95,
          likes: 6,
          timestamp: '10 hours ago'
        }
      ]
    }
  ]
};

// Date range filter data
export const dateRangeData = {
  context: {
    '2024-01-01:2024-01-31': {
      categories: [
        { name: 'Technology', value: 42, fill: '#3b82f6' },
        { name: 'Business', value: 30, fill: '#10b981' },
        { name: 'Education', value: 24, fill: '#f59e0b' },
        { name: 'Politics', value: 14, fill: '#ef4444' },
        { name: 'Social', value: 10, fill: '#8b5cf6' }
      ],
      trends: [
        { date: '2024-01-01', Technology: 30, Business: 22, Education: 18, Politics: 15, Social: 10 },
        { date: '2024-01-15', Technology: 32, Business: 24, Education: 19, Politics: 14, Social: 9 }
      ],
      engagement: contextVsEngagement.slice(0, 4)
    },
    '2024-02-01:2024-02-29': {
      categories: [
        { name: 'Technology', value: 45, fill: '#3b82f6' },
        { name: 'Business', value: 32, fill: '#10b981' },
        { name: 'Education', value: 28, fill: '#f59e0b' },
        { name: 'Politics', value: 16, fill: '#ef4444' },
        { name: 'Social', value: 12, fill: '#8b5cf6' }
      ],
      trends: [
        { date: '2024-02-01', Technology: 35, Business: 25, Education: 20, Politics: 12, Social: 8 },
        { date: '2024-02-15', Technology: 38, Business: 26, Education: 21, Politics: 10, Social: 7 }
      ],
      engagement: contextVsEngagement.slice(4, 8)
    }
  },
  sentiment: {
    '2024-01-01:2024-01-31': {
      distribution: [
        { name: 'Positive', value: 40, fill: '#10b981' },
        { name: 'Negative', value: 23, fill: '#ef4444' },
        { name: 'Neutral', value: 27, fill: '#6b7280' }
      ],
      trends: [
        { date: '2024-01-01', Positive: 40, Negative: 30, Neutral: 30 },
        { date: '2024-01-15', Positive: 42, Negative: 28, Neutral: 30 }
      ]
    },
    '2024-02-01:2024-02-29': {
      distribution: [
        { name: 'Positive', value: 50, fill: '#10b981' },
        { name: 'Negative', value: 28, fill: '#ef4444' },
        { name: 'Neutral', value: 33, fill: '#6b7280' }
      ],
      trends: [
        { date: '2024-02-01', Positive: 45, Negative: 25, Neutral: 30 },
        { date: '2024-02-15', Positive: 48, Negative: 22, Neutral: 30 }
      ]
    }
  },
  intent: {
    '2024-01-01:2024-01-31': {
      distribution: [
        { name: 'Threat', value: 28, fill: '#ef4444' },
        { name: 'Hate Speech', value: 20, fill: '#dc2626' },
        { name: 'Misinformation', value: 24, fill: '#f59e0b' },
        { name: 'Harassment', value: 8, fill: '#991b1b' }
      ],
      heatmap: intentHeatmapData,
      comparison: intentComparisonData.map(c => ({ ...c, Threat: c.Threat * 0.9 }))
    },
    '2024-02-01:2024-02-29': {
      distribution: [
        { name: 'Threat', value: 45, fill: '#ef4444' },
        { name: 'Hate Speech', value: 32, fill: '#dc2626' },
        { name: 'Misinformation', value: 39, fill: '#f59e0b' },
        { name: 'Harassment', value: 13, fill: '#991b1b' }
      ],
      heatmap: intentHeatmapData.map(d => ({ ...d, Threat: d.Threat * 1.2 })),
      comparison: intentComparisonData.map(c => ({ ...c, Threat: c.Threat * 1.1 }))
    }
  }
};

// Re-export existing data for convenience
export { 
  contextCategories, 
  contextTrendsOverTime, 
  contextVsEngagement,
  sentimentDistribution, 
  sentimentTrendsOverTime,
  intentDistribution, 
  intentHeatmapData, 
  intentComparisonData 
} from './analysisData';
