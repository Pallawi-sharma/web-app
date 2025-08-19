import React from "react";
import {useNavigate } from "react-router-dom";
const ApplicationList = ({
  applications,
  highlightedId,
  setHighlightedId,
  onClick,
}) => {
  const navigate = useNavigate();
  return (
    <>
      <ul className="application-list">
        {applications.map((app) => (
          <li
            key={app.id}
            className={highlightedId === app.id ? "highlighted" : ""}
            onMouseEnter={() => setHighlightedId(app.id)}
            onMouseLeave={() => setHighlightedId(null)}
            onClick={() => onClick?.(app.id)}
          >
            <strong>Title: {app.title}</strong>
            <p>Status: {app.status}</p>
          </li>
        ))}
      </ul>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: "2rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#555",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
        }}
      >
        ← Back
      </button>
    </>
  );
};

export default React.memo(ApplicationList);
