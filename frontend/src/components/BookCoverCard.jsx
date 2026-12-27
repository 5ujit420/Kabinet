import "./BookCoverCard.css";

// Renders the decorative book cover that opens the add-book form.
export function BookCoverCard({ onClick }) {
  return (
    <button
      className="book-cover-card"
      type="button"
      aria-label="Add a book"
      onClick={onClick}
    >
      <span className="book-cover-card-bottom" aria-hidden="true" />
      <span className="book-cover-card-pages" aria-hidden="true" />
      <span className="book-cover-card-cover">
        <span className="book-cover-card-spine" aria-hidden="true" />
        <span className="book-cover-card-content">
          <span className="book-cover-card-title">
            The Shape
            <br />
            of Silence
          </span>
          <span className="book-cover-card-author">MIRA VALE</span>
        </span>
      </span>
    </button>
  );
}
