import React from "react";

export default function SearchFilter({
  search,
  onSearchChange,
  status,
  onStatusChange,
  searchLabel = "Search projects by title",
}) {
  return (
    <div className="card search-filter">
      <h2>🔍 Search &amp; Filter</h2>
      <label className="visually-hidden" htmlFor="search-input">
        {searchLabel}
      </label>
      <input
        id="search-input"
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={searchLabel}
      />
      {status !== undefined && (
        <>
          <label className="visually-hidden" htmlFor="status-filter">
            Filter tasks by status
          </label>
          <select
            id="status-filter"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </>
      )}
    </div>
  );
}
