import "./index.css";
import React, { useState } from "react";

function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();
      if (data.docs.length === 0) {
        setError("No books found.");
      } else {
        setBooks(data.docs.slice(0, 100)); // limit to 100 results
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1> Book Finder</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchBooks}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="book-list">
        {books.map((book, index) => (
          <div className="book-card" key={index}>
            <h3>{book.title}</h3>
            <p>
              <strong>Author:</strong>{" "}
              {book.author_name ? book.author_name.join(", ") : "Unknown"}
            </p>
            <p>
              <strong>First Published:</strong>{" "}
              {book.first_publish_year || "N/A"}
            </p>
            <p>
              <strong>Editions:</strong> {book.edition_count}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookFinder;
