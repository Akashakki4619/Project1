import React from 'react';
import { getDayNames } from '../utils/date';

/**
 * CalendarHeader Component
 * Displays month/year and navigation arrows
 */
const CalendarHeader = ({ currentDate, onPreviousMonth, onNextMonth }) => {
  const monthYear = currentDate.format('MMMM YYYY');
  const dayNames = getDayNames();

  return (
    <div className="calendar-header mb-6">
      {/* Month/Year and Navigation */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">{monthYear}</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={onPreviousMonth}
            className="
              p-2
              rounded-lg
              hover:bg-gray-100
              transition-colors
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              text-gray-700
            "
            aria-label="Previous month"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={onNextMonth}
            className="
              p-2
              rounded-lg
              hover:bg-gray-100
              transition-colors
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              text-gray-700
            "
            aria-label="Next month"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Day Names Row */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((dayName) => (
          <div
            key={dayName}
            className="
              text-center
              text-sm
              font-semibold
              text-gray-600
              py-2
            "
          >
            {dayName}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarHeader;

