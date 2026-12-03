
# Wordle - Daily Word Puzzle Game

A modern, interactive, and responsive Wordle-inspired word guessing game built with React and Vite. Challenge yourself to discover the hidden five-letter word in just six attempts.

## Features

- Daily Word Challenge: A new word puzzle every day.
- Five-Letter Gameplay: Guess the hidden five-letter English word.
- Six Attempts: Solve the puzzle within six guesses.
- Word Validation: Verify guesses using an English dictionary API.
- Interactive Keyboard: Supports physical and on-screen keyboard input.
- Color Feedback: Green, orange, and grey tile indicators.
- Smooth Animations: Elegant tile flip animations.
- Responsive Design: Optimized for desktop, tablet, and mobile.
- Dark and Light Themes: Choose your preferred appearance.
- Game Statistics: Track your performance and winning streaks.
- Local Storage: Preserve supported game progress and statistics.

## How to Play

1. Enter a valid five-letter English word.
2. Submit your guess.
3. Observe the tile colors to understand the clues.
4. Use the feedback to improve your next guess.
5. Find the hidden word within six attempts to win.

## Color Guide

| Color | Meaning |
|---|---|
| Green | Correct letter in the correct position |
| Orange | Correct letter in the wrong position |
| Grey | Letter is not in the hidden word |

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Tailwind CSS (if used)
- Free Dictionary API

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

    git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

Navigate to the project directory:

    cd YOUR_REPOSITORY

Install dependencies:

    npm install

Start the development server:

    npm run dev

Open the local URL displayed in your terminal.

## Production Build

Create an optimized production build:

    npm run build

Preview the production build:

    npm run preview

## Project Structure

    wordle-game/
    |
    |-- public/
    |   |-- favicon.svg
    |   |-- robots.txt
    |   |-- sitemap.xml
    |
    |-- src/
    |   |-- components/
    |   |-- data/
    |   |-- utils/
    |   |-- App.jsx
    |   |-- main.jsx
    |
    |-- index.html
    |-- package.json
    |-- vite.config.js
    |-- README.md

Note: The actual project structure may vary.

## Word Validation

The game uses the Free Dictionary API to verify submitted English words.

API Endpoint:

    https://freedictionaryapi.com/api/v1/entries/en/{word}

The game checks the returned dictionary entries before accepting a guess.

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## Future Improvements

- Additional game modes.
- Multiple language support.
- Enhanced game statistics.
- Improved accessibility.
- Additional customization options.

## License

This project is open-source. Add a LICENSE file to specify the terms under which others can use, modify, and distribute your code.

---

Thanks for checking out this project. Enjoy the challenge and keep improving your word skills!
