
import { useState } from "react";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

function Home({ notes, setNotes }) {
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Save or update note
  const handleSave = (data) => {
    if (editingNote) {
      setNotes(
        notes.map((note) =>
          note.id === editingNote.id
            ? {
                ...note,
                ...data,
                updatedAt: new Date().toISOString()
              }
            : note
        )
      );

      setEditingNote(null);
    } else {
      const newNote = {
        id: crypto.randomUUID(),
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setNotes([newNote, ...notes]);
    }

    setShowForm(false);
  };

  // Edit note
  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete note
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (confirmDelete) {
      setNotes(notes.filter((note) => note.id !== id));

      if (editingNote?.id === id) {
        setEditingNote(null);
        setShowForm(false);
      }
    }
  };

  // Search notes
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleCancel = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  return (
    <main className="main-container">

      <section className="welcome-section">
        <div>
          <p className="small-heading">
            YOUR PERSONAL WORKSPACE
          </p>

          <h1>My Notes</h1>

          <p className="subtitle">
            Capture your thoughts and organize your ideas.
          </p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            if (showForm && !editingNote) {
              setShowForm(false);
            } else {
              setEditingNote(null);
              setShowForm(true);
            }
          }}
        >
          + Create Note
        </button>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <span>Total Notes</span>
          <h2>{notes.length}</h2>
        </div>

        <div className="stat-card">
          <span>Search Results</span>
          <h2>{filteredNotes.length}</h2>
        </div>
      </section>

      {showForm && (
        <NoteForm
          onSave={handleSave}
          editingNote={editingNote}
          onCancel={handleCancel}
        />
      )}

      <section className="notes-section">

        <div className="notes-heading">
          <h2>All Notes</h2>
          <span>{filteredNotes.length} notes found</span>
        </div>

        <input
          type="search"
          className="search-input"
          placeholder="🔍 Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredNotes.length > 0 ? (

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

        ) : (

          <div className="empty-state">
            <div className="empty-icon">📒</div>

            <h3>
              {search
                ? "No matching notes found"
                : "No notes yet!"}
            </h3>

            <p>
              {search
                ? "Try another keyword."
                : "Create your first note to get started."}
            </p>
          </div>

        )}

      </section>
    </main>
  );
}

export default Home;
