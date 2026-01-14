import React, { useState } from 'react';

/**
 * DateRangeFilter component provides date range selection
 * Two date input fields for start and end dates
 */
const DateRangeFilter = ({ onDateRangeChange, isActive }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleStartDateChange = (e) => {
    const date = e.target.value;
    setStartDate(date);
    if (endDate && date) {
      onDateRangeChange({ startDate: date, endDate });
    }
  };

  const handleEndDateChange = (e) => {
    const date = e.target.value;
    setEndDate(date);
    if (startDate && date) {
      onDateRangeChange({ startDate, endDate: date });
    }
  };

  if (!isActive) return null;

  return (
    <div className="date-range-filter">
      <div className="date-range-group">
        <label className="filter-label">Date Range:</label>
        <div className="date-inputs">
          <div className="date-input-wrapper">
            <label className="date-input-label">From:</label>
            <input
              type="date"
              value={startDate}
              onChange={handleStartDateChange}
              className="date-input"
              max={endDate || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="date-input-wrapper">
            <label className="date-input-label">To:</label>
            <input
              type="date"
              value={endDate}
              onChange={handleEndDateChange}
              className="date-input"
              min={startDate}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateRangeFilter;
