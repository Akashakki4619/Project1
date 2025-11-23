import React, { useState, useMemo } from 'react';
import dayjs from 'dayjs';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import { groupEventsByDate } from './utils/date';
import eventsData from './data/events.json';
import './App.css';

/**
 * Main App Component
 * Manages calendar state and event data
 */
function App() {
  // Initialize to January 2024 to show sample events
  const [currentDate, setCurrentDate] = useState(dayjs('2024-01-01'));

  // Group events by date for efficient lookup
  const eventsByDate = useMemo(() => {
    return groupEventsByDate(eventsData);
  }, []);

  // Navigation handlers
  const handlePreviousMonth = () => {
    setCurrentDate((prev) => prev.subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => prev.add(1, 'month'));
  };

  const handleDateClick = (date) => {
    console.log('Date clicked:', date.format('YYYY-MM-DD'));
    // You can add modal or event creation logic here
  };

  return (
    <div className="App bg-gray-50 min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <CalendarHeader
            currentDate={currentDate}
            onPreviousMonth={handlePreviousMonth}
            onNextMonth={handleNextMonth}
          />
          <CalendarGrid
            currentDate={currentDate}
            events={eventsByDate}
            onDateClick={handleDateClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

