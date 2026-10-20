import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard.jsx";
import StatsGrid from "../components/StatsGrid.jsx";

export default function DashboardPage({
  projects,
  tasksByProject,
  stats,
  loading,
  onDeleteProject,
}) {
  return (
    <>
      <StatsGrid values={stats} />
      <section className="page-heading">
        <h2>Recent Projects</h2>
        <Link className="text-link" to="/projects">View all projects →</Link>
      </section>
      {loading ? (
        <p className="loading-state">Loading projects...</p>
      ) : projects.length ? (
        projects.slice(0, 3).map((project) => (
          <ProjectCard
            key={project._id}
            project={project}
            tasks={tasksByProject[project._id] || []}
            showTasks={false}
            onDeleteProject={onDeleteProject}
          />
        ))
      ) : (
        <div className="empty-state">
          <h2>📁 No Projects Yet</h2>
          <p>Create your first project to get started.</p>
          <Link className="text-link" to="/projects">Create a project</Link>
        </div>
      )}
    </>
  );
}
