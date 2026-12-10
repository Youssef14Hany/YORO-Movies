# YORO Movies

A movie-browsing web application built with **React 19**, **React Router**, and **Vite**. Browse a curated catalogue, search and filter movies, view movie details, and save favorites.

Built by **Youssef Hany** and **Omar Roshdy**.

## Features

- Home page with a hero section, feature cards, and team section.
- Movie catalogue featuring 20 titles.
- Search by movie title or director.
- Filter movies by category and sort the results.
- Keyboard-accessible movie details dialog with synopsis, director, runtime, and genres.
- Favorites saved in `localStorage`, so they remain after refreshing the page.
- Favorites counter in the navigation bar and a **Clear all** option.
- Generated SVG poster artwork; no external image service or API key is required.
- Responsive layout with a mobile navigation menu.
- Not-found (404) page.
- `HashRouter` for compatibility with static hosting.

## Tech Stack

- React 19
- React Router
- Vite
- JavaScript (ES Modules)
- CSS

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/Youssef14Hany/YORO-Movies.git
cd YORO-Movies
npm install
```

### Run the Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

The production build is generated in the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

### Run Linting

```bash
npm run lint
```

## Project Structure

```text
src/
├── assets/       # Project assets
├── components/   # Reusable UI components and pages
├── data/         # Movie catalogue data
├── hooks/        # Custom React hooks
├── App.jsx       # Application routes
├── App.css       # Application styles
├── index.css     # Global styles
└── main.jsx      # React entry point
public/           # Public assets
```

## Credits

**Youssef Hany** and **Omar Roshdy**
