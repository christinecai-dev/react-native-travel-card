# React Native Travel Card

A simple single-page React Native app built with Expo. The app displays a destination card, an interactive packing list, and a weather selector on one screen.

## Features

- `DestinationCard` displays a city and country and lets the user toggle between `Save Destination` and `Saved ✓`.
- `PackingList` shows five travel items and lets the user mark each one packed or unpacked.
- `WeatherMood` shows three weather options and updates a message based on the user’s selection.

## Tech Stack

- React Native
- Expo
- JavaScript
- React Hooks with `useState`

## Project Structure

```text
.
├── App.js
├── components
│   ├── DestinationCard.jsx
│   ├── PackingList.jsx
│   └── WeatherMood.jsx
├── app.json
├── index.js
├── package.json
└── assets
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npm start
```

3. Open the app in Expo Go by scanning the QR code, or launch the iOS simulator / Android emulator from the Expo menu.

## Learning Goals

This project was built to practice:

- creating React Native components in separate files
- importing components into a main app screen
- passing props between components
- using `useState` for interactive UI behavior
- applying basic styling with `StyleSheet`

## Author

Christine Cai
