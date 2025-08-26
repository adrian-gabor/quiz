# Quiz Application

This is an interactive quiz application built with React and Vite. The application allows users to answer questions with a time limit for each question.

## Features

- Interactive quiz interface
- Timed questions with automatic progression
- Answer validation and feedback
- Score tracking
- Responsive design
- Shuffled answer options for each question

## Technologies Used

- React
- Vite
- JavaScript (JSX)
- CSS for styling

## Project Structure

```
quiz/
├── public/
│   └── quiz-logo.png
├── src/
│   ├── assets/
│   │   ├── quiz-complete.png
│   │   └── quiz-logo.png
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── QuestionTimer.jsx
│   │   └── Quiz.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── questions.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the local development server (typically http://localhost:5173)

## Usage

- Start the quiz by clicking the start button
- Answer questions within the time limit
- See immediate feedback on your answers
- View your final score at the end of the quiz
