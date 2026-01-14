import React, { useState } from 'react';
import { videoComments } from '../data/enhancedMockData';

/**
 * CommentsAnalysis component displays comment-level analysis
 * Shows color-coded comments with filtering and YouTube redirect functionality
 */
const CommentsAnalysis = ({ analysisType }) => {
  const [selectedComment, setSelectedComment] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [filterClassification, setFilterClassification] = useState('all');

  // Get comments data based on analysis type
  const commentsData = videoComments[analysisType] || [];
  
  // Get classification colors
  const getClassificationColor = (classification) => {
    const colors = {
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

  // Get unique classifications for filter
  const getClassifications = () => {
    const classifications = new Set();
    commentsData.forEach(video => {
      video.comments.forEach(comment => {
        classifications.add(comment.classification);
      });
    });
    return ['all', ...Array.from(classifications)];
  };

  // Filter comments based on selected classification
  const getFilteredComments = () => {
    if (filterClassification === 'all') {
      return commentsData;
    }
    
    return commentsData.map(video => ({
      ...video,
      comments: video.comments.filter(comment => comment.classification === filterClassification)
    })).filter(video => video.comments.length > 0);
  };

  const handleCommentClick = (comment, video) => {
    setSelectedComment({ ...comment, videoTitle: video.videoTitle, videoId: video.videoId });
    setShowDetails(true);
  };

  const handleVideoRedirect = (videoId) => {
    // Redirect to YouTube video
    const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
    window.open(youtubeUrl, '_blank');
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedComment(null);
  };

  const filteredData = getFilteredComments();

  return (
    <div className="comments-analysis">
      <div className="comments-header">
        <h3 className="analysis-title">Comments Analysis</h3>
        <div className="comments-filter">
          <label className="filter-label">Filter by:</label>
          <select 
            value={filterClassification} 
            onChange={(e) => setFilterClassification(e.target.value)}
            className="classification-filter"
          >
            {getClassifications().map(classification => (
              <option key={classification} value={classification}>
                {classification === 'all' ? 'All Comments' : classification.charAt(0).toUpperCase() + classification.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {filteredData.map((video) => (
        <div key={video.videoId} className="video-comments">
          <div className="video-header">
            <h4 className="video-title">{video.videoTitle}</h4>
            <button 
              className="watch-video-btn"
              onClick={() => handleVideoRedirect(video.videoId)}
            >
              ▶️ Watch Video
            </button>
          </div>
          
          <div className="comments-list">
            {video.comments.map((comment) => (
              <div
                key={comment.id}
                className="comment-item"
                style={{
                  borderLeft: `4px solid ${getClassificationColor(comment.classification)}`,
                  backgroundColor: `${getClassificationColor(comment.classification)}10`
                }}
                onClick={() => handleCommentClick(comment, video)}
              >
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-timestamp">{comment.timestamp}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                  <div className="comment-meta">
                    <span 
                      className="classification-badge"
                      style={{ backgroundColor: getClassificationColor(comment.classification) }}
                    >
                      {comment.classification}
                    </span>
                    <span className="confidence">Confidence: {(comment.confidence * 100).toFixed(0)}%</span>
                    <span className="likes">👍 {comment.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Comment Details Modal */}
      {showDetails && selectedComment && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Comment Analysis Details</h3>
              <button className="close-btn" onClick={closeDetails}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <h4>Video</h4>
                <p>{selectedComment.videoTitle}</p>
              </div>
              <div className="detail-section">
                <h4>Comment</h4>
                <p className="comment-detail-text">"{selectedComment.text}"</p>
              </div>
              <div className="detail-section">
                <h4>Author</h4>
                <p>{selectedComment.author}</p>
              </div>
              <div className="detail-section">
                <h4>Classification</h4>
                <span 
                  className="classification-badge large"
                  style={{ backgroundColor: getClassificationColor(selectedComment.classification) }}
                >
                  {selectedComment.classification}
                </span>
              </div>
              <div className="detail-section">
                <h4>Details</h4>
                <p><strong>Posted:</strong> {selectedComment.timestamp}</p>
                <p><strong>Confidence:</strong> {(selectedComment.confidence * 100).toFixed(1)}%</p>
                <p><strong>Likes:</strong> {selectedComment.likes}</p>
              </div>
              <div className="modal-actions">
                <button 
                  className="watch-video-btn primary"
                  onClick={() => handleVideoRedirect(selectedComment.videoId)}
                >
                  ▶️ Watch Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsAnalysis;
