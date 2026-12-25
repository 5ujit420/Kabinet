import { useState } from "react";

export function BookCard({
  id,
  title,
  author,
  status,
  onDelete,
  onStatusChange,
}) {
  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    border: "2px solid white",
    padding: "15px",
    margin: "20px",
    textAlign: "left",
  };

  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleRemove() {
    setIsDeleting(true);
    try {
      await onDelete(id);
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleStatusChange(e) {
    setIsUpdating(true);
    try {
      await onStatusChange(id, e.target.value);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <article className="book-card" style={cardStyle}>
      <h2>{title}</h2>
      <h5>{author}</h5>
      <select
        name="status"
        onChange={handleStatusChange}
        value={status}
        disabled={isUpdating}
      >
        <option value="READING">Reading</option>
        <option value="WISHLIST">Wishlist</option>
        <option value="COMPLETED">Completed</option>
        <option value="DROPPED">Dropped</option>
      </select>
      <button onClick={handleRemove} disabled={isDeleting}>
        {isDeleting ? "Removing..." : "Remove"}
      </button>
    </article>
  );
}
