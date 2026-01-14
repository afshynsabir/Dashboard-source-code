import React, { useState } from 'react';
import { videoTranscriptions } from '../data/enhancedMockData';

/**
 * SentenceAnalysis component displays sentence-level analysis
 * Shows color-coded sentences with click-to-view details functionality
 */
const SentenceAnalysis = ({ analysisType }) => {
  const [selectedSentence, setSelectedSentence] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Get transcription data based on analysis type
  const transcriptionData = videoTranscriptions[analysisType] || [];
  
  // Get classification colors
  const getClassificationColor = (classification) => {
    const colors = {
      // Context colors
      educational: '#3b82f6',
      business: '#10b981',
      political: '#ef4444',
      social: '#8b5cf6',
      technology: '#f59e0b',
      // Sentiment colors
      positive: '#10b981',
      negative: '#ef4444',
      neutral: '#6b7280',
      // Intent colors
      threat: '#ef4444',
      'hate-speech': '#dc2626',
      misinformation: '#f59e0b',
      harassment: '#991b1b'
    };
    return colors[classification] || '#6b7280';
  };

  const handleSentenceClick = (sentence, video) => {
    setSelectedSentence({ ...sentence, videoTitle: video.title, videoId: video.videoId });
    setShowDetails(true);
  };

  const handleVideoRedirect = (videoId, timestamp) => {
    // Redirect to YouTube video with timestamp
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}&t=${timestamp.replace(':', '')}`;
    window.open(youtubeUrl, '_blank');
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedSentence(null);
  };

  return (
    <div className="sentence-analysis">
      <h3 className="analysis-title">Sentence-Level Analysis</h3>
      
      {transcriptionData.map((video) => (
        <div key={video.id} className="video-analysis">
          <div className="video-header">
            <h4 className="video-title">{video.title}</h4>
            <button 
              className="watch-video-btn"
              onClick={() => handleVideoRedirect(video.videoId, '00:00')}
            >
              ▶️ Watch Video
            </button>
          </div>
          
          <div className="sentences-grid">
            {video.sentences.map((sentence, index) => (
              <div
                key={index}
                className="sentence-item"
                style={{
                  borderLeft: `4px solid ${getClassificationColor(sentence.classification)}`,
                  backgroundColor: `${getClassificationColor(sentence.classification)}10`
                }}
                onClick={() => handleSentenceClick(sentence, video)}
              >
                <div className="sentence-content">
                  <p className="sentence-text">{sentence.text}</p>
                  <div className="sentence-meta">
                    <span 
                      className="classification-badge"
                      style={{ backgroundColor: getClassificationColor(sentence.classification) }}
                    >
                      {sentence.classification}
                    </span>
                    <span className="timestamp">{sentence.timestamp}</span>
                    <span className="confidence">Confidence: {(sentence.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Sentence Details Modal */}
      {showDetails && selectedSentence && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Sentence Analysis Details</h3>
              <button className="close-btn" onClick={closeDetails}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <h4>Video</h4>
                <p>{selectedSentence.videoTitle}</p>
              </div>
              <div className="detail-section">
                <h4>Sentence</h4>
                <p className="sentence-detail-text">"{selectedSentence.text}"</p>
              </div>
              <div className="detail-section">
                <h4>Classification</h4>
                <span 
                  className="classification-badge large"
                  style={{ backgroundColor: getClassificationColor(selectedSentence.classification) }}
                >
                  {selectedSentence.classification}
                </span>
              </div>
              <div className="detail-section">
                <h4>Details</h4>
                <p><strong>Timestamp:</strong> {selectedSentence.timestamp}</p>
                <p><strong>Confidence:</strong> {(selectedSentence.confidence * 100).toFixed(1)}%</p>
              </div>
              <div className="modal-actions">
                <button 
                  className="watch-video-btn primary"
                  onClick={() => handleVideoRedirect(selectedSentence.videoId, selectedSentence.timestamp)}
                >
                  ▶️ Watch from this timestamp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SentenceAnalysis;
