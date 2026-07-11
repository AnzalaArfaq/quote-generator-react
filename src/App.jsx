import { useState, useEffect, useCallback } from "react";
import "./index.css"
import QuoteBox from "./components/QuoteBox";
function App() {
  const [quoteData, setQuoteData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRandomQuote = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) {
        throw new Error("Unable to fectch Data.");
      }

      const data = await res.json();

      setQuoteData({
        text: data.quote,
        author: data.author,
      });
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initFetch = async () => {
      await fetchRandomQuote();
    };
    initFetch();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="app-container">
      <main className="main-content">
        <h1>Daily Inspiration</h1>

        <QuoteBox 
          quoteData={quoteData}
          isLoading={isLoading}
          error={error}
          onNewQuote={fetchRandomQuote}
        />

      </main>
    </div>
  );
}
export default App;
