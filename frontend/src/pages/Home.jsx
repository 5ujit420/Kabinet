import { useEffect, useState } from "react";
import { BookCoverCard } from "../components/BookCard";
import { AddBookForm } from "../components/AddBookForm";
import { logout } from "../services/authApi";
import { read, updateBook } from "../services/crudApi";
import "./Home.css";

const BOOK_STATUS_FILTERS = [
  { value: "ALL", label: "All" },
  { value: "READING", label: "Reading" },
  { value: "WISHLIST", label: "Wishlist" },
  { value: "COMPLETED", label: "Completed" },
  { value: "DROPPED", label: "Dropped" },
];
const BOOK_STATUS_OPTIONS = BOOK_STATUS_FILTERS.filter(
  (filter) => filter.value !== "ALL",
);

export function Home() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [isAddBookFormOpen, setIsAddBookFormOpen] = useState(false);
  const [openBookId, setOpenBookId] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [isUpdatingBookStatus, setIsUpdatingBookStatus] = useState(false);

  useEffect(() => {
    read()
      .then(setBooks)
      .catch((err) => setError(err.message));
  }, []);

  function handleAddBook(newBook) {
    setBooks((currentBooks) => [newBook, ...currentBooks]);
    setIsAddBookFormOpen(false);
  }

  function handleBookToggle(bookId) {
    setOpenBookId((currentBookId) =>
      currentBookId === bookId ? null : bookId,
    );
  }

  async function handleBookStatusChange(bookId, status) {
    setIsUpdatingBookStatus(true);
    setError("");

    try {
      await updateBook(bookId, status);
      setBooks((currentBooks) =>
        currentBooks.map((book) =>
          book.id === bookId ? { ...book, status } : book,
        ),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUpdatingBookStatus(false);
    }
  }

  const statusCounts = {
    ALL: books.length,
    READING: 0,
    WISHLIST: 0,
    COMPLETED: 0,
    DROPPED: 0,
  };

  books.forEach((book) => {
    if (Object.prototype.hasOwnProperty.call(statusCounts, book.status)) {
      statusCounts[book.status] += 1;
    }
  });

  const selectedFilter = BOOK_STATUS_FILTERS.find(
    (filter) => filter.value === selectedStatus,
  );
  const filteredBooks =
    selectedStatus === "ALL"
      ? books
      : books.filter((book) => book.status === selectedStatus);

  return (
    <main className="home-page">
      <nav className="home-nav">
        <div className="home-brand">
          <span className="home-brand-name">Kabinet</span>
          <span className="home-brand-tagline">Your personal bookshelf</span>
        </div>
        <button type="button" onClick={logout}>
          Log Out
        </button>
      </nav>

      <section className="bookshelf-section" aria-label="My bookshelf">
        <header className="bookshelf-heading">
          <p className="bookshelf-kicker">Personal collection</p>
          <h1>My Library</h1>
          <p className="bookshelf-description">
            A place for every story you keep.
          </p>
        </header>

        <div className="book-filter-controls">
          <p className="book-filter-caption">Browse by reading status</p>
          <div
            className="book-filter-options"
            role="group"
            aria-label="Filter books by reading status"
          >
            {BOOK_STATUS_FILTERS.map((filter) => (
              <button
                key={filter.value}
                className={`book-filter-chip ${
                  selectedStatus === filter.value ? "is-active" : ""
                }`}
                type="button"
                aria-pressed={selectedStatus === filter.value}
                onClick={() => setSelectedStatus(filter.value)}
              >
                <span>{filter.label}</span>
                <span className="book-filter-count">
                  {statusCounts[filter.value]}
                </span>
              </button>
            ))}
          </div>
          <label className="book-filter-mobile">
            <span>Reading status</span>
            <select
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
            >
              {BOOK_STATUS_FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label} ({statusCounts[filter.value]})
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <p className="bookshelf-error" role="alert">
            {error}
          </p>
        )}

        {filteredBooks.length > 0 ? (
          <div className="bookshelf-grid">
            {filteredBooks.map((book) => (
              <BookCoverCard
                key={book.id}
                id={book.id}
                title={book.title}
                author={book.author}
                status={book.status}
                statusOptions={BOOK_STATUS_OPTIONS}
                isOpen={openBookId === book.id}
                isUpdatingStatus={isUpdatingBookStatus}
                onStatusChange={(status) =>
                  handleBookStatusChange(book.id, status)
                }
                onToggle={() => handleBookToggle(book.id)}
              />
            ))}
          </div>
        ) : (
          !error && (
            <div className="bookshelf-empty" role="status">
              <h2>
                {selectedStatus === "ALL"
                  ? "Your bookshelf is waiting."
                  : `No books in ${selectedFilter.label} yet.`}
              </h2>
              <p>
                {selectedStatus === "ALL"
                  ? "Add a book to begin your collection."
                  : "Try another status or view your full collection."}
              </p>
              {selectedStatus !== "ALL" && (
                <button
                  className="bookshelf-show-all"
                  type="button"
                  onClick={() => setSelectedStatus("ALL")}
                >
                  View all books ({books.length})
                </button>
              )}
            </div>
          )
        )}
      </section>

      {isAddBookFormOpen && (
        <div
          className="book-form-overlay"
          onClick={() => setIsAddBookFormOpen(false)}
        >
          <div
            className="book-form-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <AddBookForm
              handleAddBook={handleAddBook}
              onBookAdded={() => setIsAddBookFormOpen(false)}
            />
          </div>
        </div>
      )}

      <label className="add-book-control">
        <input
          className="add-book-hidden-trigger"
          type="checkbox"
          checked={isAddBookFormOpen}
          onChange={(event) => setIsAddBookFormOpen(event.target.checked)}
          aria-label="Show add book form"
        />
        <span className="add-book-toggle">
          <span className="add-book-toggle-circle" aria-hidden="true">
            <svg
              className="add-book-toggle-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="add-book-toggle-text">Add book</span>
        </span>
      </label>
    </main>
  );
}
