import React from "react";
import { NavLink } from "react-router-dom";

export default function Header({ darkMode, onToggleTheme }) {
  return (
    <>
      <header className="dashboard-header">
        <div>
          <h1>Project Management Dashboard</h1>
          <p>Track projects, tasks and progress</p>
        </div>
        <button id="themeToggle" onClick={onToggleTheme}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>
      <nav className="app-nav" aria-label="Main navigation">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
      </nav>
    </>
  );
}
