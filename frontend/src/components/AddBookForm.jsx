import { useState } from "react";
import { create } from "../services/crudApi";
import "./AddBookForm.css";
import "./LoginForm.css";

// Collects book details and submits them to the books API.
export function AddBookForm({ handleAddBook, onBookAdded }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("READING");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await create({ title, author, status });
      // Convert the nested API response to the shape used by BookCard.
      const newBook = {
        id: res.id,
        title: res.book.title,
        author: res.book.author,
        status: res.status,
      };

      handleAddBook(newBook);
      setTitle("");
      setAuthor("");
      setStatus("READING");
      onBookAdded?.();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="form-card add-book-form" onSubmit={handleSubmit}>
      <header className="form-card-header">
        <div className="add-book-heading">
          <span className="auth-brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <div className="form-card-heading">
            <p className="add-book-kicker">Add to collection</p>
            <h2 className="form-card-title">Add a book</h2>
            <p className="form-card-description">
              Enter the details to add a book to your shelf.
            </p>
          </div>
        </div>
      </header>
      <div className="form-card-content">
        {error && <p className="form-error">{error}</p>}
        <div className="form-card-fields">
          <div className="form-field">
            <label htmlFor="book-title">Title</label>
            <input
              id="book-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="book-author">Author</label>
            <input
              id="book-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select
              name="status"
              id="status"
              onChange={(e) => setStatus(e.target.value)}
              defaultValue={status}
            >
              <option value="READING">Reading</option>
              <option value="WISHLIST">Wishlist</option>
              <option value="COMPLETED">Completed</option>
              <option value="DROPPED">Dropped</option>
            </select>
          </div>
        </div>
        <footer className="form-card-footer">
          <button className="form-submit" type="submit">
            Add
          </button>
        </footer>
      </div>
    </form>
  );
}
