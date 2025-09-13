# React Component Library

A modern React component library built with TypeScript, Styled Components, and Tailwind CSS.

## 📁 Project Structure

```
project/
├── public/                          # Static assets
├── src/
│   ├── components/                  # Reusable UI components
│   │   ├── Button/                 # Button component
│   │   │   ├── Button.tsx          # Main component logic
│   │   │   ├── Button.styled.ts    # Styled components
│   │   │   ├── Button.types.ts     # TypeScript type definitions
│   │   │   ├── Button.stories.tsx  # Storybook stories
│   │   │   └── Button.test.tsx     # Unit tests
│   │   ├── Input/                  # Input component
│   │   │   ├── Input.tsx
│   │   │   ├── Input.styled.ts
│   │   │   ├── Input.types.ts
│   │   │   ├── Input.stories.tsx
│   │   │   └── Input.test.tsx
│   │   ├── Modal/                  # Modal component
│   │   │   ├── Modal.tsx
│   │   │   ├── Modal.styled.ts
│   │   │   ├── Modal.types.ts
│   │   │   ├── Modal.stories.tsx
│   │   │   └── Modal.test.tsx
│   │   ├── Card/                   # Card component
│   │   │   ├── Card.tsx
│   │   │   ├── Card.styled.ts
│   │   │   ├── Card.types.ts
│   │   │   ├── Card.stories.tsx
│   │   │   └── Card.test.tsx
│   │   ├── theme.ts                # Theme configuration
│   │   └── index.ts                # Component exports
│   ├── stories/                    # Storybook stories and assets
│   │   ├── assets/                 # Storybook assets
│   │   ├── Button.stories.ts       # Default Button stories
│   │   ├── Header.stories.ts       # Header stories
│   │   ├── Page.stories.ts         # Page stories
│   │   └── Configure.mdx           # Storybook configuration
│   ├── test/                       # Test configuration
│   │   └── setup.ts                # Test setup file
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   ├── index.css                   # Global styles and Tailwind imports
│   └── vite-env.d.ts               # Vite type definitions
├── .storybook/                     # Storybook configuration (auto-generated)
├── node_modules/                   # Dependencies
├── package.json                    # Project dependencies and scripts
├── package-lock.json              # NPM lock file
├── yarn.lock                       # Yarn lock file
├── vite.config.ts                  # Vite configuration
├── vitest.config.ts                # Vitest testing configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── eslint.config.js                # ESLint configuration
├── tsconfig.json                   # TypeScript configuration
├── tsconfig.app.json               # TypeScript app configuration
├── tsconfig.node.json              # TypeScript node configuration
├── index.html                      # HTML entry point
└── README.md                       # This file
```

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Start Storybook
yarn storybook

# Run tests
yarn test

# Build for production
yarn build
```

## 📋 Available Scripts

- `yarn dev` - Start development server (http://localhost:5173)
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn test` - Run unit tests
- `yarn lint` - Run ESLint
- `yarn storybook` - Start Storybook (http://localhost:6006)
- `yarn build-storybook` - Build Storybook

## 🧩 Components

- **Button** - Multiple variants and sizes with loading states
- **Input** - Form inputs with validation and helper text
- **Modal** - Accessible modal dialogs with focus management
- **Card** - Flexible card components with multiple variants

## 🛠️ Tech Stack

- **React 18** + **TypeScript** - Modern React with type safety
- **Styled Components** - CSS-in-JS styling
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Storybook** - Component documentation and testing
- **Vitest** - Fast unit testing framework
- **Lucide React** - Beautiful icon library
- **ESLint** - Code linting and formatting
