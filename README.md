# GitHub Profile Card

A GitHub profile viewer built with React.
Search any GitHub username and instantly see their profile, stats, and latest repositories.

## Live Demo
[View it live](https://ggencas2.github.io/github-card)

## Screenshot
![GitHub Profile Card screenshot](screenshot.png)

## Features
- Search any GitHub username instantly
- Displays avatar, name, bio, and location
- Shows public repo count, followers, and following stats
- Direct link to the user's GitHub profile
- Latest 6 repositories — sorted by most recently updated
- Repo cards show name, description, language, and star count
- Stars only show when count is greater than 0
- Parallel API requests — user and repos fetched simultaneously
- Loading spinner while fetching
- Specific error message for usernames that don't exist (404)
- Loads your own profile on startup — no blank state

## Tech stack
- React 18 — function components, useState, useEffect
- GitHub REST API — no API key required, free public access
- Vite — development server and build tool
- CSS3 — dark theme, responsive grid, spinner animation

## What I learned building this
- `Promise.all` for parallel API requests — fires both fetch calls
  simultaneously instead of sequentially, cutting load time in half
- `AbortController` to cancel stale requests — prevents a slow earlier
  request from overwriting results from a faster later one
- Passing `setState` directly as a prop — `onSearch={setUsername}` works
  because the function signature matches, no wrapper needed
- `user.name || user.login` — fallback values for optional API fields
  that GitHub returns as null when not set
- Handling specific HTTP status codes — 404 gets a friendly "user not found"
  message instead of a generic error
- `rel="noreferrer"` security attribute for all `target="_blank"` links
- Destructuring props from API responses to avoid dot notation in JSX
- Multiple UI states managed cleanly — loading, error, success, empty

## Challenges
- Vite 8 OXC parser rejecting dot notation inside JSX curly braces —
  fixed by destructuring all object properties into variables before
  the return statement, avoiding `{user.property}` patterns entirely
- Parallel fetching with `Promise.all` — learned to destructure both
  responses at once: `const [userRes, reposRes] = await Promise.all([...])`

## API endpoints used
```
GET https://api.github.com/users/{username}
GET https://api.github.com/users/{username}/repos?sort=updated&per_page=6
```
No API key required — GitHub allows 60 unauthenticated requests per hour.

## Component structure
```
App.jsx                 ← owns all state (username, user, repos, loading, error)
├── SearchBar           ← controlled input, fires onSearch on submit
├── ProfileCard         ← displays avatar, bio, stats, GitHub link
└── RepoList            ← renders repo grid, handles empty state
```

## How to run it locally
1. Clone the repo:
   ```bash
   git clone https://github.com/ggencas2/github-card.git
   ```
2. Install dependencies:
   ```bash
   cd github-card
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173`
