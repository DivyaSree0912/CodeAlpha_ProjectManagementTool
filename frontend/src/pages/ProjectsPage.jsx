import React, { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";
import SearchFilter from "../components/SearchFilter.jsx";

export default function ProjectsPage({
  projects,
  tasksByProject,
  loading,
  onCreateProject,
  onDeleteProject,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const filteredProjects = useMemo(
    () =>
      projects.filter((project) =>
        project.title.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [projects, search]
  );

  return (
    <>
      <ProjectForm onSubmit={onCreateProject} />
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />
      <h2 className="section-title">Projects</h2>
      {loading ? (
        <p className="loading-state">Loading projects...</p>
      ) : filteredProjects.length ? (
        filteredProjects.map((project) => {
          const allTasks = tasksByProject[project._id] || [];
          return (
            <ProjectCard
              key={project._id}
              project={project}
              tasks={allTasks}
              taskFilter={status}
              onCreateTask={onCreateTask}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
              onDeleteProject={onDeleteProject}
            />
          );
        })
      ) : (
        <div className="empty-state">
          <h2>No matching projects</h2>
          <p>Try another search or create a new project.</p>
        </div>
      )}
    </>
  );
}
