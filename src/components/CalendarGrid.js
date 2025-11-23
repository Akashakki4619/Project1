import React from 'react';
import { generateMonthMatrix, isNextMonth, isPreviousMonth } from '../utils/date';
import DayCell from './DayCell';

/**
 * CalendarGrid Component
 * Displays the 7x6 grid of days for the current month
 */
const CalendarGrid = ({ currentDate, events, onDateClick }) => {
  const monthMatrix = generateMonthMatrix(currentDate);

  return (
    <div className="calendar-grid">
      <div className="grid grid-cols-7 gap-1">
        {monthMatrix.map((week, weekIndex) =>
          week.map((date, dayIndex) => {
            // Don't render cells for previous or next month days - show empty placeholder
            if (isPreviousMonth(date, currentDate) || isNextMonth(date, currentDate)) {
              return <div key={`${weekIndex}-${dayIndex}`} className="min-h-[100px]" />;
            }
            return (
              <DayCell
                key={`${weekIndex}-${dayIndex}`}
                date={date}
                currentMonth={currentDate}
                events={events}
                onDateClick={onDateClick}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default CalendarGrid;

