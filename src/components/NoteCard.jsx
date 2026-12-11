
function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">

      <div className="note-top">
        <span className="note-icon">📝</span>
        <span className="note-date">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
      </div>

      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <div className="note-actions">
        <button
          className="edit-btn"
          onClick={() => onEdit(note)}
        >
          ✏ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(note.id)}
        >
          🗑 Delete
        </button>
      </div>

    </div>
  );
}

export default NoteCard;
