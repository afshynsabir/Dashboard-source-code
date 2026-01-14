import React, { useState, useEffect } from 'react';
import { timeFilters } from '../data/mockData';
import { getDynamicCategories } from '../data/analysisData';
import DateRangeFilter from './DateRangeFilter';

/**
 * FilterBar component provides interactive filtering options
 * Allows users to filter by time period, category, and date range
 * Categories update dynamically based on selected analysis tab
 */
const FilterBar = ({ onFilterChange, activeAnalysis }) => {
  const [selectedTime, setSelectedTime] = useState('30d');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [useDateRange, setUseDateRange] = useState(false);

  // Update category options when analysis tab changes
  useEffect(() => {
    const newCategories = getDynamicCategories(activeAnalysis);
    setCategoryOptions(newCategories);
    // Reset category to 'all' when analysis changes
    setSelectedCategory('all');
    // Notify parent of the change
    if (onFilterChange) {
      onFilterChange({ time: selectedTime, category: 'all', analysis: activeAnalysis, useDateRange: false });
    }
  }, [activeAnalysis]);

  const handleTimeChange = (value) => {
    setSelectedTime(value);
    setUseDateRange(false);
    if (onFilterChange) {
      onFilterChange({ time: value, category: selectedCategory, analysis: activeAnalysis, useDateRange: false });
    }
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    if (onFilterChange) {
      onFilterChange({ time: selectedTime, category: value, analysis: activeAnalysis, useDateRange });
    }
  };

  const handleDateRangeToggle = () => {
    const newValue = !useDateRange;
    setUseDateRange(newValue);
    if (onFilterChange) {
      onFilterChange({ time: newValue ? 'custom' : selectedTime, category: selectedCategory, analysis: activeAnalysis, useDateRange: newValue });
    }
  };

  const handleDateRangeChange = (dateRange) => {
    if (onFilterChange) {
      onFilterChange({ time: 'custom', category: selectedCategory, analysis: activeAnalysis, useDateRange: true, dateRange });
    }
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label">Time Period:</label>
        <div className="filter-buttons">
          <button
            className={`filter-button ${!useDateRange ? 'active' : ''}`}
            onClick={() => handleTimeChange(selectedTime)}
          >
            Presets
          </button>
          <button
            className={`filter-button ${useDateRange ? 'active' : ''}`}
            onClick={handleDateRangeToggle}
          >
            Date Range
          </button>
        </div>
      </div>
      
      {!useDateRange ? (
        <div className="filter-group">
          <label className="filter-label">Select Period:</label>
          <div className="filter-buttons">
            {timeFilters.map((filter) => (
              <button
                key={filter.value}
                className={`filter-button ${selectedTime === filter.value ? 'active' : ''}`}
                onClick={() => handleTimeChange(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <DateRangeFilter onDateRangeChange={handleDateRangeChange} isActive={useDateRange} />
      )}
      
      <div className="filter-group">
        <label className="filter-label">Category:</label>
        <div className="filter-buttons">
          {categoryOptions.map((filter) => (
            <button
              key={filter.value}
              className={`filter-button ${selectedCategory === filter.value ? 'active' : ''}`}
              onClick={() => handleCategoryChange(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
