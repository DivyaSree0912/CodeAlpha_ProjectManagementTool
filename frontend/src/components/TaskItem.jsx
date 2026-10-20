import React, { useState } from "react";
import TaskForm from "./TaskForm.jsx";

function statusClass(status) {
  if (status === "Completed") return "status-completed";
  if (status === "In Progress") return "status-progress";
  return "status-todo";
}

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [actionError, setActionError] = useState("");

  async function updateTask(fields) {
    setActionError("");
    try {
      await onUpdate(task._id, fields);
    } catch (error) {
      setActionError(error.message);
    }
  }

  async function deleteTask() {
    setActionError("");
    try {
      await onDelete(task._id);
    } catch (error) {
      setActionError(error.message);
    }
  }

  if (editing) {
    return (
      <div className="task task-editing">
        <TaskForm
          initialTask={task}
          idPrefix={`task-edit-${task._id}`}
          onSubmit={async (fields) => {
            await onUpdate(task._id, fields);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </div>
    );
  }

  return (
    <article className="task">
      <div className="task-info">
        <h4>{task.title}</h4>
        <p>{task.description || "No description"}</p>
        {actionError && <p className="form-error" role="alert">{actionError}</p>}
      </div>
      <div className="task-right">
        <span className={statusClass(task.status)}>{task.status}</span>
        <label className="visually-hidden" htmlFor={`status-${task._id}`}>
          Update status for {task.title}
        </label>
        <select
          id={`status-${task._id}`}
          value={task.status}
          onChange={(event) =>
            updateTask({ status: event.target.value })
          }
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button className="edit-btn" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button className="delete-btn" onClick={deleteTask}>
          Delete
        </button>
      </div>
    </article>
  );
}
