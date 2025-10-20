import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuote } from "../features/quoteSlice";

const QuoteBox = () => {
  const dispatch = useDispatch();
  const { quote, status, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchQuote());
  }, [dispatch]);

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-[400px] text-center">
      <h1 className="text-2xl font-bold text-indigo-600 mb-4">
        Random Quote Generator
      </h1>

      {status === "loading" && (
        <p className="text-gray-500 animate-pulse">Fetching quote...</p>
      )}

      {status === "failed" && (
        <p className="text-red-500">Error: {error}</p>
      )}

      {status === "succeeded" && quote && (
        <>
          <p className="text-gray-700 italic text-lg mb-3">
            “{quote.content}”
          </p>
          <p className="text-sm text-gray-500 mb-5">— {quote.author}</p>
        </>
      )}

      <button
        onClick={() => dispatch(fetchQuote())}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg transition-all"
      >
        New Quote
      </button>
    </div>
  );
};

export default QuoteBox;
