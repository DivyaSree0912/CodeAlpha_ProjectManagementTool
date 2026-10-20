import React, { useState } from "react";
import { Link } from "react-router-dom";
import TaskForm from "./TaskForm.jsx";
import TaskItem from "./TaskItem.jsx";

export default function ProjectCard({
  project,
  tasks,
  showTasks = true,
  taskFilter = "All",
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
  onDeleteProject,
}) {
  const [actionError, setActionError] = useState("");
  const completed = tasks.filter((task) => task.status === "Completed").length;
  const remaining = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks =
    taskFilter === "All"
      ? tasks
      : tasks.filter((task) => task.status === taskFilter);

  async function deleteProject() {
    setActionError("");
    try {
      await onDeleteProject(project._id);
    } catch (error) {
      setActionError(error.message);
    }
  }

  return (
    <article className="project-card">
      <div className="project-header">
        <h2>
          <Link to={`/projects/${project._id}`}>{project.title}</Link>
        </h2>
        {onDeleteProject && (
          <button
            className="delete-project-btn"
            onClick={deleteProject}
          >
            Delete Project
          </button>
        )}
      </div>
      {actionError && <p className="form-error" role="alert">{actionError}</p>}
      <p>{project.description}</p>
      <div className="project-stats">
        <span>Total: {tasks.length}</span>
        <span>Completed: {completed}</span>
        <span>Remaining: {remaining}</span>
      </div>
      <div className="progress-section">
        <p>Progress: {progress}%</p>
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${project.title} completion`}
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
      {showTasks && (
        <>
          <h3>Tasks</h3>
          {onCreateTask && (
            <TaskForm
              idPrefix={`task-create-${project._id}`}
              onSubmit={(fields) => onCreateTask(project._id, fields)}
            />
          )}
          {visibleTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          ))}
          {visibleTasks.length === 0 && (
            <p>{tasks.length === 0 ? "No tasks yet. Add one to get started." : "No tasks match this status."}</p>
          )}
        </>
      )}
    </article>
  );
}
