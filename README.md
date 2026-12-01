# Personal Space — Todo

A calm, responsive todo list built with React, TypeScript, Vite, and Sass.

## Design note

The visual design was generated with AI assistance to speed up development; the rest of the code was written by me.

## Features

- Switch between Standard and Async todo modes; each mode has its own Redux state
- Standard mode keeps tasks in the client-side Redux store
- Async mode fetches sample tasks from JSONPlaceholder and sends new-task requests
- Add tasks using the button or Enter key
- Mark tasks complete and remove them
- Track small wins with the counter
- Responsive layout with accessible controls

The Async mode uses JSONPlaceholder, a demo API. Its write requests are simulated
and are not persisted by the service.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Lint

```sh
npm run lint
```

GitHub Pages deployment is automated with GitHub Actions whenever changes are
pushed to `main`.
