import React from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";

export default function Projects() {
  return (
    <div className="pixel-box">
      <h1 className="title">All Projects</h1>

      <ul className="projects-list">
        {projects.map((p) => (
          <li key={p.id}>
            <Link className="project-link" to={`/projects/${p.id}`}>
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
