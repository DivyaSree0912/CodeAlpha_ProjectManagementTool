import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SearchFilter from "../components/SearchFilter.jsx";
import TaskItem from "../components/TaskItem.jsx";

export default function TasksPage({
  projects,
  tasksByProject,
  loading,
  onUpdateTask,
  onDeleteTask,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const allTasks = useMemo(
    () =>
      projects.flatMap((project) =>
        (tasksByProject[project._id] || []).map((task) => ({
          ...task,
          projectTitle: project.title,
        }))
      ),
    [projects, tasksByProject]
  );
  const filteredTasks = allTasks.filter((task) => {
    const matchesSearch = `${task.title} ${task.projectTitle}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesSearch && (status === "All" || task.status === status);
  });

  return (
    <>
      <h2 className="section-title">All Tasks</h2>
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        searchLabel="Search tasks or project names..."
      />
      {loading ? (
        <p className="loading-state">Loading tasks...</p>
      ) : filteredTasks.length ? (
        filteredTasks.map((task) => (
          <section className="card task-group" key={task._id}>
            <h3>
              <Link to={`/projects/${task.projectId}`}>{task.projectTitle}</Link>
            </h3>
            <TaskItem
              task={task}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
            />
          </section>
        ))
      ) : (
        <div className="empty-state">
          <h2>No matching tasks</h2>
          <p>Create tasks from a project or adjust your filters.</p>
          <Link className="text-link" to="/projects">Browse projects</Link>
        </div>
      )}
    </>
  );
}
