
const QuoteBox = ({ quoteData, isLoading, error, onNewQuote }) => {
  if(error) { 
    return (
      <div className="quote-box error-state">
        <p>Error: {error}</p>
        <button type="button" className="btn outline" onClick={onNewQuote}>Try Again</button>
      </div>
    )
  }

  return (
    <div className="quote-box">
      <div className="quote-content">
        {isLoading ? (
          <div className="skeleton-loader">Fetching Wisdom...</div>
        ) : (
          <>
            <blockquote className="quote-text">
              "{quoteData.text}"
            </blockquote>
            <cite className="quote-author">— {quoteData.author}</cite>
          </>
        )}
      </div>
      <div className="action-area">
        <button button="button" className="btn primary" onClick={onNewQuote} disabled={isLoading}>
          {isLoading ? "Loading..." : "Get Another Quote"}
        </button>
      </div>
    </div>
  );
};

export default QuoteBox;