import React from 'react';
import { isToday, isCurrentMonth, formatDateKey } from '../utils/date';
import EventChip from './EventChip';
import { detectConflicts } from '../utils/date';

/**
 * DayCell Component
 * Displays a single day cell with day number and event chips
 */
const DayCell = ({ date, currentMonth, events, onDateClick }) => {
  const dateKey = formatDateKey(date);
  const dayEvents = events[dateKey] || [];
  const conflicts = detectConflicts(dayEvents);
  const isTodayDate = isToday(date);
  const isCurrentMonthDate = isCurrentMonth(date, currentMonth);

  return (
    <div
      className={`
        day-cell
        min-h-[100px]
        border
        border-gray-200
        p-2
        transition-colors
        ${isCurrentMonthDate ? 'bg-white' : 'bg-gray-50'}
        ${isTodayDate ? 'bg-blue-50 border-blue-300' : ''}
        hover:bg-gray-50
        cursor-pointer
        flex
        flex-col
      `}
      onClick={() => onDateClick && onDateClick(date)}
    >
      {/* Day Number */}
      <div className="flex justify-between items-start mb-1">
        <span
          className={`
            text-sm
            font-medium
            ${isTodayDate ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center' : ''}
            ${!isCurrentMonthDate ? 'text-gray-400' : 'text-gray-700'}
          `}
        >
          {isTodayDate ? date.date() : date.format('D')}
        </span>
      </div>

      {/* Events Container */}
      <div className="flex-1 overflow-y-auto space-y-1">
        {dayEvents.slice(0, 3).map((event, index) => (
          <EventChip
            key={`${event.title}-${event.startTime}-${index}`}
            event={event}
            hasConflict={conflicts[index]}
          />
        ))}
        {dayEvents.length > 3 && (
          <div className="text-xs text-gray-500 font-medium px-1">
            +{dayEvents.length - 3} more
          </div>
        )}
        {conflicts.some(c => c) && dayEvents.length > 0 && (
          <div className="text-[10px] text-yellow-600 font-semibold px-1 mt-1 flex items-center">
            <span className="mr-1">⚠</span>
            Conflicts detected
          </div>
        )}
      </div>
    </div>
  );
};

export default DayCell;

