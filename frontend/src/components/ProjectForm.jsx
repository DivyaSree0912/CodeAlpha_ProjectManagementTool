import React, { useState } from "react";

export default function ProjectForm({ initialProject, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialProject?.title || "");
  const [description, setDescription] = useState(
    initialProject?.description || ""
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    if (!cleanTitle || !cleanDescription) {
      setError("Project title and description are required.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSubmit({ title: cleanTitle, description: cleanDescription });
      if (!initialProject) {
        setTitle("");
        setDescription("");
      }
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card app-form" onSubmit={handleSubmit}>
      <h2>{initialProject ? "Edit Project" : "Create Project"}</h2>
      <label>
        Project title
        <input
          required
          maxLength={120}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Project Title"
        />
      </label>
      <label>
        Description
        <textarea
          required
          maxLength={1000}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Project Description"
        />
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : initialProject ? "Save Project" : "Create Project"}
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
