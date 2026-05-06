# Jira-Style To-Do App

A simple to-do board inspired by Jira. Built with React, TypeScript, Vite, and Material UI.

## Features

- Jira-style board layout
- Task cards grouped by status
- Create task popup modal
- Priority selection for new tasks
- Drag and drop cards between columns
- In-memory state management with React

## Tech Stack

| Tool | Version |
| --- | --- |
| Node.js | Recommended: 20+ |
| React | ^19.2.5 |
| React DOM | ^19.2.5 |
| TypeScript | ^5.4.3 |
| Vite | ^8.0.10 |
| Material UI | ^9.0.0 |
| MUI Icons | ^9.0.0 |
| Emotion React | ^11.14.0 |
| Emotion Styled | ^11.14.1 |
| ESLint | ^10.2.1 |
| TypeScript ESLint | ^8.58.2 |
| Vite React Plugin | ^6.0.1 |

## Plugins And Tooling

- `@vitejs/plugin-react` for React support in Vite
- `eslint-plugin-react-hooks` for React Hooks lint rules
- `eslint-plugin-react-refresh` for React Fast Refresh lint rules
- `@mui/icons-material` for Material UI icons
- `@emotion/react` and `@emotion/styled` for MUI styling support

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

## Node Version

This project does not currently include an `.nvmrc` file or an `engines.node` field in `package.json`.

Recommended Node.js version: 20+

For exact reproducibility later, add an `.nvmrc` file and a matching `engines` field in `package.json`.

## Project Status

This is a learning project for practicing React components, props, state, forms, modals, and drag-and-drop interactions.

## Important

Tasks are stored in React state only. There is no database, API, or local storage persistence yet.

## Notes

Tasks will reset when the page is refreshed.
