import { useState, useEffect } from "react";
import NotesScreen from "../App";
import LoginScreen from "./LoginScreens";
import { loadSession, clearSession } from "../api/session";

export default function Start() {
  const [screen, setScreen] = useState("checking");

  async function checkSession() {
    const token = await loadSession();
    setScreen(token ? "notes" : "login");
  }

  useEffect(() => {
    checkSession();
  }, []);

  async function handleLogout() {
    await clearSession();
    setScreen("login");
  }

  if (screen === "checking") {
    return null;
  }
  if (screen === "login") {
    return <LoginScreen onLogin={() => setScreen("notes")} />;
  }
  return <NotesScreen onLogout={handleLogout} />;
}
