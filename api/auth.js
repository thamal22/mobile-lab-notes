import { API_URL } from "./notes";
import { saveSession } from "./session";

async function send(path, email, password) {
  const url = API_URL.replace("/notes", "/auth/" + path);
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, password: password }),
    });
  } catch (err) {
    throw new Error("Cannot reach the server. Is it running?");
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message);
  }
  await saveSession(data.token);
}

export function login(email, password) {
  return send("login", email, password);
}

export function register(email, password) {
  return send("register", email, password);
}
