import { useState } from "react";
import { create } from "../services/crudApi";
import "./LoginForm.css";

export function AddBookForm({ handleAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("READING");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await create({ title, author, status });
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
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />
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
      <button type="submit">Add</button>
    </form>
  );
}
