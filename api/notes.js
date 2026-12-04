import { getToken } from "./session";

export const API_URL = "http://172.20.10.10:3000/api/notes";

function authFetch(url, options = {}) {
  options.headers = { ...options.headers, Authorization: "Bearer " + getToken() };
  return fetch(url, options);
}

async function check(res) {
  if (!res.ok) {
    throw new Error("Server answered " + res.status);
  }
  return res.json();
}

export async function getNotes() {
  const res = await authFetch(API_URL);
  return check(res);
}

export async function createNote(title) {
  const res = await authFetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: title }),
  });
  return check(res);
}

export async function updateNote(id, changes) {
  const res = await authFetch(API_URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  return check(res);
}

export async function deleteNote(id) {
  const res = await authFetch(API_URL + "/" + id, { method: "DELETE" });
  return check(res);
}