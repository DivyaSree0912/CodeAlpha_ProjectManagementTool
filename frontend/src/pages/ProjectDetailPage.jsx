import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard.jsx";
import ProjectForm from "../components/ProjectForm.jsx";

export default function ProjectDetailPage({
  projects,
  tasksByProject,
  loading,
  onUpdateProject,
  onDeleteProject,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const { projectId } = useParams();
  const project = projects.find((item) => item._id === projectId);
  const [editing, setEditing] = useState(false);

  useEffect(() => setEditing(false), [projectId]);

  if (!project) {
    if (loading) return <p className="loading-state">Loading project...</p>;
    return (
      <div className="empty-state">
        <h2>Project not found</h2>
        <p>The project may have been deleted or the link is invalid.</p>
        <Link className="text-link" to="/projects">Back to projects</Link>
      </div>
    );
  }

  return (
    <>
      <Link className="text-link back-link" to="/projects">← All projects</Link>
      {editing ? (
        <ProjectForm
          initialProject={project}
          onSubmit={async (fields) => {
            await onUpdateProject(project._id, fields);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <div className="detail-actions">
          <button className="edit-btn" onClick={() => setEditing(true)}>
            Edit Project
          </button>
        </div>
      )}
      <ProjectCard
        project={project}
        tasks={tasksByProject[project._id] || []}
        onCreateTask={onCreateTask}
        onUpdateTask={onUpdateTask}
        onDeleteTask={onDeleteTask}
        onDeleteProject={onDeleteProject}
      />
    </>
  );
}
