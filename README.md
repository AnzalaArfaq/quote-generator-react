# 🌟 Daily Inspiration Quote Generator

A clean, minimalist React application that fetches and displays random quotes. This project serves as an excellent demonstration of core React concepts, including state management, asynchronous data fetching, and handling various UI states (loading, success, and error).

## ✨ Features

*   **Random Quote Fetching:** Automatically retrieves a random quote on initial load and whenever the user requests a new one.
*   **Graceful Loading States:** Implements a skeleton loader ("Fetching Wisdom...") to provide visual feedback while data is being fetched.
*   **Error Handling:** Robust error catching that displays a friendly UI and a "Try Again" button if the API request fails.
*   **Component Separation:** Follows the Container/Presenter pattern by separating the data fetching logic (`App.js`) from the UI rendering (`QuoteBox.js`).

## 🛠️ Tech Stack

*   **Frontend:** React (using Functional Components)
*   **Hooks Used:** `useState`, `useEffect`, `useCallback`
*   **Styling:** Vanilla CSS
*   **API:** [DummyJSON Quotes API](https://dummyjson.com/docs/quotes)

## 📂 Project Structure

```text
src/
├── App.js                 # Main container: Manages state and API calls
├── index.css              # Global styles
└── components/
    └── QuoteBox.js        # Presentational component: Renders the UI

🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.
Prerequisites

You will need Node.js and npm installed on your computer.
Installation

    Clone the repository:
    Bash

    git clone [https://github.com/your-username/daily-inspiration-react.git](https://github.com/your-username/daily-inspiration-react.git)
    cd daily-inspiration-react

    Install the dependencies:
    Bash

    npm install

    Start the development server:
    Bash

    npm run dev
    # or npm start (depending on your setup, e.g., Vite vs. Create React App)

    View the app:
    Open your browser and navigate to the local URL provided in your terminal (usually http://localhost:5173 or http://localhost:3000).

💡 What I Learned

This project was built to practice and reinforce React fundamentals:

    Using fetch inside React components.

    Understanding the component lifecycle with useEffect.

    Using useCallback to memoize functions and prevent unnecessary re-renders.

    Managing complex UI states (Loading vs. Data vs. Error).

📝 License

This project is open-source and available under the MIT License.