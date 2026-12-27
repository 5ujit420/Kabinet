import { apiRequest } from "./apiClient";

// Book create, read, update, and delete requests.
export async function create(newBook) {
  return await apiRequest("/books", {
    method: "POST",
    body: JSON.stringify(newBook),
  });
}

export async function read() {
  // Flatten the API's nested book object for the shelf components.
  return (await apiRequest("/books")).map((entry) => ({
    id: entry.id,
    title: entry.book.title,
    author: entry.book.author,
    status: entry.status,
  }));
}

export async function updateBook(id, status) {
  return await apiRequest(
    `/books/${id}?new_status=${encodeURIComponent(status)}`,
    {
      method: "PATCH",
    },
  );
}

export async function deleteBook(id) {
  return await apiRequest(`/books/${id}`, {
    method: "DELETE",
    body: JSON.stringify(id),
  });
}
