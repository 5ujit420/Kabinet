import { useLayoutEffect, useRef } from "react";
import "./BookCoverCard.css";

const MIN_CARD_TEXT_FONT_SIZE = 8;

function fitCardText(element) {
  if (!element) {
    return;
  }

  element.style.fontSize = "";
  element.style.overflowWrap = "";

  const defaultFontSize = Number.parseFloat(
    window.getComputedStyle(element).fontSize,
  );
  let fontSize = defaultFontSize;

  while (
    element.scrollWidth > element.clientWidth &&
    fontSize > MIN_CARD_TEXT_FONT_SIZE
  ) {
    fontSize = Math.max(MIN_CARD_TEXT_FONT_SIZE, fontSize - 1);
    element.style.fontSize = `${fontSize}px`;
  }

  if (element.scrollWidth > element.clientWidth) {
    element.style.overflowWrap = "anywhere";
  }
}

export function BookCoverCard({
  id,
  title,
  author,
  status,
  statusOptions,
  isOpen,
  isUpdatingStatus,
  onStatusChange,
  onToggle,
}) {
  const titleRef = useRef(null);
  const authorRef = useRef(null);

  useLayoutEffect(() => {
    fitCardText(titleRef.current);
    fitCardText(authorRef.current);
  }, [title, author]);

  return (
    <div className={`book-cover-card ${isOpen ? "is-open" : ""}`}>
      {/* Back cover */}
      <span className="book-cover-card-back" aria-hidden="true" />

      {/* Page block and its status controls */}
      <div className="book-cover-card-pages">
        <fieldset
          className="book-cover-card-status"
          disabled={!isOpen || isUpdatingStatus}
          aria-hidden={!isOpen}
        >
          <legend>Reading status</legend>
          {statusOptions.map((option) => (
            <label className="book-status-option" key={option.value}>
              <input
                type="radio"
                name={`book-status-${id}`}
                value={option.value}
                checked={status === option.value}
                onChange={() => onStatusChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      {/* Front cover */}
      <button
        className="book-cover-card-cover"
        type="button"
        aria-label={`${isOpen ? "Close" : "Open"} ${title}`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="book-cover-card-inner" aria-hidden="true" />

        <span className="book-cover-card-spine" aria-hidden="true" />

        <span className="book-cover-card-content">
          <span className="book-cover-card-title" ref={titleRef}>
            {title}
          </span>

          <span className="book-cover-card-author" ref={authorRef}>
            {author}
          </span>
        </span>
      </button>
    </div>
  );
}
