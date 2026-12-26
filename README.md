# TeamDeck

A clean, responsive team directory built with React, Vite, and Tailwind CSS. It showcases team member profiles in a modern card grid using modular, reusable React components.

## Features

* **Responsive Card Grid**: Adapts seamlessly across screen sizes (1 column on mobile, 2 on tablets, and 4 on desktop).
* **Modular Component Architecture**: Each profile card is broken down into focused sub-components (`ProfileImage`, `ProfileHeader`, `ProfileContact`, `ProfileRole`, and `ProfileBio`).
* **Clean Dark UI**: Styled with Tailwind CSS v4 on a dark canvas with balanced typography using Google Sans.
* **Structured Profile Data**: Displays 12 sample team members with photos, contact info, roles, experience levels, and short bios.

## Tech Stack

* **React**
* **Vite**
* **Tailwind CSS v4**
* **ESLint**

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository (or navigate to your project directory):

   ```bash
   cd teamdeck
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal (usually `http://localhost:5173`) to view the app.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode with Hot Module Replacement (HMR). |
| `npm run build` | Builds the app for production to the `dist` folder. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues. |

## Project Structure

```text
teamdeck/
├── index.html                  # Entry HTML file (sets title & dark theme background)
├── vite.config.js              # Vite & Tailwind CSS v4 configuration
├── eslint.config.js            # ESLint configuration
└── src/
    ├── App.jsx                 # Profile data and responsive grid layout
    ├── index.css               # Tailwind CSS import & Google Sans font setup
    ├── main.jsx                # React DOM entry point
    └── components/
        └── card/
            ├── Card.jsx            # Main card wrapper component
            ├── ProfileImage.jsx    # Circular profile avatar
            ├── ProfileHeader.jsx   # Team member name
            ├── ProfileContact.jsx  # Email and phone number
            ├── ProfileRole.jsx     # Job title and experience badge
            └── ProfileBio.jsx      # Short member biography
```

## Author

**Tanishq Shrivastava**

* [LinkedIn](https://www.linkedin.com/in/sdtanishq/)
* [GitHub](https://github.com/sdtanishq)

## License

This project is open source and available for personal and educational use.