# Tic-Tac-Toe

A browser-based Tic-Tac-Toe game where you play against a computer opponent with basic AI.

## Features

- **Single-player vs. Computer** — the computer uses a strategic AI that prioritizes winning, blocking, and positional play
- **Score tracking** — keeps a running tally of wins, losses, and draws across multiple rounds
- **Auto-reset** — the board resets automatically after each round ends
- **Custom SVG markers** — X and O are rendered as hand-drawn SVG icons
- **Responsive design** — adapts to smaller screens

## How to Play

1. Open `index.html` in your browser
2. Click any cell to place your **X**
3. The computer responds with an **O**
4. First to get three in a row (horizontally, vertically, or diagonally) wins
5. Click **New Game** at any time to reset the board

## Computer AI Strategy

The computer evaluates moves in this order:

1. **Win** — take any immediately winning move
2. **Block** — prevent the player from winning on the next turn
3. **Position** — prefer center, then corners, then edges
4. **Random fallback** — picks a random available cell if none of the above apply

## Project Structure

```
├── index.html      # Game layout and markup
├── style.css       # Styles and responsive layout
├── script.js       # Game logic and AI
└── resources/
    ├── noun-x-1741926.svg                    # X marker
    └── moon-hand-drawn-circle-svgrepo-com.svg # O marker
```

## Running Locally

No build step required. Just open `index.html` directly in any modern browser.

## Recommendations
- The player can either choose either the X or the O marker
- The project should be able to allow two player mode