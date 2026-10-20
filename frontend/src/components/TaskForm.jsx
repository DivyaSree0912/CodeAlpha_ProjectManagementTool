import React, { useState } from "react";

export default function TaskForm({
  initialTask,
  onSubmit,
  onCancel,
  idPrefix = "task",
}) {
  const [title, setTitle] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(initialTask?.description || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError("Task title is required.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSubmit({ title: cleanTitle, description: description.trim() });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="task-form app-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor={`${idPrefix}-title`}>
        Task title
      </label>
      <input
        id={`${idPrefix}-title`}
        required
        maxLength={120}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Task Title"
      />
      <label className="visually-hidden" htmlFor={`${idPrefix}-description`}>
        Task description
      </label>
      <input
        id={`${idPrefix}-description`}
        maxLength={1000}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder="Task Description"
      />
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : initialTask ? "Save Task" : "Add Task"}
        </button>
        {onCancel && (
          <button type="button" className="secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
