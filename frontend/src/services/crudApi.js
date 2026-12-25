import { apiRequest } from "./apiClient";

export async function create(newBook) {
  return await apiRequest("/books", {
    method: "POST",
    body: JSON.stringify(newBook),
  });
}

export async function read() {
  return (await apiRequest("/books")).map((entry) => ({
    id: entry.id,
    title: entry.book.title,
    author: entry.book.author,
    status: entry.status,
  }));
}

export async function updateBook(id, status) {
  console.log("test");
  return await apiRequest(`/books/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ id, status }),
  });
}

export async function deleteBook(id) {
  return await apiRequest(`/books/${id}`, {
    method: "DELETE",
    body: JSON.stringify(id),
  });
}
