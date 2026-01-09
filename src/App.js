import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
const STORAGE_KEY = "notes-app-v1";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState("");
  const [query, setQuery] = useState("");
  const [sortDesc, setSortDesc] = useState(true);
  const [dark, setDark] = useState(false);

  const inputRef = useRef(null);
  const editInputRef = useRef(null);

  // Load
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setNotes(parsed);
      } catch {
        // ignore
      }
    }
  }, []);

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  // Focus new input on load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Focus edit input
  useEffect(() => {
    if (editing && editInputRef.current) {
      setTimeout(() => editInputRef.current?.focus(), 50);
    }
  }, [editing]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = notes.filter((n) => n.text.toLowerCase().includes(q));
    list = list.sort((a, b) =>
      sortDesc ? b.updatedAt - a.updatedAt : a.updatedAt - b.updatedAt
    );
    return list;
  }, [notes, query, sortDesc]);

  const addNote = () => {
    const text = newNote.trim();
    if (!text) return;
    const now = Date.now();
    const note = {
      id: crypto?.randomUUID ? crypto.randomUUID() : String(now) + Math.random().toString(16).slice(2),
      text,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((n) => [note, ...n]);
    setNewNote("");
    inputRef.current?.focus();
  };

  const startEdit = (note) => {
    setEditing(note.id);
    setEditText(note.text);
  };

  const saveEdit = () => {
    if (!editing) return;
    const text = editText.trim();
    if (!text) {
      cancelEdit();
      return;
    }
    setNotes((prev) =>
      prev.map((n) => (n.id === editing ? { ...n, text, updatedAt: Date.now() } : n))
    );
    setEditing(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditText("");
  };

  const deleteNote = (id) => {
    const ok = window.confirm("Delete this note?");
    if (!ok) return;
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const timeAgo = (ts) => {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    const d = Math.floor(diff / 86400);
    return `${d}d ago`;
  };

  useEffect(() => {
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <div className="container">
        <header className="header">
          <div className="brand">
            <span className="icon" aria-label="notes-icon">🗒️</span>
            <h1>My Notes App</h1>
            <span className="meta">{notes.length} note{notes.length !== 1 ? "s" : ""}</span>
          </div>

          <div className="toolbar" role="group" aria-label="header-controls">
            <input
              className="input search"
              placeholder="Search notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              className="btn"
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
              title="Dark / Light mode"
            >
              {dark ? "Light" : "Dark"}
            </button>
            <button
              className="btn"
              onClick={() => setSortDesc((s) => !s)}
              aria-label="Sort order"
              title="Sort by date"
            >
              Sort: {sortDesc ? "Newest" : "Oldest"}
            </button>
          </div>
        </header>

        <section className="grid" aria-label="notes-grid">
          <div className="card add-card" style={{ gridColumn: "1 / -1" }}>
            <div className="full">
              <label className="meta" htmlFor="newNote">Add a new note</label>
              <textarea
                id="newNote"
                ref={inputRef}
                className="textarea"
                rows={3}
                placeholder="Write something meaningful..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
              />
              <div className="row" style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span className="meta">{newNote.trim().length} chars</span>
                <button className="btn primary" onClick={addNote} aria-label="Add note">
                  Add Note
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="empty" style={{ gridColumn: "1 / -1" }}>
              No notes found. Try adding one!
            </div>
          )}

          {filtered.map((n) => (
            <div key={n.id} className="card" aria-label={`note-${n.id}`}>
              {editing === n.id ? (
                <div className="note-edit" style={{ width: "100%" }}>
                  <textarea
                    ref={editInputRef}
                    className="textarea"
                    rows={3}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) saveEdit();
                      if (e.key === "Escape") cancelEdit();
                    }}
                    aria-label="Edit note"
                  />
                  <div className="row" style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <button className="btn primary" onClick={saveEdit}>Save</button>
                    <button className="btn" onClick={cancelEdit}>Cancel</button>
                    <span className="meta" style={{ alignSelf: "center" }}>
                      {editText.trim().length} chars
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ width: "100%" }}>
                  <div className="note-text" style={{ whiteSpace: "pre-wrap" }}>{n.text}</div>
                  <div className="meta" style={{ marginTop: 6 }}>
                    Created {timeAgo(n.createdAt)} • Updated {timeAgo(n.updatedAt)}
                    <span style={{ marginLeft: 8 }}>{n.text.length} chars</span>
                  </div>
                </div>
              )}
              <div className="note-actions" aria-label="note-actions">
                {editing === n.id ? (
                  <span className="meta" style={{ alignSelf: "center" }}>Editing</span>
                ) : (
                  <>
                    <button className="btn" onClick={() => startEdit(n)} aria-label="Edit note">
                      Edit
                    </button>
                    <button className="btn danger" onClick={() => deleteNote(n.id)} aria-label="Delete note">
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}