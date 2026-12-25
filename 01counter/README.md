# Sequence Counter
counter application built with React, JavaScript, and CSS.

## Project Information
- Project: Sequence Counter
- Organization: Foundry
- Category: Frontend Development
- Framework: React
- Build Tool: Vite
- Language: JavaScript
- Styling: CSS
- Complexity: Beginner
- Status: Completed

## Overview
It supports increment and decrement operations through a minimal user interface.

## Features

- Initializes the counter with a default value of 5.
- Increments the current value by one.
- Decrements the current value by one.
- Prevents decrementing below zero.

## Architecture

The application follows a single-component architecture.
The `App` component manages application state and user interactions.
React's `useState` Hook maintains the counter and validation message.

## State Management

| State | Initial Value | Description |
|---|---|---|
| count | 5 | Current counter value |
| msg | Empty string | Validation feedback |


## Project Structure

```text
sequence-counter/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
└── README.md
```

## Installation

```bash
git clone <repository-url>
cd sequence-counter
npm install
npm run dev
```

## Maintained By
Dasari Sivamani