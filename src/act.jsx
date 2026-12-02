
import { useState } from "react";

function Activity({ name, description, task, reminder, completed, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task);

  function saveEdit(event) {
    event.preventDefault();
    const editedTitle = draft.trim();
    if (!editedTitle) return;
    onEdit(editedTitle);
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(task);
    setIsEditing(false);
  }

  return (
    <div className={`card${completed ? " completed" : ""}`}>
      <h2>{name}</h2>
      <p>{description}</p>
      {completed && <span className="status-badge">Completed</span>}
      {reminder && (
        <time className="task-reminder" dateTime={reminder}>
          Reminder: {new Date(reminder).toLocaleString()}
        </time>
      )}
      {isEditing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <input
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            autoFocus
          />
          <div className="card-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={cancelEdit}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <label>
            <input type="checkbox" checked={completed} onChange={onToggle} />
            <span>{task}</span>
          </label>
          <div className="card-actions">
            <button type="button" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-button" type="button" onClick={onDelete}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Activity;