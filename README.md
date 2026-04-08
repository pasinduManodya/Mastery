# Study Tracker - Engineering Degree

A comprehensive single-page React application for tracking your university engineering degree progress with nested topics, multiple progress states, and past papers management.

## Features

### 1. Semester Management
- **Initial Load**: Automatically loads with "Semester 5" pre-populated with your syllabus data
- **Add New Semesters**: Create additional semesters (they start empty - no subjects or topics)
- **Switch Between Semesters**: Easy navigation via sidebar

### 2. Subject & Topic Tracking
- **Hierarchical Structure**: Deeply nested topics and subtopics with accordion/tree view
- **Triple Checkbox System**: Each topic has 3 progress states:
  - ✅ **Studied** - Initial learning complete
  - ✅ **Revised** - Review complete
  - ✅ **Mastered** - Full mastery achieved
- **Dynamic Adding**: Add subjects, topics, and subtopics on the fly
- **Visual Progress**: Color-coded backgrounds based on progress state

### 3. Incomplete Tasks Dashboard
- **Smart Notifications**: Automatically detects and displays:
  - Partially complete tasks (e.g., studied but not revised)
  - Not started tasks
- **Categorized Alerts**: Yellow alerts for partial completion, red for not started
- **Success Message**: Green confirmation when all tasks are complete

### 4. Past Papers Tracker
- Record exam papers with:
  - Year
  - Subject
  - Score/Grade
  - Notes
- Clean table view with delete functionality

### 5. Data Persistence
- All data saved to localStorage
- Survives page refreshes
- No backend required

## Installation & Setup

1. **Install Dependencies**:
```bash
npm install
```

2. **Run Development Server**:
```bash
npm run dev
```

3. **Build for Production**:
```bash
npm run build
```

## Tech Stack

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool
- **localStorage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx           # Semester navigation
│   ├── IncompleteTasks.jsx   # Pending tasks notification
│   ├── SubjectsView.jsx      # Main subjects container
│   ├── SubjectCard.jsx       # Individual subject with stats
│   ├── TopicItem.jsx         # Recursive topic component
│   └── PastPapers.jsx        # Past papers tracker
├── context/
│   └── StudyContext.jsx      # Global state management
├── data/
│   └── initialData.js        # Semester 5 syllabus data
├── App.jsx                   # Main app component
├── main.jsx                  # Entry point
└── index.css                 # Global styles

## Usage Guide

### Adding a New Semester
1. Click "Add Semester" in the sidebar
2. Enter semester name (e.g., "Semester 6")
3. New semester starts empty - add subjects manually

### Tracking Progress
1. Expand a subject by clicking the chevron
2. For each topic, check the appropriate boxes:
   - Start with "Studied" when you first learn it
   - Check "Revised" after reviewing
   - Check "Mastered" when you've fully mastered it

### Adding Topics/Subtopics
1. Click the "+" icon next to any topic or subject
2. Enter the title and click "Add"
3. Topics can be nested infinitely deep

### Recording Past Papers
1. Switch to "Past Papers" tab
2. Click "Add Past Paper"
3. Fill in year, subject, score, and notes
4. Submit to save

## Data Structure

Each topic in the hierarchy has:
- `id`: Unique identifier
- `title`: Topic name
- `studied`: Boolean (checkbox state)
- `revised`: Boolean (checkbox state)
- `mastered`: Boolean (checkbox state)
- `subtopics`: Array of nested topics (optional)

## Color Coding

- **Green**: Mastered
- **Blue**: Revised (but not mastered)
- **Yellow**: Studied (but not revised)
- **White**: Not started

## Notes

- The app initializes with Semester 5 data only on first launch
- New semesters are always empty (no pre-populated data)
- All changes are automatically saved to localStorage
- The incomplete tasks notification updates in real-time as you check boxes
