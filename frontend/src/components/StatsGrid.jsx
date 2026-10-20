import React from "react";

const stats = [
  ["Projects", "projects", "projects"],
  ["Completed", "completed", "completed"],
  ["In Progress", "progress", "progress"],
  ["To Do", "todo", "todo"],
];

export default function StatsGrid({ values }) {
  return (
    <section className="stats" aria-label="Project statistics">
      {stats.map(([label, key]) => (
        <article className="stat-card" key={key}>
          <h2>{values[key]}</h2>
          <p>{label}</p>
        </article>
      ))}
    </section>
  );
}
