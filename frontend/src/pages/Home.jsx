import { useEffect, useState } from "react";
import { BookCard } from "../components/BookCard";
import { logout } from "../services/authApi";
import { deleteBook, read, updateBook } from "../services/crudApi";
import { AddBookForm } from "../components/AddBookForm";

export function Home() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    read()
      .then(setBooks)
      .catch((err) => setError(err.message));
  }, []);

  async function handleAddBook(newBook) {
    setBooks((prevBooks) => [newBook, ...prevBooks]);
  }

  async function handleRemoveBook(bookId) {
    setError(null);
    try {
      await deleteBook(bookId);
      setBooks((prevBooks) => prevBooks.filter((book) => book.id != bookId));
    } catch (err) {
      setError(err.message || "Failed to remove book.");
    }
  }

  async function handleStatusChange(bookId, newStatus) {
    setError(null);
    try {
      await updateBook(bookId, newStatus);
      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === bookId ? { ...book, status: newStatus } : book,
        ),
      );
    } catch (err) {
      setBooks(err.message || "Failed to update status.");
    }
  }

  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "1.5rem",
    marginTop: "1.5rem",
  };

  return (
    <main>
      <nav>
        <button onClick={logout}>Log Out</button>
      </nav>
      <p>Your Personal book shelf!!!</p>
      <AddBookForm handleAddBook={handleAddBook} />
      {error && <p>{error}</p>}
      <div className="container" style={containerStyle}>
        {books.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            title={book.title}
            author={book.author}
            status={book.status}
            onDelete={handleRemoveBook}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
    </main>
  );
}
