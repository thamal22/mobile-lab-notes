import { useState, useEffect } from "react";
import { Text, FlatList, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Header from "./components/Header";
import NoteInput from "./components/NoteInput";
import NoteItem from "./components/NoteItem";
import ErrorBanner from "./components/ErrorBanner";
import EmptyState from "./components/EmptyState";
import { getNotes, createNote, updateNote, deleteNote } from "./api/notes";

export default function App({onLogout}) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadNotes() {
    setLoading(true);
    try {
      const data = await getNotes();
      setNotes(data);
      setError("");
    } catch (err) {
      setError("Cannot reach the server. Is it running?");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleAdd() {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const note = await createNote(title.trim());
      setNotes([...notes, note]);
      setTitle("");
      setError("");
    } catch (err) {
      setError("Cannot save the note. Try again.");
    }
    setSaving(false);
  }

  async function handleToggle(note) {
    try {
      const updated = await updateNote(note._id, { done: !note.done });
      setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));
    } catch (err) {
      setError("Cannot update the note. Try again.");
    }
  }

  async function handleDelete(note) {
    try {
      await deleteNote(note._id);
      setNotes(notes.filter((n) => n._id !== note._id));
    } catch (err) {
      setError("Cannot delete the note. Try again.");
    }
  }

  function confirmDelete(note) {
    Alert.alert("Delete note?", note.title, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => handleDelete(note) },
    ]);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-gray-100">
        <StatusBar style="dark" />
        <Header count={notes.length} />
        <Text className="px-6 text-green-700 font-semibold self-start" onPress={onLogout}>Log out </Text>
        {error ? <ErrorBanner message={error} onRetry={loadNotes} /> : null}
        {loading ? (
          <ActivityIndicator size="large" color="#16a34a" className="mt-8" />
        ) : null}
        <NoteInput value={title} onChangeText={setTitle} onAdd={handleAdd} saving={saving} />
        <FlatList
          className="px-6"
          data={notes}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <NoteItem
              title={item.title}
              done={item.done}
              onPress={() => handleToggle(item)}
              onLongPress={() => confirmDelete(item)}
            />
          )}
          ListEmptyComponent={loading || error ? null : <EmptyState />}
          refreshing={false}
          onRefresh={loadNotes}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}