import dayjs from 'dayjs';

/**
 * Generates a 7x6 grid matrix for the calendar month
 * @param {dayjs.Dayjs} date - The date representing the month to display
 * @returns {Array<Array<dayjs.Dayjs>>} - 2D array of dates (6 weeks x 7 days)
 */
export const generateMonthMatrix = (date) => {
  const startOfMonth = date.startOf('month');
  
  // Get the first day of the week (Sunday = 0)
  const firstDayOfWeek = startOfMonth.day();
  
  // Start from the first Sunday before or on the first day of the month
  const startDate = startOfMonth.subtract(firstDayOfWeek, 'day');

  const matrix = [];
  let currentDate = startDate.clone();

  // Generate 6 weeks
  for (let week = 0; week < 6; week++) {
    const weekRow = [];
    // Generate 7 days per week
    for (let day = 0; day < 7; day++) {
      weekRow.push(currentDate.clone());
      currentDate = currentDate.add(1, 'day');
    }
    matrix.push(weekRow);
  }

  return matrix;
};

/**
 * Checks if a date is today
 * @param {dayjs.Dayjs} date - The date to check
 * @param {dayjs.Dayjs} todayDate - Optional custom date to use as "today" (defaults to Jan 14, 2024)
 * @returns {boolean}
 */
export const isToday = (date, todayDate = dayjs('2024-01-14')) => {
  return date.isSame(todayDate, 'day');
};

/**
 * Checks if a date belongs to the current month
 * @param {dayjs.Dayjs} date - The date to check
 * @param {dayjs.Dayjs} currentMonth - The current month being displayed
 * @returns {boolean}
 */
export const isCurrentMonth = (date, currentMonth) => {
  return date.isSame(currentMonth, 'month');
};

/**
 * Checks if a date belongs to the previous month (before current month)
 * @param {dayjs.Dayjs} date - The date to check
 * @param {dayjs.Dayjs} currentMonth - The current month being displayed
 * @returns {boolean}
 */
export const isPreviousMonth = (date, currentMonth) => {
  return date.isBefore(currentMonth, 'month');
};

/**
 * Checks if a date belongs to the next month (after current month)
 * @param {dayjs.Dayjs} date - The date to check
 * @param {dayjs.Dayjs} currentMonth - The current month being displayed
 * @returns {boolean}
 */
export const isNextMonth = (date, currentMonth) => {
  return date.isAfter(currentMonth, 'month');
};

/**
 * Formats date to YYYY-MM-DD string
 * @param {dayjs.Dayjs} date - The date to format
 * @returns {string}
 */
export const formatDateKey = (date) => {
  return date.format('YYYY-MM-DD');
};

/**
 * Groups events by date and sorts them by start time
 * @param {Array} events - Array of event objects
 * @returns {Object} - Object with date keys and sorted event arrays as values
 */
export const groupEventsByDate = (events) => {
  const grouped = events.reduce((acc, event) => {
    const dateKey = event.date;
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(event);
    return acc;
  }, {});

  // Sort events by start time within each date
  Object.keys(grouped).forEach(dateKey => {
    grouped[dateKey].sort((a, b) => {
      const timeA = parseTime(a.startTime);
      const timeB = parseTime(b.startTime);
      return timeA - timeB;
    });
  });

  return grouped;
};

/**
 * Checks if two events overlap in time
 * @param {Object} event1 - First event object
 * @param {Object} event2 - Second event object
 * @returns {boolean}
 */
export const doEventsOverlap = (event1, event2) => {
  if (event1.date !== event2.date) return false;

  const start1 = parseTime(event1.startTime);
  const end1 = parseTime(event1.endTime);
  const start2 = parseTime(event2.startTime);
  const end2 = parseTime(event2.endTime);

  return (start1 < end2 && end1 > start2);
};

/**
 * Parses time string (HH:MM or H:MM) to minutes since midnight
 * Handles both "00:00" and "4:30" formats
 * @param {string} timeStr - Time string in HH:MM or H:MM format
 * @returns {number} - Minutes since midnight
 */
const parseTime = (timeStr) => {
  const parts = timeStr.split(':');
  const hours = Number(parts[0]);
  const minutes = parts[1] ? Number(parts[1]) : 0;
  return hours * 60 + minutes;
};

/**
 * Calculates duration in minutes between start and end time
 * @param {string} startTime - Start time in HH:MM or H:MM format
 * @param {string} endTime - End time in HH:MM or H:MM format
 * @returns {number} - Duration in minutes
 */
export const calculateDuration = (startTime, endTime) => {
  const start = parseTime(startTime);
  const end = parseTime(endTime);
  return end - start;
};

/**
 * Detects conflicts in events array for a specific date
 * @param {Array} events - Array of events for a date
 * @returns {Array} - Array of conflict indicators (true/false for each event)
 */
export const detectConflicts = (events) => {
  if (!events || events.length <= 1) {
    return events ? events.map(() => false) : [];
  }

  const conflicts = events.map(() => false);
  
  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (doEventsOverlap(events[i], events[j])) {
        conflicts[i] = true;
        conflicts[j] = true;
      }
    }
  }

  return conflicts;
};

/**
 * Gets day names for calendar header
 * @returns {Array<string>} - Array of day abbreviations
 */
export const getDayNames = () => {
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
};

