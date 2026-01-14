import React, { useState } from 'react';

/**
 * AnalysisViewToggle component allows switching between chart and detailed text analysis views
 */
const AnalysisViewToggle = ({ viewMode, onViewModeChange }) => {
  return (
    <div className="view-toggle">
      <div className="toggle-buttons">
        <button
          className={`toggle-btn ${viewMode === 'charts' ? 'active' : ''}`}
          onClick={() => onViewModeChange('charts')}
        >
          📊 Charts View
        </button>
        <button
          className={`toggle-btn ${viewMode === 'sentences' ? 'active' : ''}`}
          onClick={() => onViewModeChange('sentences')}
        >
          📝 Sentence Analysis
        </button>
        <button
          className={`toggle-btn ${viewMode === 'comments' ? 'active' : ''}`}
          onClick={() => onViewModeChange('comments')}
        >
          💬 Comments Analysis
        </button>
      </div>
    </div>
  );
};

export default AnalysisViewToggle;
