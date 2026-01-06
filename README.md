# Sudoku Game

A modern, feature-rich Sudoku game built with Vue 3, TypeScript, and Vite. This application provides an interactive puzzle-solving experience with multiple difficulty levels, real-time scoring, hint system, and leaderboard tracking.

## ✨ Features

- **Multiple Difficulty Levels**: Choose from Beginner, Intermediate, Hard, or Expert difficulty
- **Smart Puzzle Generation**: Algorithmically generated Sudoku puzzles with guaranteed solutions
- **Real-time Validation**: Instant conflict detection with visual feedback
- **Scoring System**:
  - Points awarded for correct moves (+5)
  - Penalties for invalid moves (-1)
  - Time-based bonus calculations
  - Hint penalty system with progressive penalties
- **Hint System**: Get stuck? Use hints with strategic point penalties
- **Timer**: Track your solving time for each puzzle
- **Leaderboard**: Top 3 scores tracked per difficulty level with local storage persistence
- **Keyboard Support**: Enter numbers 1-9 using keyboard for faster gameplay
- **Visual Feedback**: Cell highlighting, conflict indicators, and success animations
- **Responsive Design**: Clean, modern UI with custom theming

## 🛠️ Technology Stack

- **Frontend Framework**: [Vue 3](https://vuejs.org/) (Composition API)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [@vue/test-utils](https://test-utils.vuejs.org/)
- **Code Quality**: [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)
- **Type Checking**: vue-tsc

## 📁 Project Structure

```
src/
├── components/          # Vue components
│   ├── AvailableDigits.vue      # Number selection interface
│   ├── DifficultySelector.vue   # Difficulty picker
│   ├── GameLeaderboard.vue      # Leaderboard display
│   ├── GameScore.vue            # Score display
│   ├── GameTimer.vue            # Timer component
│   ├── SudokuCell.vue           # Individual cell component
│   └── SudokuGrid.vue           # Main 9x9 grid
│
├── composables/         # Vue composables (reactive logic)
│   ├── useLeaderboard.ts        # Leaderboard management
│   ├── useSudokuGame.ts         # Core game logic
│   └── useTimer.ts              # Timer functionality
│
├── domain/              # Business logic (framework-agnostic)
│   ├── leaderboard/
│   │   ├── storage.ts           # LocalStorage operations
│   │   ├── types.ts             # Leaderboard types
│   │   └── utils.ts             # Leaderboard utilities
│   │
│   └── sudoku/
│       ├── constants.ts         # Game constants
│       ├── generatePuzzle.ts    # Puzzle generation algorithm
│       ├── solvePuzzle.ts       # Backtracking solver
│       ├── types.ts             # Core types (Grid, Cell, Difficulty)
│       └── utils/               # Pure utility functions
│           ├── calculateFinalScore.ts
│           ├── calculateHintPenalty.ts
│           ├── createEmptyGrid.ts
│           ├── findAllConflicts.ts
│           ├── findConflictingCells.ts
│           ├── getRangeByDifficulty.ts
│           └── isGameComplete.ts
│
├── utils/               # General utilities
│   ├── localStorage.ts          # Storage helpers
│   └── utils.ts                 # Common utility functions
│
└── tests/               # Test utilities and configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19.0 or >=22.12.0
- npm (comes with Node.js)

### Installation

1. Clone the repository:

```sh
git clone <repository-url>
cd sudoku-game
```

2. Install dependencies:

```sh
npm install
```

### Development

Start the development server with hot-reload:

```sh
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Type-check, compile, and minify:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

## 🧪 Testing

Run unit tests:

```sh
npm run test:unit
```

Run tests in watch mode:

```sh
npm run test:unit -- --watch
```

Run tests with coverage:

```sh
npm run test:unit -- --coverage
```

The project includes comprehensive test coverage for:

- Vue components (UI behavior)
- Composables (reactive logic)
- Domain logic (business rules)
- Utility functions

## 🎮 How to Play

1. Select your desired difficulty level
2. Click "New Game" to generate a puzzle
3. Click on any unlocked cell to select it
4. Enter numbers 1-9 using the on-screen digit selector or your keyboard
5. Invalid moves that create conflicts will be highlighted in red
6. Use hints (💡) when stuck, but they will reduce your final score
7. Complete the puzzle to see your final score and compete for the leaderboard!

## 📊 Scoring System

- **Correct Move**: +5 points
- **Invalid Move**: -1 point
- **Time Bonus**: Based on completion time (faster = higher bonus)
- **Hint Penalty**: Progressive penalty (first hint: -3, subsequent: -4, -5, etc.)
- **Final Score**: Base score + Time bonus - Hint penalties

## 🔧 Code Quality

Format code:

```sh
npm run format
```

Lint and auto-fix issues:

```sh
npm run lint
```

Type check:

```sh
npm run type-check
```

## 🛠️ Development Tools

### Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur if installed)

### Recommended Browser Extensions

**Chromium-based browsers** (Chrome, Edge, Brave):

- [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- [Enable Custom Object Formatter](http://bit.ly/object-formatters) in DevTools

**Firefox**:

- [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
- [Enable Custom Object Formatter](https://fxdx.dev/firefox-devtools-custom-object-formatters/) in DevTools

## 📝 Configuration

- **Vite**: [vite.config.ts](vite.config.ts) - Build and dev server configuration
- **TypeScript**: [tsconfig.json](tsconfig.json) - TypeScript compiler options
- **ESLint**: [eslint.config.ts](eslint.config.ts) - Linting rules
- **Vitest**: [vitest.config.ts](vitest.config.ts) - Test configuration

## 🏗️ Architecture Highlights

### Domain-Driven Design

The project uses a clean architecture approach with a clear separation between:

- **Domain Layer**: Pure business logic (no framework dependencies)
- **Composables Layer**: Vue-specific reactive logic
- **Components Layer**: UI presentation

### Type Safety

Full TypeScript coverage with strict type checking ensures reliability and excellent developer experience.

### Testing Strategy

- Unit tests for all business logic
- Component tests with Vue Test Utils
- Snapshot testing for UI consistency
- Test coverage tracking with Vitest

## 📄 License

This project is private and not licensed for public use.

## 🤝 Contributing

This is a private project. Contributions are not currently accepted.
