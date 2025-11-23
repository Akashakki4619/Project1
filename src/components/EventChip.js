import React from 'react';
import { calculateDuration } from '../utils/date';

/**
 * EventChip Component
 * Displays a small rounded rectangle with event color and title
 * Shows a warning indicator if the event has conflicts
 */
const EventChip = ({ event, hasConflict, onClick }) => {
  const chipStyle = {
    backgroundColor: event.color || '#4285f4',
  };

  // Calculate duration for tooltip
  const duration = calculateDuration(event.startTime, event.endTime);
  const durationHours = Math.floor(duration / 60);
  const durationMinutes = duration % 60;
  const durationText = durationHours > 0 
    ? `${durationHours}h ${durationMinutes > 0 ? `${durationMinutes}m` : ''}`.trim()
    : `${durationMinutes}m`;

  const tooltipText = `${event.title}\n${event.startTime} - ${event.endTime}\nDuration: ${durationText}${hasConflict ? '\n⚠ Time conflict detected' : ''}`;

  return (
    <div
      className={`
        event-chip
        text-xs
        px-2
        py-1
        mb-1
        rounded
        text-white
        truncate
        cursor-pointer
        hover:opacity-90
        transition-all
        relative
        ${hasConflict ? 'ring-2 ring-yellow-400 ring-opacity-100 shadow-lg' : ''}
        ${hasConflict ? 'border-2 border-yellow-300' : ''}
      `}
      style={chipStyle}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick(event);
      }}
      title={tooltipText}
    >
      {hasConflict && (
        <span 
          className="absolute -top-1 -right-1 bg-yellow-400 text-yellow-900 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold shadow-md" 
          title="Time conflict - overlapping events detected"
        >
          ⚠
        </span>
      )}
      <span className="font-medium">{event.title}</span>
      <span className="ml-1 text-[10px] opacity-90">
        {event.startTime}
      </span>
    </div>
  );
};

export default EventChip;

