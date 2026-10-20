import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { apiRequest } from "./api.js";
import Header from "./components/Header.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProjectDetailPage from "./pages/ProjectDetailPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";

export default function App() {
  const [projects, setProjects] = useState([]);
  const [tasksByProject, setTasksByProject] = useState({});
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [toast, setToast] = useState("");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const navigate = useNavigate();

  const refreshData = useCallback(async () => {
    setLoading(true);
    setPageError("");
    try {
      const loadedProjects = await apiRequest("/api/projects");
      const taskEntries = await Promise.all(
        loadedProjects.map(async (project) => [
          project._id,
          await apiRequest(`/api/tasks/project/${project._id}`),
        ])
      );
      setProjects(loadedProjects);
      setTasksByProject(Object.fromEntries(taskEntries));
    } catch (error) {
      setPageError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const runAction = useCallback(
    async (request, successMessage, afterSuccess = refreshData) => {
      const result = await request();
      await afterSuccess();
      setToast(successMessage);
      window.setTimeout(() => setToast(""), 3000);
      return result;
    },
    [refreshData]
  );

  const createProject = useCallback(
    (fields) =>
      runAction(
        () =>
          apiRequest("/api/projects/create", {
            method: "POST",
            body: JSON.stringify(fields),
          }),
        "Project created successfully"
      ),
    [runAction]
  );

  const updateProject = useCallback(
    (id, fields) =>
      runAction(
        () =>
          apiRequest(`/api/projects/update/${id}`, {
            method: "PUT",
            body: JSON.stringify(fields),
          }),
        "Project updated successfully"
      ),
    [runAction]
  );

  const deleteProject = useCallback(
    async (id) => {
      if (!window.confirm("Delete this project and its tasks?")) {
        return;
      }
      await runAction(
        () => apiRequest(`/api/projects/delete/${id}`, { method: "DELETE" }),
        "Project and its tasks deleted successfully"
      );
      if (window.location.pathname === `/projects/${id}`) navigate("/projects");
    },
    [navigate, runAction]
  );

  const createTask = useCallback(
    (projectId, fields) =>
      runAction(
        () =>
          apiRequest("/api/tasks/create", {
            method: "POST",
            body: JSON.stringify({ ...fields, projectId }),
          }),
        "Task created successfully"
      ),
    [runAction]
  );

  const updateTask = useCallback(
    (id, fields) => {
      const isStatusUpdate = Object.hasOwn(fields, "status");
      const endpoint = isStatusUpdate
        ? `/api/tasks/update/${id}`
        : `/api/tasks/edit/${id}`;
      return runAction(
        () =>
          apiRequest(endpoint, {
            method: "PUT",
            body: JSON.stringify(fields),
          }),
        "Task updated successfully"
      );
    },
    [runAction]
  );

  const deleteTask = useCallback(
    async (id) => {
      if (!window.confirm("Delete this task?")) return;
      await runAction(
        () => apiRequest(`/api/tasks/delete/${id}`, { method: "DELETE" }),
        "Task deleted successfully"
      );
    },
    [runAction]
  );

  const stats = useMemo(() => {
    const tasks = Object.values(tasksByProject).flat();
    return {
      projects: projects.length,
      completed: tasks.filter((task) => task.status === "Completed").length,
      progress: tasks.filter((task) => task.status === "In Progress").length,
      todo: tasks.filter((task) => task.status === "To Do").length,
    };
  }, [projects, tasksByProject]);

  return (
    <main className="container">
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((current) => !current)}
      />
      {pageError && (
        <div className="api-error" role="alert">
          <span>{pageError}</span>
          <button onClick={refreshData}>Retry</button>
        </div>
      )}
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              projects={projects}
              tasksByProject={tasksByProject}
              stats={stats}
              loading={loading}
              onDeleteProject={deleteProject}
            />
          }
        />
        <Route
          path="/projects"
          element={
            <ProjectsPage
              projects={projects}
              tasksByProject={tasksByProject}
              loading={loading}
              onCreateProject={createProject}
              onDeleteProject={deleteProject}
              onCreateTask={createTask}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          }
        />
        <Route
          path="/projects/:projectId"
          element={
            <ProjectDetailPage
              projects={projects}
              tasksByProject={tasksByProject}
              loading={loading}
              onUpdateProject={updateProject}
              onDeleteProject={deleteProject}
              onCreateTask={createTask}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          }
        />
        <Route
          path="/tasks"
          element={
            <TasksPage
              projects={projects}
              tasksByProject={tasksByProject}
              loading={loading}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          }
        />
        <Route
          path="*"
          element={
            <div className="empty-state">
              <h2>Page not found</h2>
              <a className="text-link" href="/">Return to dashboard</a>
            </div>
          }
        />
      </Routes>
      {toast && <div className="app-toast" role="status">{toast}</div>}
    </main>
  );
}
