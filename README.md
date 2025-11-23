# React Calendar Application

A fully functional React Calendar Application with Google Calendar-style UI, built with React, Tailwind CSS, and dayjs.

## Features

- 📅 **Google Calendar-style UI** - Clean, modern design
- 🗓️ **Month View** - 7×6 grid displaying all days of the month
- 🎯 **Current Date Highlighting** - Today's date is clearly highlighted
- ⬅️➡️ **Month Navigation** - Previous/Next month buttons
- 📝 **Event Display** - Events shown directly on date cells
- 🎨 **Color-coded Events** - Each event has its own color
- ⚠️ **Conflict Detection** - Overlapping events are marked with warning indicators
- 📊 **Multiple Events per Date** - Supports multiple events with proper stacking
- 🎨 **Responsive Design** - Works on different screen sizes

## Project Structure

```
react-calendar-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CalendarHeader.js    # Month/year display and navigation
│   │   ├── CalendarGrid.js      # Main calendar grid
│   │   ├── DayCell.js           # Individual day cell
│   │   └── EventChip.js         # Event display component
│   ├── utils/
│   │   └── date.js              # Date utility functions
│   ├── data/
│   │   └── events.json          # Sample events data
│   ├── App.js                   # Main app component
│   ├── App.css                  # App-specific styles
│   ├── index.js                 # Entry point
│   └── index.css                # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

### Adding Events

Events are stored in `src/data/events.json`. Each event should follow this format:

```json
{
  "title": "Event Name",
  "date": "2024-01-15",
  "startTime": "09:00",
  "endTime": "09:30",
  "color": "#4285f4"
}
```

### Event Properties

- **title**: Event name (string)
- **date**: Date in YYYY-MM-DD format (string)
- **startTime**: Start time in HH:MM format (string)
- **endTime**: End time in HH:MM format (string)
- **color**: Hex color code for the event (string)

### Conflict Detection

The calendar automatically detects overlapping events on the same date. Conflicting events are marked with a warning indicator (⚠️) and a yellow ring border.

## Components

### CalendarHeader
- Displays current month and year
- Provides navigation buttons for previous/next month
- Shows day names (Sun, Mon, Tue, etc.)

### CalendarGrid
- Renders the 7×6 grid of days
- Handles the layout and structure

### DayCell
- Displays individual day cells
- Shows day number
- Highlights today's date
- Displays events for that day
- Handles click events

### EventChip
- Small rounded rectangle showing event details
- Uses event color for background
- Shows conflict warning if applicable
- Displays event title and time on hover

## Utilities

### date.js

Contains helper functions:
- `generateMonthMatrix()` - Creates the calendar grid
- `isToday()` - Checks if a date is today
- `isCurrentMonth()` - Checks if date belongs to current month
- `formatDateKey()` - Formats date to YYYY-MM-DD
- `groupEventsByDate()` - Groups events by date
- `doEventsOverlap()` - Checks if two events overlap
- `detectConflicts()` - Detects conflicts in event array
- `getDayNames()` - Returns day name abbreviations

## Styling

The application uses **Tailwind CSS** for styling. Custom colors and styles can be modified in:
- `tailwind.config.js` - Tailwind configuration
- `src/App.css` - Additional custom styles

## Technologies Used

- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **dayjs** - Date manipulation library
- **Create React App** - Build tooling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for use.

